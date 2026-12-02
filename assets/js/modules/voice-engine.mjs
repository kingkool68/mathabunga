/**
 * Voice & Pure Audio Engine for Mathabunga (Phase 3).
 *
 * Provides:
 * - Pure spoken-number parsing (digits, English words, homophones, negatives)
 * - Voice command recognition ("repeat", "skip", "stop")
 * - Natural math-to-speech formatting
 * - Echo-safe SpeechRecognition + speechSynthesis + Screen Wake Lock controller
 */

const WORD_NUMBERS = {
	zero: 0,
	oh: 0,
	one: 1,
	won: 1,
	two: 2,
	to: 2,
	too: 2,
	tu: 2,
	three: 3,
	tree: 3,
	free: 3,
	four: 4,
	for: 4,
	fore: 4,
	five: 5,
	six: 6,
	sex: 6,
	sicks: 6,
	seven: 7,
	eight: 8,
	ate: 8,
	ait: 8,
	nine: 9,
	nein: 9,
	ten: 10,
	tin: 10,
	eleven: 11,
	twelve: 12,
	thirteen: 13,
	fourteen: 14,
	fifteen: 15,
	sixteen: 16,
	seventeen: 17,
	eighteen: 18,
	nineteen: 19,
};

const TENS_WORDS = {
	twenty: 20,
	thirty: 30,
	forty: 40,
	fourty: 40,
	fifty: 50,
	sixty: 60,
	seventy: 70,
	eighty: 80,
	ninety: 90,
};

const NEGATIVE_WORDS = new Set(['negative', 'minus']);
const SKIP_CONNECTORS = new Set(['and', 'a']);

/**
 * Detect hands-free voice commands in a transcript.
 *
 * @param {string} transcript
 * @return {'repeat'|'skip'|'stop'|null}
 */
export function parseVoiceCommand(transcript) {
	const cleaned = String(transcript || '')
		.toLowerCase()
		.replace(/[^a-z\s]/g, ' ')
		.trim();

	if (!cleaned) {
		return null;
	}

	const words = cleaned.split(/\s+/);
	if (words.some((w) => w === 'repeat' || w === 'again')) {
		return 'repeat';
	}
	if (words.some((w) => w === 'skip' || w === 'pass')) {
		return 'skip';
	}
	if (
		words.some(
			(w) => w === 'stop' || w === 'quit' || w === 'finish' || w === 'end'
		)
	) {
		return 'stop';
	}
	return null;
}

/**
 * Parse a spoken English transcript into an integer, or null if none found.
 * Handles digits ("42", "-3"), English words ("one hundred forty four"),
 * negatives ("negative five"), filler words ("the answer is 12"), and
 * common homophones ("for" -> 4, "ate" -> 8, "to" -> 2).
 *
 * @param {string} transcript
 * @return {number|null}
 */
export function parseSpokenNumber(transcript) {
	if (typeof transcript === 'number' && Number.isFinite(transcript)) {
		return Math.trunc(transcript);
	}

	const raw = String(transcript || '')
		.toLowerCase()
		.replace(/[–—−]/g, '-')
		.trim();

	if (!raw) {
		return null;
	}

	// 1. Direct numeric match (e.g. "42", "-5", "negative 5", "the answer is 14")
	const directNumMatch = raw.match(/(negative\s+|minus\s+)?(-?\d+)/);
	if (directNumMatch) {
		const hasNegWord = Boolean(directNumMatch[1]);
		let num = parseInt(directNumMatch[2], 10);
		if (hasNegWord && num > 0) {
			num = -num;
		}
		if (Number.isFinite(num)) {
			return num;
		}
	}

	// 2. Word-based number parsing
	const tokens = raw
		.replace(/-/g, ' ')
		.replace(/[^a-z\s]/g, ' ')
		.trim()
		.split(/\s+/)
		.filter(Boolean);

	if (tokens.length === 0) {
		return null;
	}

	let isNegative = false;
	let current = 0;
	let total = 0;
	let foundAny = false;

	for (let i = 0; i < tokens.length; i++) {
		const token = tokens[i];

		if (NEGATIVE_WORDS.has(token) && !foundAny) {
			isNegative = true;
			continue;
		}

		if (SKIP_CONNECTORS.has(token) && foundAny) {
			continue;
		}

		if (Object.prototype.hasOwnProperty.call(WORD_NUMBERS, token)) {
			const val = WORD_NUMBERS[token];
			// Handle "one forty four" -> 144 if single digit precedes tens, otherwise add
			if (foundAny && current >= 10 && current % 10 === 0 && val < 10) {
				current += val;
			} else if (foundAny && current > 0 && current < 10 && val >= 10) {
				current = current * 100 + val;
			} else {
				current += val;
			}
			foundAny = true;
			continue;
		}

		if (Object.prototype.hasOwnProperty.call(TENS_WORDS, token)) {
			const val = TENS_WORDS[token];
			if (foundAny && current > 0 && current < 10) {
				// Spoken shorthand like "one twenty" -> 120
				current = current * 100 + val;
			} else {
				current += val;
			}
			foundAny = true;
			continue;
		}

		if (token === 'hundred') {
			current = (foundAny && current > 0 ? current : 1) * 100;
			foundAny = true;
			continue;
		}

		if (token === 'thousand') {
			total += (foundAny && current > 0 ? current : 1) * 1000;
			current = 0;
			foundAny = true;
			continue;
		}

		// If we already started parsing a number and hit a non-number word, stop
		if (foundAny) {
			break;
		}
	}

	if (!foundAny) {
		return null;
	}

	const result = total + current;
	return isNegative ? -result : result;
}

