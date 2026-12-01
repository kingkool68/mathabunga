/**
 * <mathabunga-problem> Web Component
 * Renders a single math fact in vertical or horizontal orientation,
 * with optional answer display for answer keys.
 */
export class MathabungaProblem extends HTMLElement {
	static get observedAttributes() {
		return ['a', 'b', 'symbol', 'answer', 'layout', 'show-answer'];
	}

	attributeChangedCallback(name, oldValue, newValue) {
		if (oldValue !== newValue && this.isConnected) {
			this.render();
		}
	}

	connectedCallback() {
		this.render();
	}

	render() {
		const a = this.getAttribute('a') ?? '0';
		const b = this.getAttribute('b') ?? '0';
		const symbol = this.getAttribute('symbol') ?? '+';
		const answer = this.getAttribute('answer') ?? '';
		const layout =
			this.getAttribute('layout') === 'horizontal'
				? 'horizontal'
				: 'vertical';
		const showAnswer = this.hasAttribute('show-answer');

		this.setAttribute('data-layout', layout);

		if (layout === 'horizontal') {
			this.innerHTML = `
				<div class="mp-inner mp-horizontal ${showAnswer ? 'is-answer' : ''}">
					<span class="mp-operand">${a}</span>
					<span class="mp-operator" aria-hidden="true">${symbol}</span>
					<span class="mp-operand">${b}</span>
					<span class="mp-equals" aria-hidden="true">=</span>
					<span class="mp-answer-line">${showAnswer ? `<span class="mp-answer">${answer}</span>` : ''}</span>
				</div>
			`;
			return;
		}

		this.innerHTML = `
			<div class="mp-inner mp-vertical ${showAnswer ? 'is-answer' : ''}">
				<div class="mp-top">${a}</div>
				<div class="mp-bottom">
					<span class="mp-operator" aria-hidden="true">${symbol}</span>
					<span class="mp-bottom-num">${b}</span>
				</div>
				<div class="mp-answer-space">
					${showAnswer ? `<span class="mp-answer">${answer}</span>` : ''}
				</div>
			</div>
		`;
	}
}

if (!customElements.get('mathabunga-problem')) {
	customElements.define('mathabunga-problem', MathabungaProblem);
}
