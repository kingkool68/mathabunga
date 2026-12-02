import {
	generateProblems,
	getIdealDensity,
	WORKSHEET_PRESETS,
} from './modules/math-engine.mjs';
import { soundEngine } from './modules/sound-engine.mjs';
import './components/mathabunga-problem.mjs';
import './components/mathabunga-worksheet.mjs';
import './components/mathabunga-flashcards.mjs';

const STORAGE_KEY = 'mathabunga:worksheet-options:v1';

const DEFAULT_OPTIONS = {
	operations: ['addition'],
	min: 0,
	max: 12,
	count: 25,
	layout: 'vertical',
	density: 'auto',
	paper: 'letter',
	allowNegatives: false,
	showHeader: true,
	answerKey: true,
};

function loadOptions() {
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		if (!raw) {
			return { ...DEFAULT_OPTIONS };
		}
		const parsed = JSON.parse(raw);
		return {
			...DEFAULT_OPTIONS,
			...parsed,
			operations:
				Array.isArray(parsed.operations) && parsed.operations.length > 0
					? parsed.operations
					: DEFAULT_OPTIONS.operations,
		};
	} catch {
		return { ...DEFAULT_OPTIONS };
	}
}

function saveOptions(options) {
	try {
		window.localStorage.setItem(STORAGE_KEY, JSON.stringify(options));
	} catch {
		// Ignore storage quota or private mode errors
	}
}

function syncPrintPageRule(paper) {
	let styleEl = document.getElementById('mathabunga-page-rule');
	if (!styleEl) {
		styleEl = document.createElement('style');
		styleEl.id = 'mathabunga-page-rule';
		document.head.appendChild(styleEl);
	}
	const size = paper === 'a4' ? 'A4 portrait' : 'letter portrait';
	styleEl.textContent = `@page { size: ${size}; margin: 0.4in; }`;
}

function initNavigation() {
	const navButtons = document.querySelectorAll('[data-view-target]');
	const panels = document.querySelectorAll('[data-view-panel]');

	navButtons.forEach((btn) => {
		btn.addEventListener('click', () => {
			const target = btn.getAttribute('data-view-target');
			navButtons.forEach((b) => {
				const active = b === btn;
				b.classList.toggle('is-active', active);
				b.setAttribute('aria-selected', String(active));
			});
			panels.forEach((panel) => {
				const match = panel.getAttribute('data-view-panel') === target;
				panel.hidden = !match;
			});
			if (target !== 'flashcards') {
				const fc = document.querySelector('mathabunga-flashcards');
				if (fc && typeof fc.voice?.stop === 'function') {
					fc.voice.stop();
				}
			}
		});
	});
}

