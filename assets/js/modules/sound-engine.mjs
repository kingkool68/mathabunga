/**
 * Non-verbal mascot sound synthesizer for Mathabunga (Phase 4).
 *
 * Uses Web Audio API (100% offline, zero external audio files) to produce
 * expressive, playful caveman & brontosaurus non-verbal cues:
 * - Caveman: high-energy percussive bongo/whoop vocalizations
 * - Brontosaurus: warm sliding chirp/trumpet tones
 *
 * Supports persistent mute toggle and automatic volume ducking in Pure Audio mode.
 */

const MUTE_STORAGE_KEY = 'mathabunga:sound-muted:v1';

export class SoundEngine {
	constructor(storage = null) {
		this._storage =
			storage ||
			(typeof window !== 'undefined' ? window.localStorage : null);
		this._ctx = null;
		this._muted = this._loadMuted();
		this._ducked = false;
	}

	_loadMuted() {
		try {
			return this._storage?.getItem(MUTE_STORAGE_KEY) === 'true';
		} catch {
			return false;
		}
	}

	isMuted() {
		return this._muted;
	}

	setMuted(muted) {
		this._muted = Boolean(muted);
		try {
			this._storage?.setItem(MUTE_STORAGE_KEY, String(this._muted));
		} catch {
			// ignore
		}
		return this._muted;
	}

	toggleMute() {
		return this.setMuted(!this._muted);
	}

	setDucked(ducked) {
		this._ducked = Boolean(ducked);
	}

	isDucked() {
		return this._ducked;
	}

	/**
	 * Effective output gain multiplier (0 when muted, 0.25 when ducked, 1 normally).
	 */
	getGainScale() {
		if (this._muted) {
			return 0;
		}
		return this._ducked ? 0.25 : 1;
	}

	_ensureContext() {
		if (this._muted || typeof window === 'undefined') {
			return null;
		}
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) {
			return null;
		}
		if (!this._ctx) {
			this._ctx = new AudioCtx();
		}
		if (this._ctx.state === 'suspended') {
			this._ctx.resume().catch(() => {});
		}
		return this._ctx;
	}

	_tone(ctx, { type = 'sine', startFreq, endFreq, start, duration, gain }) {
		const scale = this.getGainScale();
		if (scale <= 0) {
			return;
		}
		const osc = ctx.createOscillator();
		const amp = ctx.createGain();

		osc.type = type;
		osc.frequency.setValueAtTime(startFreq, start);
		if (endFreq && endFreq !== startFreq) {
			osc.frequency.exponentialRampToValueAtTime(
				Math.max(20, endFreq),
				start + duration
			);
		}

		const peak = Math.max(0.001, gain * scale);
		amp.gain.setValueAtTime(0.0001, start);
		amp.gain.linearRampToValueAtTime(peak, start + Math.min(0.02, duration * 0.25));
		amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);

		osc.connect(amp);
		amp.connect(ctx.destination);
		osc.start(start);
		osc.stop(start + duration + 0.02);
	}

	/**
	 * Playful caveman whoop + brontosaurus chirp for a correct answer.
	 * Slightly rises in pitch with current streak.
	 *
	 * @param {number} [streak=1]
	 */
	playCorrect(streak = 1) {
		const ctx = this._ensureContext();
		if (!ctx) {
			return;
		}
		const t = ctx.currentTime;
		const boost = Math.min(streak, 10) * 14;

		// Bronto happy upward chirp
		this._tone(ctx, {
			type: 'triangle',
			startFreq: 340 + boost,
			endFreq: 560 + boost,
			start: t,
			duration: 0.12,
			gain: 0.16,
		});

		// Caveman energetic pop
		this._tone(ctx, {
			type: 'sine',
			startFreq: 520 + boost,
			endFreq: 740 + boost,
			start: t + 0.06,
			duration: 0.11,
			gain: 0.14,
		});
	}

	/**
	 * Wild Animal-from-the-Muppets bongo flurry + dino warble on streak milestones (5, 10, 15...).
	 */
	playStreak() {
		const ctx = this._ensureContext();
		if (!ctx) {
			return;
		}
		const t = ctx.currentTime;
		const bongoNotes = [240, 320, 260, 420, 560];
		bongoNotes.forEach((freq, i) => {
			this._tone(ctx, {
				type: 'triangle',
				startFreq: freq,
				endFreq: freq * 1.25,
				start: t + i * 0.055,
				duration: 0.09,
				gain: 0.18,
			});
		});

		// Happy bronto trumpet finish
		this._tone(ctx, {
			type: 'sawtooth',
			startFreq: 440,
			endFreq: 880,
			start: t + 0.28,
			duration: 0.2,
			gain: 0.09,
		});
	}

	/**
	 * Goofy, light-hearted non-verbal "buh-wuh?" for a missed answer.
	 */
	playWrong() {
		const ctx = this._ensureContext();
		if (!ctx) {
			return;
		}
		const t = ctx.currentTime;

		// Playful descending dino honk
		this._tone(ctx, {
			type: 'triangle',
			startFreq: 310,
			endFreq: 195,
			start: t,
			duration: 0.16,
			gain: 0.16,
		});
		this._tone(ctx, {
			type: 'sine',
			startFreq: 210,
			endFreq: 145,
			start: t + 0.13,
			duration: 0.18,
			gain: 0.14,
		});
	}

	/**
	 * Celebratory prehistoric fanfare on session complete.
	 *
	 * @param {number} [accuracy=100]
	 */
	playComplete(accuracy = 100) {
		const ctx = this._ensureContext();
		if (!ctx) {
			return;
		}
		const t = ctx.currentTime;
		const notes =
			accuracy >= 80 ? [392, 494, 587, 784] : [330, 392, 494, 523];

		notes.forEach((freq, i) => {
			this._tone(ctx, {
				type: 'triangle',
				startFreq: freq,
				endFreq: freq * 1.03,
				start: t + i * 0.09,
				duration: 0.18,
				gain: 0.16,
			});
		});
	}
}

export const soundEngine = new SoundEngine();
