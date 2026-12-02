import { generateProblems, OPERATION_META } from '../modules/math-engine.mjs';
import {
	evaluateInput,
	StatsStore,
	summarizeSession,
} from '../modules/stats-store.mjs';
import {
	getVoiceCapabilities,
	parseSpokenNumber,
	parseVoiceCommand,
	problemToSpeechText,
	VoiceController,
} from '../modules/voice-engine.mjs';
import { soundEngine } from '../modules/sound-engine.mjs';
import './mathabunga-numpad.mjs';
import './mathabunga-mascots.mjs';

const FC_STORAGE_KEY = 'mathabunga:flashcard-options:v1';

const DEFAULT_FC_OPTIONS = {
	operations: ['addition'],
	min: 0,
	max: 12,
	allowNegatives: false,
	mode: 'timer', // 'timer' | 'count'
	inputMode: 'keyboard', // 'keyboard' | 'voice' | 'audio'
	timerSeconds: 60,
	problemCount: 20,
};

function loadFCOptions() {
	try {
		const raw = window.localStorage.getItem(FC_STORAGE_KEY);
		if (!raw) {
			return { ...DEFAULT_FC_OPTIONS };
		}
		const parsed = JSON.parse(raw);
		return {
			...DEFAULT_FC_OPTIONS,
			...parsed,
			operations:
				Array.isArray(parsed.operations) && parsed.operations.length > 0
					? parsed.operations
					: DEFAULT_FC_OPTIONS.operations,
		};
	} catch {
		return { ...DEFAULT_FC_OPTIONS };
	}
}

function saveFCOptions(options) {
	try {
		window.localStorage.setItem(FC_STORAGE_KEY, JSON.stringify(options));
	} catch {
		// ignore
	}
}

function formatDuration(ms) {
	const totalSec = Math.max(0, Math.round(ms / 1000));
	const mins = Math.floor(totalSec / 60);
	const secs = totalSec % 60;
	return mins > 0 ? `${mins}:${String(secs).padStart(2, '0')}` : `${secs}s`;
}

function formatAvgTime(ms) {
	if (!ms) {
		return '—';
	}
	return `${(ms / 1000).toFixed(1)}s`;
}