/**
 * Format a math problem object as clear spoken English for speechSynthesis.
 *
 * @param {{ operation: string, a: number, b: number }} problem
 * @return {string}
 */
export function problemToSpeechText(problem) {
	if (!problem) {
		return '';
	}
	const words = {
		addition: 'plus',
		subtraction: 'minus',
		multiplication: 'times',
		division: 'divided by',
	};
	const opWord = words[problem.operation] || 'plus';
	return `${problem.a} ${opWord} ${problem.b}`;
}

/**
 * Browser capability detection helpers.
 */
export function getVoiceCapabilities() {
	const hasWindow = typeof window !== 'undefined';
	const RecognitionCtor = hasWindow
		? window.SpeechRecognition || window.webkitSpeechRecognition || null
		: null;
	const hasSynthesis =
		hasWindow &&
		'speechSynthesis' in window &&
		typeof window.SpeechSynthesisUtterance !== 'undefined';
	const hasWakeLock =
		typeof navigator !== 'undefined' && 'wakeLock' in navigator;
	const isOnline =
		typeof navigator !== 'undefined' ? navigator.onLine !== false : true;

	return {
		recognition: Boolean(RecognitionCtor),
		synthesis: hasSynthesis,
		wakeLock: hasWakeLock,
		online: isOnline,
		RecognitionCtor,
	};
}

/**
 * Coordinates echo-safe speech synthesis, auto-restarting speech recognition,
 * and Screen Wake Lock for Voice Input and Pure Audio (driving) modes.
 */
export class VoiceController {
	constructor({
		onTranscript,
		onStatusChange,
		onError,
		onWakeLockChange,
	} = {}) {
		this.onTranscript = onTranscript || (() => {});
		this.onStatusChange = onStatusChange || (() => {});
		this.onError = onError || (() => {});
		this.onWakeLockChange = onWakeLockChange || (() => {});

		this.caps = getVoiceCapabilities();
		this.recognition = null;
		this.wakeLock = null;
		this.active = false;
		this.isSpeaking = false;
		this.wantListening = false;
		this.restartTimer = null;
		this.speakSafetyTimer = null;

		this._onVisibilityChange = this._onVisibilityChange.bind(this);
	}

	async start({ acquireWakeLock = false } = {}) {
		this.active = true;
		if (acquireWakeLock) {
			await this.requestWakeLock();
			document.addEventListener(
				'visibilitychange',
				this._onVisibilityChange
			);
		}
	}

	stop() {
		this.active = false;
		this.wantListening = false;
		this.isSpeaking = false;
		this._clearTimers();
		this.stopListening();
		this.cancelSpeech();
		this.releaseWakeLock();
		if (typeof document !== 'undefined') {
			document.removeEventListener(
				'visibilitychange',
				this._onVisibilityChange
			);
		}
		this.onStatusChange('idle');
	}

	_clearTimers() {
		if (this.restartTimer) {
			window.clearTimeout(this.restartTimer);
			this.restartTimer = null;
		}
		if (this.speakSafetyTimer) {
			window.clearTimeout(this.speakSafetyTimer);
			this.speakSafetyTimer = null;
		}
	}

	async requestWakeLock() {
		if (!this.caps.wakeLock) {
			return false;
		}
		try {
			this.wakeLock = await navigator.wakeLock.request('screen');
			this.onWakeLockChange(true);
			this.wakeLock.addEventListener('release', () => {
				this.onWakeLockChange(false);
			});
			return true;
		} catch {
			this.onWakeLockChange(false);
			return false;
		}
	}

	async releaseWakeLock() {
		if (this.wakeLock) {
			try {
				await this.wakeLock.release();
			} catch {
				// ignore
			}
			this.wakeLock = null;
			this.onWakeLockChange(false);
		}
	}