function initWorksheetBuilder() {
	const form = document.getElementById('worksheet-form');
	const worksheetEl = document.getElementById('worksheet-preview');
	const summaryEl = document.getElementById('worksheet-summary');
	const densitySelect = document.getElementById('ws-density');
	const negativesRow = document.getElementById('ws-negatives-row');
	const shuffleBtn = document.getElementById('ws-shuffle');
	const printBtn = document.getElementById('ws-print');

	if (!form || !worksheetEl) {
		return;
	}

	let options = loadOptions();

	function populateDensityOptions(layout, currentDensity, count) {
		const presets = WORKSHEET_PRESETS[layout] || WORKSHEET_PRESETS.vertical;
		const idealId = getIdealDensity(count, layout);
		const idealLabel = presets[idealId]?.label || '';
		const autoOption = `<option value="auto" ${currentDensity === 'auto' ? 'selected' : ''}>Auto — ${idealLabel}</option>`;
		const manualOptions = Object.values(presets)
			.map(
				(p) =>
					`<option value="${p.id}" ${p.id === currentDensity ? 'selected' : ''}>${p.label}</option>`
			)
			.join('');
		densitySelect.innerHTML = autoOption + manualOptions;
	}

	function syncFormFromOptions() {
		form.querySelectorAll('input[name="operations"]').forEach((input) => {
			input.checked = options.operations.includes(input.value);
		});
		form.elements.min.value = options.min;
		form.elements.max.value = options.max;
		form.elements.count.value = options.count;
		form.elements.layout.value = options.layout;
		form.elements.paper.value = options.paper;
		form.elements.allowNegatives.checked = options.allowNegatives;
		form.elements.showHeader.checked = options.showHeader;
		form.elements.answerKey.checked = options.answerKey;

		populateDensityOptions(options.layout, options.density, options.count);
		updateNegativesVisibility();
	}

	function updateNegativesVisibility() {
		if (!negativesRow) {
			return;
		}
		const hasSub = options.operations.includes('subtraction');
		negativesRow.hidden = !hasSub;
	}

	function readOptionsFromForm() {
		const checkedOps = Array.from(
			form.querySelectorAll('input[name="operations"]:checked')
		).map((el) => el.value);

		return {
			operations: checkedOps.length > 0 ? checkedOps : ['addition'],
			min: Math.max(0, parseInt(form.elements.min.value, 10) || 0),
			max: Math.max(0, parseInt(form.elements.max.value, 10) || 0),
			count: Math.max(
				1,
				Math.min(500, parseInt(form.elements.count.value, 10) || 25)
			),
			layout:
				form.elements.layout.value === 'horizontal'
					? 'horizontal'
					: 'vertical',
			density: form.elements.density.value || 'auto',
			paper: form.elements.paper.value === 'a4' ? 'a4' : 'letter',
			allowNegatives: form.elements.allowNegatives.checked,
			showHeader: form.elements.showHeader.checked,
			answerKey: form.elements.answerKey.checked,
		};
	}

	function renderWorksheet() {
		const result = generateProblems({
			operations: options.operations,
			min: options.min,
			max: options.max,
			count: options.count,
			allowNegatives: options.allowNegatives,
		});

		syncPrintPageRule(options.paper);
		worksheetEl.setState({
			problems: result.problems,
			meta: result.meta,
			options,
		});

		if (summaryEl) {
			const presets = WORKSHEET_PRESETS[options.layout];
			const resolvedDensity =
				options.density === 'auto'
					? getIdealDensity(result.problems.length, options.layout)
					: options.density;
			const preset = presets[resolvedDensity] || presets.standard;
			const perPage = preset.cols * preset.rows;
			const pageCount = Math.ceil(result.problems.length / perPage);
			const keyNote = options.answerKey
				? ` + ${pageCount} answer key`
				: '';
			const repeatNote = result.meta.repeated
				? ` • Cycling evenly across ${result.meta.uniquePoolSize} unique facts`
				: '';
			summaryEl.textContent = `${result.problems.length} problems • ${pageCount} ${pageCount === 1 ? 'page' : 'pages'}${keyNote}${repeatNote}`;
		}
	}

	// Prevent unchecking the last remaining operation
	form.querySelectorAll('input[name="operations"]').forEach((checkbox) => {
		checkbox.addEventListener('change', () => {
			const checked = form.querySelectorAll(
				'input[name="operations"]:checked'
			);
			if (checked.length === 0) {
				checkbox.checked = true;
			}
		});
	});

	// Quick problem-count preset chips
	form.querySelectorAll('[data-count-preset]').forEach((btn) => {
		btn.addEventListener('click', () => {
			form.elements.count.value = btn.getAttribute('data-count-preset');
			options = readOptionsFromForm();
			populateDensityOptions(
				options.layout,
				options.density,
				options.count
			);
			saveOptions(options);
			renderWorksheet();
		});
	});

	form.addEventListener('change', (event) => {
		options = readOptionsFromForm();
		if (
			event.target.name === 'layout' ||
			event.target.name === 'count'
		) {
			populateDensityOptions(
				options.layout,
				options.density,
				options.count
			);
		}
		updateNegativesVisibility();
		saveOptions(options);
		renderWorksheet();
	});

	if (shuffleBtn) {
		shuffleBtn.addEventListener('click', () => {
			renderWorksheet();
		});
	}

	if (printBtn) {
		printBtn.addEventListener('click', () => {
			window.print();
		});
	}

	syncFormFromOptions();
	renderWorksheet();
}

function registerServiceWorker() {
	if ('serviceWorker' in navigator) {
		window.addEventListener('load', () => {
			navigator.serviceWorker.register('./sw.js').catch(() => {
				// Service worker registration may fail on non-HTTPS non-localhost origins
			});
		});
	}
}

function initHeaderControls() {
	const muteBtn = document.getElementById('app-mute-btn');
	const installBtn = document.getElementById('app-install-btn');
	const offlineBadge = document.getElementById('app-offline-badge');

	if (muteBtn) {
		const syncMuteUI = () => {
			const muted = soundEngine.isMuted();
			muteBtn.textContent = muted ? '🔇' : '🔊';
			muteBtn.setAttribute('aria-pressed', String(muted));
			muteBtn.setAttribute(
				'aria-label',
				muted ? 'Unmute mascot sounds' : 'Mute mascot sounds'
			);
		};
		syncMuteUI();
		muteBtn.addEventListener('click', () => {
			soundEngine.toggleMute();
			syncMuteUI();
		});
	}

	if (offlineBadge) {
		const syncOnline = () => {
			offlineBadge.hidden = navigator.onLine !== false;
		};
		syncOnline();
		window.addEventListener('online', syncOnline);
		window.addEventListener('offline', syncOnline);
	}

	if (installBtn) {
		let deferredPrompt = null;
		window.addEventListener('beforeinstallprompt', (event) => {
			event.preventDefault();
			deferredPrompt = event;
			installBtn.hidden = false;
		});
		installBtn.addEventListener('click', async () => {
			if (!deferredPrompt) {
				return;
			}
			deferredPrompt.prompt();
			try {
				await deferredPrompt.userChoice;
			} catch {
				// ignore
			}
			deferredPrompt = null;
			installBtn.hidden = true;
		});
		window.addEventListener('appinstalled', () => {
			deferredPrompt = null;
			installBtn.hidden = true;
		});
	}
}

document.addEventListener('DOMContentLoaded', () => {
	initNavigation();
	initHeaderControls();
	initWorksheetBuilder();
	registerServiceWorker();
});