function escapeHtml(str) {
	return String(str)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

/**
 * <mathabunga-flashcards> Web Component
 * Full interactive flash cards experience with setup, continuous play
 * (keyboard + on-screen numpad, auto-submit on digit count), summary,
 * and local profile + per-fact stats persistence.
 */
export class MathabungaFlashcards extends HTMLElement {
	constructor() {
		super();
		this.store = new StatsStore();
		this.options = loadFCOptions();
		this.profiles = [];
		this.activeProfileId = this.store.getActiveProfileId();
		this.overview = {
			recentSessions: [],
			totalSessions: 0,
			trickyFacts: [],
		};

		this.phase = 'setup'; // 'setup' | 'playing' | 'summary'
		this.queue = [];
		this.currentIndex = 0;
		this.input = '';
		this.attempts = [];
		this.streak = 0;
		this.bestStreak = 0;
		this.correctCount = 0;
		this.incorrectCount = 0;
		this.sessionStartMs = 0;
		this.problemStartMs = 0;
		this.timerInterval = null;
		this.feedbackTimer = null;
		this.locked = false;
		this.lastSummary = null;
		this.customPool = null; // Used for "Practice Missed / Tricky Facts"
		this.voiceStatus = 'idle';
		this.voiceError = null;
		this.wakeLockActive = false;
		this.lastTranscript = '';
		this.voice = new VoiceController({
			onTranscript: (payload) => this._handleVoiceTranscript(payload),
			onStatusChange: (status) => {
				this.voiceStatus = status;
				this._updateVoiceHUD();
			},
			onError: (err) => {
				this.voiceError = err;
				this._updateVoiceHUD();
			},
			onWakeLockChange: (active) => {
				this.wakeLockActive = active;
				this._updateVoiceHUD();
			},
		});
	}

	async connectedCallback() {
		await this.loadProfileData();
		this.render();
		window.addEventListener('keydown', this._onKeyDown);
	}

	disconnectedCallback() {
		this._clearTimers();
		this.voice.stop();
		window.removeEventListener('keydown', this._onKeyDown);
	}

	async loadProfileData() {
		this.profiles = await this.store.getProfiles();
		const exists = this.profiles.some((p) => p.id === this.activeProfileId);
		if (!exists && this.profiles.length > 0) {
			this.activeProfileId = this.profiles[0].id;
			this.store.setActiveProfileId(this.activeProfileId);
		}
		this.overview = await this.store.getProfileOverview(
			this.activeProfileId
		);
	}

	_clearTimers() {
		if (this.timerInterval) {
			window.clearInterval(this.timerInterval);
			this.timerInterval = null;
		}
		if (this.feedbackTimer) {
			window.clearTimeout(this.feedbackTimer);
			this.feedbackTimer = null;
		}
	}

	_isVisible() {
		return !this.closest('[hidden]');
	}

	_onKeyDown = (event) => {
		if (this.phase !== 'playing' || !this._isVisible()) {
			return;
		}
		if (event.metaKey || event.ctrlKey || event.altKey) {
			return;
		}

		if (event.key >= '0' && event.key <= '9') {
			event.preventDefault();
			this.handleDigitInput(event.key);
		} else if (event.key === 'Backspace') {
			event.preventDefault();
			this.handleDigitInput('backspace');
		} else if (
			event.key === '-' &&
			this.options.allowNegatives &&
			this.options.operations.includes('subtraction')
		) {
			event.preventDefault();
			this.handleDigitInput('minus');
		} else if (event.key === 'Enter') {
			event.preventDefault();
			this.submitCurrent(true);
		} else if (event.key === 'Escape') {
			event.preventDefault();
			this.finishSession();
		}
	};

	async startSession(customProblems = null) {
		this._clearTimers();
		this.voice.stop();
		this.customPool = customProblems;

		if (Array.isArray(customProblems) && customProblems.length > 0) {
			this.queue = customProblems.slice();
		} else {
			const batchSize =
				this.options.mode === 'count' ? this.options.problemCount : 60;
			this.queue = generateProblems({
				operations: this.options.operations,
				min: this.options.min,
				max: this.options.max,
				count: batchSize,
				allowNegatives: this.options.allowNegatives,
			}).problems;
		}

		this.phase = 'playing';
		this.currentIndex = 0;
		this.input = '';
		this.attempts = [];
		this.streak = 0;
		this.bestStreak = 0;
		this.correctCount = 0;
		this.incorrectCount = 0;
		this.locked = false;
		this.voiceError = null;
		this.lastTranscript = '';
		this.sessionStartMs = performance.now();
		this.problemStartMs = this.sessionStartMs;

		this.render();

		const useVoice =
			this.options.inputMode === 'voice' ||
			this.options.inputMode === 'audio';

		soundEngine.setDucked(this.options.inputMode === 'audio');

		if (useVoice) {
			await this.voice.start({
				acquireWakeLock: this.options.inputMode === 'audio',
			});
			this.voice.startListening();
			if (this.options.inputMode === 'audio') {
				await this._speakCurrentProblem();
			}
		}

		this.timerInterval = window.setInterval(() => {
			this._updateClockHUD();
		}, 100);
	}

	async _speakCurrentProblem() {
		const problem = this._currentProblem();
		if (!problem || this.phase !== 'playing') {
			return;
		}
		await this.voice.speak(problemToSpeechText(problem));
		if (this.phase === 'playing') {
			this.problemStartMs = performance.now();
		}
	}

	_handleVoiceTranscript({ transcript, alternatives, isFinal }) {
		if (this.phase !== 'playing' || this.locked) {
			return;
		}
		const problem = this._currentProblem();
		if (!problem) {
			return;
		}

		this.lastTranscript = transcript;
		this._updateVoiceHUD();

		const command = parseVoiceCommand(transcript);
		if (command === 'repeat') {
			this._speakCurrentProblem();
			return;
		}
		if (command === 'skip') {
			this._recordAndAdvance(false, 'skipped', problem);
			return;
		}
		if (command === 'stop') {
			this.finishSession();
			return;
		}

		// Accept immediately if any recognition alternative matches the exact answer
		for (const alt of alternatives) {
			const parsed = parseSpokenNumber(alt);
			if (parsed !== null && parsed === problem.answer) {
				this.input = String(parsed);
				this._updateAnswerDisplay();
				this._recordAndAdvance(true, String(parsed), problem);
				return;
			}
		}

		// For wrong answers, wait for final transcript so multi-word numbers
		// like "twenty ... four" aren't cut off prematurely.
		if (isFinal) {
			const parsed = parseSpokenNumber(transcript);
			if (parsed !== null) {
				this.input = String(parsed);
				this._updateAnswerDisplay();
				this._recordAndAdvance(
					parsed === problem.answer,
					String(parsed),
					problem
				);
			}
		}
	}

	_recordAndAdvance(isCorrect, userAnswer, problem) {
		if (this.locked || this.phase !== 'playing') {
			return;
		}

		const now = performance.now();
		const durationMs = Math.round(now - this.problemStartMs);

		this.attempts.push({
			problem,
			userAnswer,
			correct: isCorrect,
			durationMs,
		});

		if (isCorrect) {
			this.correctCount++;
			this.streak++;
			if (this.streak > this.bestStreak) {
				this.bestStreak = this.streak;
			}
		} else {
			this.incorrectCount++;
			this.streak = 0;
		}

		this.locked = true;
		this._showCardFeedback(isCorrect, problem.answer);

		const mascots = this.querySelector('[data-fc-mascots]');
		if (isCorrect) {
			const isMilestone = this.streak > 0 && this.streak % 5 === 0;
			if (mascots) {
				mascots.react(isMilestone ? 'streak' : 'correct');
			}
			if (isMilestone) {
				soundEngine.playStreak();
			} else {
				soundEngine.playCorrect(this.streak);
			}
		} else {
			if (mascots) {
				mascots.react('wrong');
			}
			soundEngine.playWrong();
		}

		if (this.options.inputMode === 'audio') {
			const spokenFeedback = isCorrect
				? 'Correct'
				: `The answer is ${problem.answer}`;
			this.voice.speak(spokenFeedback, { rate: 1.1 }).then(() => {
				if (this.phase === 'playing') {
					this._advanceProblem();
				}
			});
			return;
		}

		const delayMs = isCorrect ? 180 : 900;
		this.feedbackTimer = window.setTimeout(() => {
			this._advanceProblem();
		}, delayMs);
	}

	_currentProblem() {
		return this.queue[this.currentIndex] || null;
	}

	_ensureQueueSupply() {
		if (this.options.mode === 'timer' && !this.customPool) {
			if (this.currentIndex >= this.queue.length - 5) {
				const more = generateProblems({
					operations: this.options.operations,
					min: this.options.min,
					max: this.options.max,
					count: 40,
					allowNegatives: this.options.allowNegatives,
				}).problems;
				this.queue.push(...more);
			}
		}
	}

	handleDigitInput(value) {
		if (this.phase !== 'playing' || this.locked) {
			return;
		}
		const problem = this._currentProblem();
		if (!problem) {
			return;
		}

		if (value === 'backspace') {
			this.input = this.input.slice(0, -1);
			this._updateAnswerDisplay();
			return;
		}

		if (value === 'minus') {
			this.input = this.input.startsWith('-')
				? this.input.slice(1)
				: `-${this.input}`;
			this._updateAnswerDisplay();
			return;
		}

		const maxLen = Math.max(String(problem.answer).length, 4);
		if (this.input.length >= maxLen) {
			return;
		}

		this.input += value;
		this._updateAnswerDisplay();
		this.submitCurrent(false);
	}

	submitCurrent(forceSubmit = false) {
		if (this.locked || this.phase !== 'playing') {
			return;
		}
		const problem = this._currentProblem();
		if (!problem) {
			return;
		}

		const check = evaluateInput(this.input, problem.answer, forceSubmit);
		if (!check.ready) {
			return;
		}

		this._recordAndAdvance(check.correct, this.input, problem);
	}

	_advanceProblem() {
		this.locked = false;
		this.input = '';
		this.lastTranscript = '';
		this.currentIndex++;

		const isCountDone =
			(this.options.mode === 'count' || this.customPool) &&
			this.currentIndex >= this.queue.length;

		if (isCountDone) {
			this.finishSession();
			return;
		}

		this._ensureQueueSupply();
		this.problemStartMs = performance.now();
		this._renderPlayingCard();
		this._updateStatsHUD();
		this._updateVoiceHUD();

		if (this.options.inputMode === 'audio') {
			this._speakCurrentProblem();
		}
	}

	async finishSession() {
		if (this.phase !== 'playing') {
			return;
		}
		this._clearTimers();
		this.voice.stop();
		soundEngine.setDucked(false);
		const totalMs = Math.round(performance.now() - this.sessionStartMs);
		this.lastSummary = summarizeSession(this.attempts, totalMs);
		this.phase = 'summary';

		if (this.attempts.length > 0) {
			soundEngine.playComplete(this.lastSummary.accuracy);
			await this.store.recordSession(
				this.activeProfileId,
				{
					mode: this.customPool ? 'practice' : this.options.mode,
					operations: this.options.operations,
					min: this.options.min,
					max: this.options.max,
					totalMs,
				},
				this.attempts
			);
			await this.loadProfileData();
		}

		this.render();
	}

	_updateVoiceHUD() {
		const statusEl = this.querySelector('[data-fc-voice-status]');
		const transcriptEl = this.querySelector('[data-fc-transcript]');
		const wakeEl = this.querySelector('[data-fc-wakelock]');

		if (statusEl) {
			statusEl.className = 'fc-voice-pill';
			if (this.voiceError === 'permission-denied') {
				statusEl.textContent = '🎤 Mic blocked — use keyboard or pad';
				statusEl.classList.add('is-error');
			} else if (this.voiceError === 'unsupported') {
				statusEl.textContent =
					'🎤 Voice unsupported in this browser — use keyboard or pad';
				statusEl.classList.add('is-error');
			} else if (this.voiceError === 'network') {
				statusEl.textContent =
					'🎤 Offline or voice network error — retrying…';
				statusEl.classList.add('is-warn');
			} else if (this.voiceStatus === 'speaking') {
				statusEl.textContent = '🔊 Reading problem…';
				statusEl.classList.add('is-speaking');
			} else if (this.voiceStatus === 'listening') {
				statusEl.textContent = '🎤 Listening…';
				statusEl.classList.add('is-listening');
			} else {
				statusEl.textContent = '🎤 Starting microphone…';
			}
		}

		if (transcriptEl) {
			transcriptEl.textContent = this.lastTranscript
				? `Heard: “${this.lastTranscript}”`
				: '\u00A0';
		}

		if (wakeEl) {
			wakeEl.hidden = !this.wakeLockActive;
		}
	}

	_updateClockHUD() {
		const elapsedMs = performance.now() - this.sessionStartMs;
		const clockEl = this.querySelector('[data-fc-clock]');
		const progressEl = this.querySelector('[data-fc-progress]');

		if (this.options.mode === 'timer' && !this.customPool) {
			const limitMs = this.options.timerSeconds * 1000;
			const remainingMs = Math.max(0, limitMs - elapsedMs);
			if (clockEl) {
				clockEl.textContent = formatDuration(remainingMs);
				clockEl.classList.toggle('is-urgent', remainingMs <= 10000);
			}
			if (progressEl) {
				const pct = Math.max(
					0,
					Math.min(100, (remainingMs / limitMs) * 100)
				);
				progressEl.style.width = `${pct}%`;
			}
			if (remainingMs <= 0) {
				this.finishSession();
			}
		} else {
			if (clockEl) {
				clockEl.textContent = formatDuration(elapsedMs);
			}
			if (progressEl) {
				const pct = Math.min(
					100,
					(this.currentIndex / Math.max(1, this.queue.length)) * 100
				);
				progressEl.style.width = `${pct}%`;
			}
		}
	}

	_updateStatsHUD() {
		const rightEl = this.querySelector('[data-fc-right]');
		const wrongEl = this.querySelector('[data-fc-wrong]');
		const streakEl = this.querySelector('[data-fc-streak]');
		const countEl = this.querySelector('[data-fc-count]');

		if (rightEl) {
			rightEl.textContent = String(this.correctCount);
		}
		if (wrongEl) {
			wrongEl.textContent = String(this.incorrectCount);
		}
		if (streakEl) {
			streakEl.textContent = String(this.streak);
		}
		if (countEl) {
			countEl.textContent = `${Math.min(this.currentIndex + 1, this.queue.length)} / ${this.queue.length}`;
		}
	}

	_updateAnswerDisplay() {
		const answerEl = this.querySelector('[data-fc-input]');
		if (answerEl) {
			answerEl.textContent = this.input || '\u00A0';
		}
	}

	_showCardFeedback(isCorrect, correctAnswer) {
		const cardEl = this.querySelector('[data-fc-card]');
		const feedbackEl = this.querySelector('[data-fc-feedback]');
		if (cardEl) {
			cardEl.classList.remove('is-correct', 'is-wrong');
			cardEl.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
		}
		if (feedbackEl) {
			feedbackEl.textContent = isCorrect
				? 'Nice!'
				: `Answer: ${correctAnswer}`;
			feedbackEl.classList.toggle('is-wrong', !isCorrect);
			feedbackEl.classList.toggle('is-correct', isCorrect);
		}
		this._updateStatsHUD();
	}

	_renderPlayingCard() {
		const problem = this._currentProblem();
		const cardEl = this.querySelector('[data-fc-card]');
		const eqEl = this.querySelector('[data-fc-equation]');
		const feedbackEl = this.querySelector('[data-fc-feedback]');

		if (cardEl) {
			cardEl.classList.remove('is-correct', 'is-wrong');
		}
		if (eqEl && problem) {
			eqEl.innerHTML = `
				<span class="fc-operand">${problem.a}</span>
				<span class="fc-symbol">${problem.symbol}</span>
				<span class="fc-operand">${problem.b}</span>
			`;
		}
		if (feedbackEl) {
			feedbackEl.textContent = '\u00A0';
			feedbackEl.classList.remove('is-correct', 'is-wrong');
		}
		this._updateAnswerDisplay();
	}

	render() {
		if (this.phase === 'playing') {
			this.renderPlaying();
		} else if (this.phase === 'summary') {
			this.renderSummary();
		} else {
			this.renderSetup();
		}
	}

	renderSetup() {
		const activeProfile =
			this.profiles.find((p) => p.id === this.activeProfileId) ||
			this.profiles[0];
		const hasSub = this.options.operations.includes('subtraction');
		const isTimer = this.options.mode === 'timer';
		const inputMode = this.options.inputMode || 'keyboard';
		const caps = getVoiceCapabilities();
		const voiceUnavailableNote = !caps.recognition
			? 'Voice recognition is not supported in this browser (try Chrome, Edge, or Safari). Keyboard & pad still work.'
			: !caps.online
				? 'You appear to be offline — browser voice recognition may require an internet connection.'
				: '';

		const profilesOptions = this.profiles
			.map(
				(p) =>
					`<option value="${escapeHtml(p.id)}" ${p.id === this.activeProfileId ? 'selected' : ''}>${escapeHtml(p.name)}</option>`
			)
			.join('');

		const trickyHtml =
			this.overview.trickyFacts.length > 0
				? `
				<div class="fc-tricky-list">
					${this.overview.trickyFacts
						.map(
							(f) => `
						<span class="fc-tricky-pill">
							${f.a} ${f.symbol} ${f.b} = <strong>${f.answer}</strong>
							<small>(${f.correct}/${f.attempts})</small>
						</span>`
						)
						.join('')}
				</div>
				<button type="button" class="btn btn-secondary fc-practice-tricky-btn" data-fc-practice-tricky>
					Practice Tricky Facts
				</button>`
				: `<p class="fc-muted">No tricky facts yet — complete a session to track mastery.</p>`;

		const sessionsHtml =
			this.overview.recentSessions.length > 0
				? `
				<ul class="fc-history-list">
					${this.overview.recentSessions
						.slice(0, 5)
						.map((s) => {
							const ops = (s.operations || [])
								.map((o) => OPERATION_META[o]?.symbol || o)
								.join(' ');
							return `
							<li class="fc-history-item">
								<span class="fc-history-ops">${ops} <small>(${s.min}–${s.max})</small></span>
								<span class="fc-history-score">${s.correct}/${s.total} (${s.accuracy}%)</span>
								<span class="fc-history-meta">🔥 ${s.bestStreak} • ${formatAvgTime(s.avgMs)}/q</span>
							</li>`;
						})
						.join('')}
				</ul>`
				: `<p class="fc-muted">No sessions recorded for ${escapeHtml(activeProfile?.name || 'Player 1')} yet.</p>`;

		this.innerHTML = `
			<div class="fc-setup-layout">
				<div class="fc-card fc-setup-card">
					<div class="fc-profile-bar">
						<label class="fc-profile-select-wrap">
							<span class="ws-legend">Player</span>
							<select data-fc-profile>${profilesOptions}</select>
						</label>
						<form class="fc-add-profile" data-fc-add-profile>
							<input
								type="text"
								name="profileName"
								placeholder="Add kid name…"
								maxlength="24"
								aria-label="New kid profile name"
							/>
							<button type="submit" class="ws-preset-btn">+ Add</button>
						</form>
					</div>

					<form class="ws-form" data-fc-form>
						<fieldset class="ws-group">
							<legend class="ws-legend">Operations</legend>
							<div class="ws-op-grid">
								<label class="ws-chip">
									<input type="checkbox" name="operations" value="addition" ${this.options.operations.includes('addition') ? 'checked' : ''} />
									<span>+ Add</span>
								</label>
								<label class="ws-chip">
									<input type="checkbox" name="operations" value="subtraction" ${this.options.operations.includes('subtraction') ? 'checked' : ''} />
									<span>− Subtract</span>
								</label>
								<label class="ws-chip">
									<input type="checkbox" name="operations" value="multiplication" ${this.options.operations.includes('multiplication') ? 'checked' : ''} />
									<span>× Multiply</span>
								</label>
								<label class="ws-chip">
									<input type="checkbox" name="operations" value="division" ${this.options.operations.includes('division') ? 'checked' : ''} />
									<span>÷ Divide</span>
								</label>
							</div>
							<label class="ws-toggle" data-fc-negatives-row ${hasSub ? '' : 'hidden'}>
								<input type="checkbox" name="allowNegatives" ${this.options.allowNegatives ? 'checked' : ''} />
								<span>Allow negative subtraction answers</span>
							</label>
						</fieldset>

						<fieldset class="ws-group">
							<legend class="ws-legend">Number Range</legend>
							<div class="ws-range-row">
								<label class="ws-input-label">
									<span>Min</span>
									<input type="number" name="min" min="0" max="999" value="${this.options.min}" />
								</label>
								<span class="ws-range-sep">to</span>
								<label class="ws-input-label">
									<span>Max</span>
									<input type="number" name="max" min="0" max="999" value="${this.options.max}" />
								</label>
							</div>
						</fieldset>

						<fieldset class="ws-group">
							<legend class="ws-legend">Practice Mode</legend>
							<div class="ws-radio-row">
								<label class="ws-chip">
									<input type="radio" name="mode" value="timer" ${isTimer ? 'checked' : ''} />
									<span>⏱ Timed Sprint</span>
								</label>
								<label class="ws-chip">
									<input type="radio" name="mode" value="count" ${!isTimer ? 'checked' : ''} />
									<span>🎯 Fixed Count</span>
								</label>
							</div>

							<div data-fc-timer-opts ${isTimer ? '' : 'hidden'}>
								<label class="ws-input-label">
									<span>Time limit (seconds)</span>
									<input type="number" name="timerSeconds" min="10" max="600" value="${this.options.timerSeconds}" />
								</label>
								<div class="ws-presets fc-presets-gap">
									<button type="button" class="ws-preset-btn" data-fc-time="30">30s</button>
									<button type="button" class="ws-preset-btn" data-fc-time="60">60s</button>
									<button type="button" class="ws-preset-btn" data-fc-time="120">2 min</button>
									<button type="button" class="ws-preset-btn" data-fc-time="180">3 min</button>
								</div>
							</div>

							<div data-fc-count-opts ${!isTimer ? '' : 'hidden'}>
								<label class="ws-input-label">
									<span>Number of problems</span>
									<input type="number" name="problemCount" min="5" max="200" value="${this.options.problemCount}" />
								</label>
								<div class="ws-presets fc-presets-gap">
									<button type="button" class="ws-preset-btn" data-fc-count="10">10</button>
									<button type="button" class="ws-preset-btn" data-fc-count="20">20</button>
									<button type="button" class="ws-preset-btn" data-fc-count="25">25</button>
									<button type="button" class="ws-preset-btn" data-fc-count="50">50</button>
								</div>
							</div>
						</fieldset>

						<fieldset class="ws-group">
							<legend class="ws-legend">Input &amp; Audio</legend>
							<div class="fc-input-modes">
								<label class="ws-chip">
									<input type="radio" name="inputMode" value="keyboard" ${inputMode === 'keyboard' ? 'checked' : ''} />
									<span>⌨️ Keyboard &amp; Pad</span>
								</label>
								<label class="ws-chip">
									<input type="radio" name="inputMode" value="voice" ${inputMode === 'voice' ? 'checked' : ''} ${caps.recognition ? '' : 'disabled'} />
									<span>🎤 Voice Input</span>
								</label>
								<label class="ws-chip">
									<input type="radio" name="inputMode" value="audio" ${inputMode === 'audio' ? 'checked' : ''} ${caps.recognition && caps.synthesis ? '' : 'disabled'} />
									<span>🔊 Pure Audio (Driving)</span>
								</label>
							</div>
							${
								voiceUnavailableNote
									? `<p class="ws-help fc-voice-note">${voiceUnavailableNote}</p>`
									: `<p class="ws-help">Pure Audio reads problems aloud, keeps your screen awake, and listens for answers or “repeat”, “skip”, “stop”.</p>`
							}
						</fieldset>

						<button type="submit" class="btn btn-primary fc-start-btn">
							Start Flash Cards
						</button>
					</form>
				</div>

				<div class="fc-stats-column">
					<div class="fc-card">
						<h2 class="fc-card-heading">Tricky Facts — ${escapeHtml(activeProfile?.name || 'Player 1')}</h2>
						${trickyHtml}
					</div>
					<div class="fc-card">
						<h2 class="fc-card-heading">Recent Sessions</h2>
						${sessionsHtml}
					</div>
				</div>
			</div>
		`;

		this._bindSetupEvents();
	}

	_bindSetupEvents() {
		const profileSelect = this.querySelector('[data-fc-profile]');
		const addProfileForm = this.querySelector('[data-fc-add-profile]');
		const form = this.querySelector('[data-fc-form]');
		const trickyBtn = this.querySelector('[data-fc-practice-tricky]');

		if (profileSelect) {
			profileSelect.addEventListener('change', async () => {
				this.activeProfileId = profileSelect.value;
				this.store.setActiveProfileId(this.activeProfileId);
				await this.loadProfileData();
				this.render();
			});
		}

		if (addProfileForm) {
			addProfileForm.addEventListener('submit', async (event) => {
				event.preventDefault();
				const input = addProfileForm.elements.profileName;
				const created = await this.store.createProfile(input.value);
				if (created) {
					this.activeProfileId = created.id;
					this.store.setActiveProfileId(created.id);
					await this.loadProfileData();
					this.render();
				}
			});
		}

		if (trickyBtn) {
			trickyBtn.addEventListener('click', () => {
				const facts = this.overview.trickyFacts.map((f) => ({
					operation: f.operation,
					symbol: f.symbol,
					a: f.a,
					b: f.b,
					answer: f.answer,
					key: f.key,
				}));
				if (facts.length > 0) {
					this.startSession(facts);
				}
			});
		}

		if (!form) {
			return;
		}

		const syncFromForm = () => {
			const checkedOps = Array.from(
				form.querySelectorAll('input[name="operations"]:checked')
			).map((el) => el.value);

			const rawInputMode = form.elements.inputMode?.value;
			const inputMode =
				rawInputMode === 'voice' || rawInputMode === 'audio'
					? rawInputMode
					: 'keyboard';

			this.options = {
				operations: checkedOps.length > 0 ? checkedOps : ['addition'],
				min: Math.max(0, parseInt(form.elements.min.value, 10) || 0),
				max: Math.max(0, parseInt(form.elements.max.value, 10) || 0),
				allowNegatives: form.elements.allowNegatives.checked,
				mode: form.elements.mode.value === 'count' ? 'count' : 'timer',
				inputMode,
				timerSeconds: Math.max(
					10,
					Math.min(
						600,
						parseInt(form.elements.timerSeconds.value, 10) || 60
					)
				),
				problemCount: Math.max(
					5,
					Math.min(
						200,
						parseInt(form.elements.problemCount.value, 10) || 20
					)
				),
			};
			saveFCOptions(this.options);

			const negRow = form.querySelector('[data-fc-negatives-row]');
			if (negRow) {
				negRow.hidden = !this.options.operations.includes('subtraction');
			}
			const timerOpts = form.querySelector('[data-fc-timer-opts]');
			const countOpts = form.querySelector('[data-fc-count-opts]');
			if (timerOpts && countOpts) {
				timerOpts.hidden = this.options.mode !== 'timer';
				countOpts.hidden = this.options.mode !== 'count';
			}
		};

		form.querySelectorAll('input[name="operations"]').forEach((cb) => {
			cb.addEventListener('change', () => {
				const checked = form.querySelectorAll(
					'input[name="operations"]:checked'
				);
				if (checked.length === 0) {
					cb.checked = true;
				}
			});
		});

		form.querySelectorAll('[data-fc-time]').forEach((btn) => {
			btn.addEventListener('click', () => {
				form.elements.timerSeconds.value =
					btn.getAttribute('data-fc-time');
				syncFromForm();
			});
		});

		form.querySelectorAll('[data-fc-count]').forEach((btn) => {
			btn.addEventListener('click', () => {
				form.elements.problemCount.value =
					btn.getAttribute('data-fc-count');
				syncFromForm();
			});
		});

		form.addEventListener('change', syncFromForm);
		form.addEventListener('submit', (event) => {
			event.preventDefault();
			syncFromForm();
			this.startSession();
		});
	}

	renderPlaying() {
		const isTimer = this.options.mode === 'timer' && !this.customPool;
		const allowNegative =
			this.options.allowNegatives &&
			this.options.operations.includes('subtraction');
		const inputMode = this.options.inputMode || 'keyboard';
		const isPureAudio = inputMode === 'audio';
		const useVoice = inputMode === 'voice' || isPureAudio;

		this.innerHTML = `
			<div class="fc-play-shell ${isPureAudio ? 'is-pure-audio' : ''}">
				<div class="fc-hud">
					<div class="fc-hud-stats">
						<span class="fc-stat fc-stat-right">✓ <strong data-fc-right>0</strong></span>
						<span class="fc-stat fc-stat-wrong">✗ <strong data-fc-wrong>0</strong></span>
						<span class="fc-stat fc-stat-streak">🔥 <strong data-fc-streak>0</strong></span>
					</div>
					<div class="fc-hud-right">
						${
							!isTimer
								? `<span class="fc-stat-count" data-fc-count>1 / ${this.queue.length}</span>`
								: ''
						}
						<span class="fc-clock" data-fc-clock>${isTimer ? formatDuration(this.options.timerSeconds * 1000) : '0s'}</span>
						<button type="button" class="ws-preset-btn" data-fc-end>End</button>
					</div>
				</div>

				<div class="fc-progress-track">
					<div class="fc-progress-fill" data-fc-progress style="width: ${isTimer ? 100 : 0}%"></div>
				</div>

				${
					useVoice
						? `
				<div class="fc-voice-bar">
					<span class="fc-voice-pill" data-fc-voice-status>🎤 Starting microphone…</span>
					<span class="fc-wakelock-badge" data-fc-wakelock hidden>☀ Screen Awake</span>
				</div>`
						: ''
				}

				<mathabunga-mascots data-fc-mascots></mathabunga-mascots>

				<div class="fc-stage-card ${isPureAudio ? 'is-audio-card' : ''}" data-fc-card>
					<div class="fc-equation" data-fc-equation></div>
					<div class="fc-answer-box" data-fc-input aria-live="polite">&nbsp;</div>
					<div class="fc-feedback" data-fc-feedback aria-live="assertive">&nbsp;</div>
					${
						useVoice
							? `<div class="fc-transcript" data-fc-transcript>&nbsp;</div>`
							: ''
					}
				</div>

				${
					isPureAudio
						? `
				<div class="fc-audio-controls">
					<button type="button" class="btn btn-secondary fc-audio-btn" data-fc-repeat>
						🔁 Repeat
					</button>
					<button type="button" class="btn btn-secondary fc-audio-btn" data-fc-skip>
						⏭ Skip
					</button>
				</div>
				<p class="fc-tip">Speak your answer aloud, or say “repeat”, “skip”, or “stop”.</p>`
						: `
				<mathabunga-numpad
					data-fc-numpad
					${allowNegative ? 'allow-negative' : ''}
				></mathabunga-numpad>
				<p class="fc-tip">${
					useVoice
						? 'Speak your answer aloud, or use the keyboard / pad anytime.'
						: 'Type on your keyboard or tap the pad — answers submit automatically.'
				}</p>`
				}
			</div>
		`;

		this._renderPlayingCard();
		this._updateStatsHUD();
		if (useVoice) {
			this._updateVoiceHUD();
		}

		const endBtn = this.querySelector('[data-fc-end]');
		if (endBtn) {
			endBtn.addEventListener('click', () => this.finishSession());
		}

		const repeatBtn = this.querySelector('[data-fc-repeat]');
		if (repeatBtn) {
			repeatBtn.addEventListener('click', () =>
				this._speakCurrentProblem()
			);
		}

		const skipBtn = this.querySelector('[data-fc-skip]');
		if (skipBtn) {
			skipBtn.addEventListener('click', () => {
				const problem = this._currentProblem();
				if (problem) {
					this._recordAndAdvance(false, 'skipped', problem);
				}
			});
		}

		const numpad = this.querySelector('[data-fc-numpad]');
		if (numpad) {
			numpad.addEventListener('numpad-input', (event) => {
				this.handleDigitInput(event.detail.value);
			});
		}
	}

	renderSummary() {
		const s = this.lastSummary || summarizeSession([], 0);
		const missedHtml =
			s.missed.length > 0
				? `
				<div class="fc-missed-section">
					<h2 class="fc-card-heading">Facts to Review (${s.missed.length})</h2>
					<ul class="fc-missed-list">
						${s.missed
							.map(
								(m) => `
							<li>
								<span class="fc-missed-eq">${m.problem.a} ${m.problem.symbol} ${m.problem.b} = <strong>${m.problem.answer}</strong></span>
								<span class="fc-missed-you">You answered ${escapeHtml(m.userAnswer)}</span>
							</li>`
							)
							.join('')}
					</ul>
				</div>`
				: s.total > 0
					? `<p class="fc-perfect">Perfect score — zero missed facts!</p>`
					: `<p class="fc-muted">Session ended before any problems were answered.</p>`;

		this.innerHTML = `
			<div class="fc-summary-shell">
				<div class="fc-card fc-summary-card">
					<mathabunga-mascots data-fc-summary-mascots></mathabunga-mascots>
					<h1 class="fc-summary-title">Session Complete!</h1>
					<div class="fc-summary-grid">
						<div class="fc-metric">
							<span class="fc-metric-val">${s.correct}/${s.total}</span>
							<span class="fc-metric-label">Correct</span>
						</div>
						<div class="fc-metric">
							<span class="fc-metric-val">${s.accuracy}%</span>
							<span class="fc-metric-label">Accuracy</span>
						</div>
						<div class="fc-metric">
							<span class="fc-metric-val">🔥 ${s.bestStreak}</span>
							<span class="fc-metric-label">Best Streak</span>
						</div>
						<div class="fc-metric">
							<span class="fc-metric-val">${formatAvgTime(s.avgMs)}</span>
							<span class="fc-metric-label">Avg / Problem</span>
						</div>
						<div class="fc-metric">
							<span class="fc-metric-val">${formatDuration(s.totalMs)}</span>
							<span class="fc-metric-label">Total Time</span>
						</div>
					</div>

					${missedHtml}

					<div class="fc-summary-actions">
						<button type="button" class="btn btn-primary" data-fc-again>
							Play Again
						</button>
						${
							s.missed.length > 0
								? `<button type="button" class="btn btn-secondary" data-fc-retry-missed>Practice Missed Facts</button>`
								: ''
						}
						<button type="button" class="btn btn-secondary" data-fc-setup>
							Change Settings
						</button>
					</div>
				</div>
			</div>
		`;

		const againBtn = this.querySelector('[data-fc-again]');
		const retryBtn = this.querySelector('[data-fc-retry-missed]');
		const setupBtn = this.querySelector('[data-fc-setup]');
		const summaryMascots = this.querySelector('[data-fc-summary-mascots]');

		if (summaryMascots && s.total > 0) {
			summaryMascots.react('celebrate');
		}

		if (againBtn) {
			againBtn.addEventListener('click', () => this.startSession());
		}
		if (retryBtn) {
			retryBtn.addEventListener('click', () => {
				const uniqueMissed = [];
				const seen = new Set();
				for (const m of s.missed) {
					if (!seen.has(m.problem.key)) {
						seen.add(m.problem.key);
						uniqueMissed.push(m.problem);
					}
				}
				this.startSession(uniqueMissed);
			});
		}
		if (setupBtn) {
			setupBtn.addEventListener('click', () => {
				this.phase = 'setup';
				this.render();
			});
		}
	}
}

if (!customElements.get('mathabunga-flashcards')) {
	customElements.define('mathabunga-flashcards', MathabungaFlashcards);
}
