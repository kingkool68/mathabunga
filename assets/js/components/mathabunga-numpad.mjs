/**
 * <mathabunga-numpad> Web Component
 * Tactile on-screen number pad for touch and mouse input during flash cards.
 * Dispatches `numpad-input` with `{ detail: { value: '0'..'9' | 'backspace' | 'minus' } }`.
 */
export class MathabungaNumpad extends HTMLElement {
	static get observedAttributes() {
		return ['allow-negative', 'disabled'];
	}

	attributeChangedCallback(name, oldValue, newValue) {
		if (oldValue !== newValue && this.isConnected) {
			this.render();
		}
	}

	connectedCallback() {
		this.render();
		this.addEventListener('click', this._onClick);
	}

	disconnectedCallback() {
		this.removeEventListener('click', this._onClick);
	}

	_onClick = (event) => {
		const btn = event.target.closest('button[data-key]');
		if (!btn || btn.disabled) {
			return;
		}
		this.dispatchEvent(
			new CustomEvent('numpad-input', {
				bubbles: true,
				detail: { value: btn.getAttribute('data-key') },
			})
		);
	};

	render() {
		const allowNegative = this.hasAttribute('allow-negative');
		const disabled = this.hasAttribute('disabled') ? 'disabled' : '';

		this.innerHTML = `
			<div class="numpad-grid" role="group" aria-label="Number pad">
				<button type="button" class="numpad-btn" data-key="1" ${disabled}>1</button>
				<button type="button" class="numpad-btn" data-key="2" ${disabled}>2</button>
				<button type="button" class="numpad-btn" data-key="3" ${disabled}>3</button>
				<button type="button" class="numpad-btn" data-key="4" ${disabled}>4</button>
				<button type="button" class="numpad-btn" data-key="5" ${disabled}>5</button>
				<button type="button" class="numpad-btn" data-key="6" ${disabled}>6</button>
				<button type="button" class="numpad-btn" data-key="7" ${disabled}>7</button>
				<button type="button" class="numpad-btn" data-key="8" ${disabled}>8</button>
				<button type="button" class="numpad-btn" data-key="9" ${disabled}>9</button>
				${
					allowNegative
						? `<button type="button" class="numpad-btn numpad-btn-alt" data-key="minus" aria-label="Negative sign" ${disabled}>−</button>`
						: `<span class="numpad-spacer" aria-hidden="true"></span>`
				}
				<button type="button" class="numpad-btn" data-key="0" ${disabled}>0</button>
				<button type="button" class="numpad-btn numpad-btn-alt" data-key="backspace" aria-label="Backspace" ${disabled}>⌫</button>
			</div>
		`;
	}
}

if (!customElements.get('mathabunga-numpad')) {
	customElements.define('mathabunga-numpad', MathabungaNumpad);
}
