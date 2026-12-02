/**
 * <mathabunga-mascots> Web Component
 * Renders Mathabunga's two non-verbal mascots:
 * - A wild, high-energy caveman (Animal-from-the-Muppets vibe)
 * - His goofy, loyal pet brontosaurus
 *
 * Call `el.react('correct' | 'streak' | 'wrong' | 'celebrate' | 'idle')`
 * to trigger expressive CSS/SVG animations and non-verbal expression bubbles.
 */

const EXPRESSIONS = {
	idle: '',
	correct: 'GRR-YEAH! ★',
	streak: 'RAWR!! 🔥',
	wrong: 'BWAH?!',
	celebrate: 'OOGA-BOOGA!! 🎉',
};

export class MathabungaMascots extends HTMLElement {
	constructor() {
		super();
		this._mood = 'idle';
		this._resetTimer = null;
	}

	connectedCallback() {
		this.render();
	}

	disconnectedCallback() {
		if (this._resetTimer) {
			window.clearTimeout(this._resetTimer);
			this._resetTimer = null;
		}
	}

	/**
	 * Trigger a mascot reaction animation and expressive non-verbal sound bubble.
	 *
	 * @param {'idle'|'correct'|'streak'|'wrong'|'celebrate'} mood
	 * @param {{ durationMs?: number }} [opts]
	 */
	react(mood = 'idle', { durationMs } = {}) {
		if (this._resetTimer) {
			window.clearTimeout(this._resetTimer);
			this._resetTimer = null;
		}

		this._mood = mood;
		const stage = this.querySelector('.mascot-stage');
		const bubble = this.querySelector('[data-mascot-bubble]');

		if (stage) {
			stage.dataset.mood = mood;
			// Restart CSS keyframe animation on repeated hits
			stage.classList.remove('is-pulsing');
			void stage.offsetWidth;
			if (mood !== 'idle') {
				stage.classList.add('is-pulsing');
			}
		}

		if (bubble) {
			const text = EXPRESSIONS[mood] || '';
			bubble.textContent = text;
			bubble.hidden = !text;
		}

		if (mood !== 'idle' && mood !== 'celebrate') {
			const timeout =
				durationMs ||
				(mood === 'streak' ? 1100 : mood === 'wrong' ? 900 : 500);
			this._resetTimer = window.setTimeout(() => {
				this.react('idle');
			}, timeout);
		}
	}

	render() {
		this.innerHTML = `
			<div class="mascot-stage" data-mood="${this._mood}" aria-hidden="true">
				<div class="mascot-bubble" data-mascot-bubble hidden></div>

				<!-- Caveman: wild shaggy hair, big eyebrows, Animal-from-the-Muppets energy -->
				<svg class="mascot-svg mascot-caveman" viewBox="0 0 96 96" width="76" height="76">
					<!-- Wild spiky hair -->
					<path
						class="cm-hair"
						d="M16 44 C10 28, 18 14, 30 18 C34 6, 48 4, 54 14 C64 5, 78 14, 74 28 C86 30, 86 46, 76 52 Z"
						fill="#c2410c"
					/>
					<!-- Leopard-print tunic body -->
					<path d="M26 64 C26 52, 70 52, 70 64 L74 88 L22 88 Z" fill="#f59e0b" />
					<circle cx="38" cy="74" r="3.5" fill="#78350f" />
					<circle cx="56" cy="70" r="3" fill="#78350f" />
					<circle cx="50" cy="81" r="3.5" fill="#78350f" />
					<!-- Face -->
					<circle cx="48" cy="44" r="21" fill="#fdba74" />
					<!-- Wild shaggy beard -->
					<path d="M29 48 C30 66, 66 66, 67 48 C61 55, 35 55, 29 48 Z" fill="#9a3412" />
					<!-- Giant expressive eyes -->
					<circle cx="40" cy="40" r="6.5" fill="#ffffff" stroke="#1e293b" stroke-width="2" />
					<circle cx="56" cy="40" r="6.5" fill="#ffffff" stroke="#1e293b" stroke-width="2" />
					<circle class="cm-pupil" cx="41" cy="40" r="2.7" fill="#0f172a" />
					<circle class="cm-pupil" cx="55" cy="40" r="2.7" fill="#0f172a" />
					<!-- Thick crazy eyebrows -->
					<path class="cm-brows" d="M31 31 L46 34 M65 31 L50 34" stroke="#7c2d12" stroke-width="4" stroke-linecap="round" />
					<!-- Open goofy mouth -->
					<ellipse class="cm-mouth" cx="48" cy="54" rx="7" ry="4.5" fill="#7f1d1d" />
					<rect x="44" y="50" width="8" height="2.6" rx="1" fill="#ffffff" />
					<!-- Little bone club raised on right -->
					<g class="cm-club">
						<rect x="74" y="42" width="7" height="26" rx="3.5" transform="rotate(18 77 55)" fill="#e2e8f0" stroke="#475569" stroke-width="1.5" />
						<circle cx="79" cy="41" r="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.5" />
						<circle cx="84" cy="44" r="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.5" />
					</g>
				</svg>

				<!-- Pet Brontosaurus: friendly long neck, spots, wagging tail -->
				<svg class="mascot-svg mascot-dino" viewBox="0 0 112 96" width="88" height="76">
					<!-- Wagging tail -->
					<path
						class="dino-tail"
						d="M72 72 C88 72, 98 62, 104 52 C100 68, 88 80, 70 80 Z"
						fill="#16a34a"
					/>
					<!-- Legs -->
					<rect x="34" y="72" width="11" height="16" rx="5" fill="#15803d" />
					<rect x="58" y="72" width="11" height="16" rx="5" fill="#15803d" />
					<!-- Round body -->
					<ellipse cx="52" cy="68" rx="24" ry="16" fill="#22c55e" />
					<!-- Belly & playful spots -->
					<ellipse cx="50" cy="74" rx="16" ry="7" fill="#86efac" />
					<circle cx="58" cy="62" r="4" fill="#15803d" />
					<circle cx="46" cy="60" r="3" fill="#15803d" />
					<!-- Long expressive neck & head -->
					<g class="dino-neck">
						<path d="M34 64 C24 52, 22 32, 30 22 L42 26 C36 38, 38 52, 46 62 Z" fill="#22c55e" />
						<ellipse cx="32" cy="22" rx="14" ry="10.5" fill="#22c55e" />
						<!-- Big friendly eye -->
						<circle cx="28" cy="20" r="4.5" fill="#ffffff" stroke="#14532d" stroke-width="1.5" />
						<circle cx="27" cy="20" r="2.2" fill="#0f172a" />
						<!-- Happy grin -->
						<path d="M20 26 Q28 31 36 26" fill="none" stroke="#14532d" stroke-width="2" stroke-linecap="round" />
					</g>
				</svg>
			</div>
		`;
	}
}

if (!customElements.get('mathabunga-mascots')) {
	customElements.define('mathabunga-mascots', MathabungaMascots);
}
