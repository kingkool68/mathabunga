import {
	getIdealDensity,
	OPERATION_META,
	WORKSHEET_PRESETS,
} from '../modules/math-engine.mjs';

/**
 * <mathabunga-worksheet> Web Component
 * Auto-paginates a list of generated math problems into printable
 * worksheet pages (and optional matching answer key pages).
 */
export class MathabungaWorksheet extends HTMLElement {
	constructor() {
		super();
		this._state = null;
	}

	/**
	 * Update worksheet state and re-render all pages.
	 *
	 * @param {{ problems: Array<object>, meta: object, options: object }} state
	 */
	setState(state) {
		this._state = state;
		this.render();
	}

	connectedCallback() {
		if (this._state) {
			this.render();
		}
	}

	getTitle(operations) {
		if (!operations || operations.length === 0) {
			return 'Math Practice';
		}
		if (operations.length === 4) {
			return 'Mixed Math Facts';
		}
		return operations
			.map((op) => OPERATION_META[op]?.label || op)
			.join(' & ');
	}

	chunkProblems(problems, perPage) {
		const pages = [];
		for (let i = 0; i < problems.length; i += perPage) {
			pages.push(problems.slice(i, i + perPage));
		}
		return pages;
	}

	renderPage({
		problems,
		pageIndex,
		totalPages,
		isAnswerKey,
		layout,
		preset,
		paper,
		showHeader,
		title,
		rangeLabel,
	}) {
		const headerHtml =
			pageIndex === 0
				? `
			<header class="ws-page-header">
				<div class="ws-page-title-row">
					<h2 class="ws-page-title">${title}${isAnswerKey ? ' — Answer Key' : ''}</h2>
					<span class="ws-page-meta">${rangeLabel}</span>
				</div>
				${
					showHeader && !isAnswerKey
						? `
				<div class="ws-student-fields">
					<span class="ws-field ws-field-name">Name: <span class="ws-line"></span></span>
					<span class="ws-field ws-field-date">Date: <span class="ws-line"></span></span>
					<span class="ws-field ws-field-score">Score: <span class="ws-line"></span> / ${this._state.problems.length}</span>
				</div>`
						: ''
				}
			</header>`
				: `
			<header class="ws-page-header ws-page-header-cont">
				<span class="ws-page-title">${title}${isAnswerKey ? ' — Answer Key' : ''}</span>
				<span class="ws-page-meta">Page ${pageIndex + 1} of ${totalPages}</span>
			</header>`;

		const itemsHtml = problems
			.map(
				(p) => `
				<div class="ws-cell">
					<mathabunga-problem
						a="${p.a}"
						b="${p.b}"
						symbol="${p.symbol}"
						answer="${p.answer}"
						layout="${layout}"
						${isAnswerKey ? 'show-answer' : ''}
					></mathabunga-problem>
				</div>`
			)
			.join('');

		return `
			<section
				class="worksheet-page ${isAnswerKey ? 'is-answer-key' : ''}"
				data-paper="${paper}"
				data-layout="${layout}"
				data-density="${preset.id}"
				style="--ws-cols: ${preset.cols}; --ws-rows: ${preset.rows};"
			>
				${headerHtml}
				<div class="ws-grid">
					${itemsHtml}
				</div>
				<footer class="ws-page-footer">
					<span>Mathabunga</span>
					<span>${isAnswerKey ? 'Answer Key • ' : ''}Page ${pageIndex + 1} of ${totalPages}</span>
				</footer>
			</section>
		`;
	}

	render() {
		if (!this._state) {
			return;
		}

		const { problems, meta, options } = this._state;
		const layout =
			options.layout === 'horizontal' ? 'horizontal' : 'vertical';
		const presetsForLayout = WORKSHEET_PRESETS[layout];
		const resolvedDensity =
			!options.density || options.density === 'auto'
				? getIdealDensity(problems.length, layout)
				: options.density;
		const preset =
			presetsForLayout[resolvedDensity] || presetsForLayout.standard;
		const paper = options.paper === 'a4' ? 'a4' : 'letter';
		const showHeader = options.showHeader !== false;
		const includeAnswerKey = Boolean(options.answerKey);

		const perPage = preset.cols * preset.rows;
		const chunks = this.chunkProblems(problems, perPage);
		const title = this.getTitle(meta.operations);
		const rangeLabel = `Numbers ${meta.min}–${meta.max}`;

		const worksheetPages = chunks
			.map((chunk, idx) =>
				this.renderPage({
					problems: chunk,
					pageIndex: idx,
					totalPages: chunks.length,
					isAnswerKey: false,
					layout,
					preset,
					paper,
					showHeader,
					title,
					rangeLabel,
				})
			)
			.join('');

		const answerKeyPages = includeAnswerKey
			? chunks
					.map((chunk, idx) =>
						this.renderPage({
							problems: chunk,
							pageIndex: idx,
							totalPages: chunks.length,
							isAnswerKey: true,
							layout,
							preset,
							paper,
							showHeader: false,
							title,
							rangeLabel,
						})
					)
					.join('')
			: '';

		this.innerHTML = `<div class="ws-pages">${worksheetPages}${answerKeyPages}</div>`;
	}
}

if (!customElements.get('mathabunga-worksheet')) {
	customElements.define('mathabunga-worksheet', MathabungaWorksheet);
}