	async _onVisibilityChange() {
		if (
			this.active &&
			document.visibilityState === 'visible' &&
			!this.wakeLock
		) {
			await this.requestWakeLock();
		}
	}

	cancelSpeech() {
		if (this.caps.synthesis) {
			try {
				window.speechSynthesis.cancel();
			} catch {
				// ignore
			}
		}
	}

	/**
	 * Speak text aloud while pausing microphone recognition to prevent echo.
	 *
	 * @param {string} text
	 * @param {{ rate?: number }} [opts]
	 * @return {Promise<void>}
	 */
	speak(text, { rate = 1.0 } = {}) {
		if (!this.caps.synthesis || !text) {
			return Promise.resolve();
		}

		// Pause listening while speaking so we don't hear ourselves
		const resumeAfter = this.wantListening;
		this.isSpeaking = true;
		this._abortRecognitionOnly();
		this.onStatusChange('speaking');

		return new Promise((resolve) => {
			this.cancelSpeech();
			const utterance = new window.SpeechSynthesisUtterance(text);
			utterance.lang = 'en-US';
			utterance.rate = rate;

			let settled = false;
			const finish = () => {
				if (settled) {
					return;
				}
				settled = true;
				if (this.speakSafetyTimer) {
					window.clearTimeout(this.speakSafetyTimer);
					this.speakSafetyTimer = null;
				}
				this.isSpeaking = false;
				// Short acoustic settle delay before reopening mic
				window.setTimeout(() => {
					if (this.active && resumeAfter && this.wantListening) {
						this._beginRecognition();
					}
					resolve();
				}, 160);
			};

			utterance.onend = finish;
			utterance.onerror = finish;

			// Safety fallback in case mobile browser drops onend
			const estimatedMs = Math.max(2500, text.length * 140);
			this.speakSafetyTimer = window.setTimeout(finish, estimatedMs);

			try {
				window.speechSynthesis.speak(utterance);
			} catch {
				finish();
			}
		});
	}

	startListening() {
		if (!this.caps.recognition) {
			this.onError('unsupported');
			return false;
		}
		this.wantListening = true;
		if (!this.isSpeaking && this.active) {
			this._beginRecognition();
		}
		return true;
	}

	stopListening() {
		this.wantListening = false;
		if (this.restartTimer) {
			window.clearTimeout(this.restartTimer);
			this.restartTimer = null;
		}
		this._abortRecognitionOnly();
	}

	_abortRecognitionOnly() {
		if (this.recognition) {
			try {
				this.recognition.onresult = null;
				this.recognition.onerror = null;
				this.recognition.onend = null;
				this.recognition.abort();
			} catch {
				// ignore
			}
			this.recognition = null;
		}
	}

	_beginRecognition() {
		if (
			!this.active ||
			!this.wantListening ||
			this.isSpeaking ||
			!this.caps.RecognitionCtor
		) {
			return;
		}

		this._abortRecognitionOnly();

		const rec = new this.caps.RecognitionCtor();
		rec.lang = 'en-US';
		rec.continuous = false;
		rec.interimResults = true;
		rec.maxAlternatives = 3;

		rec.onstart = () => {
			if (this.active && this.wantListening) {
				this.onStatusChange('listening');
			}
		};

		rec.onresult = (event) => {
			if (!this.active || this.isSpeaking) {
				return;
			}
			const result = event.results[event.results.length - 1];
			if (!result) {
				return;
			}
			const alternatives = [];
			for (let i = 0; i < result.length; i++) {
				alternatives.push(result[i].transcript);
			}
			this.onTranscript({
				transcript: alternatives[0] || '',
				alternatives,
				isFinal: Boolean(result.isFinal),
			});
		};

		rec.onerror = (event) => {
			const code = event?.error || 'unknown';
			if (code === 'not-allowed' || code === 'service-not-allowed') {
				this.wantListening = false;
				this.onStatusChange('error');
				this.onError('permission-denied');
				return;
			}
			if (code === 'network') {
				this.onError('network');
			}
			// 'no-speech' and 'aborted' are normal during pauses; onend will restart
		};

		rec.onend = () => {
			this.recognition = null;
			if (this.active && this.wantListening && !this.isSpeaking) {
				this.restartTimer = window.setTimeout(() => {
					this._beginRecognition();
				}, 250);
			}
		};

		this.recognition = rec;
		try {
			rec.start();
		} catch {
			// Retry shortly if browser says recognition is still winding down
			this.restartTimer = window.setTimeout(() => {
				this._beginRecognition();
			}, 400);
		}
	}
}
