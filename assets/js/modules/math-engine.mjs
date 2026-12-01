/**
 * Core client-side math problem generator for Mathabunga.
 * Shared across Worksheets (Phase 1) and Online Flash Cards (Phase 2+).
 */

export const OPERATION_META = {
	addition: { id: 'addition', symbol: '+', label: 'Addition' },
	subtraction: { id: 'subtraction', symbol: '−', label: 'Subtraction' },
	multiplication: {
		id: 'multiplication',
		symbol: '×',
		label: 'Multiplication',
	},
	division: { id: 'division', symbol: '÷', label: 'Division' },
};

const OP_ALIASES = {
	'+': 'addition',
	addition: 'addition',
	'-': 'subtraction',
	'−': 'subtraction',
	subtraction: 'subtraction',
	'*': 'multiplication',
	'×': 'multiplication',
	multiplication: 'multiplication',
	'/': 'division',
	'÷': 'division',
	division: 'division',
};

export const WORKSHEET_PRESETS = {
	vertical: {
		large: { id: 'large', label: 'Large (16/page)', cols: 4, rows: 4 },
		standard: {
			id: 'standard',
			label: 'Standard (25/page)',
			cols: 5,
			rows: 5,
		},
		compact: {
			id: 'compact',
			label: 'Compact (40/page)',
			cols: 5,
			rows: 8,
		},
		drill: { id: 'drill', label: 'Drill (100/page)', cols: 10, rows: 10 },
	},
	horizontal: {
		large: { id: 'large', label: 'Large (16/page)', cols: 2, rows: 8 },
		standard: {
			id: 'standard',
			label: 'Standard (30/page)',
			cols: 3,
			rows: 10,
		},
		compact: {
			id: 'compact',
			label: 'Compact (48/page)',
			cols: 4,
			rows: 12,
		},
		drill: { id: 'drill', label: 'Drill (80/page)', cols: 4, rows: 20 },
	},
};

/**
 * Choose the ideal worksheet density preset for a given problem count and layout.
 * Prefers the largest comfortable single-page fit, exact multi-page splits
 * (e.g., 50 vertical -> 2x25 Standard, 80 vertical -> 2x40 Compact), and
 * Drill density for classic 100-problem speed sheets.
 *
 * @param {number} count
 * @param {'vertical'|'horizontal'} [layout='vertical']
 * @return {'large'|'standard'|'compact'|'drill'}
 */
export function getIdealDensity(count, layout = 'vertical') {
	const safeCount = Math.max(1, Math.trunc(Number(count) || 25));
	const presets =
		WORKSHEET_PRESETS[layout === 'horizontal' ? 'horizontal' : 'vertical'];

	const cap = (id) => presets[id].cols * presets[id].rows;

	if (safeCount <= cap('large')) {
		return 'large';
	}
	if (safeCount <= cap('standard')) {
		return 'standard';
	}
	if (safeCount <= cap('compact')) {
		return 'compact';
	}
	if (safeCount % cap('standard') === 0 && safeCount <= cap('standard') * 3) {
		return 'standard';
	}
	if (safeCount % cap('compact') === 0 && safeCount <= cap('compact') * 2) {
		return 'compact';
	}
	if (safeCount <= cap('drill')) {
		return 'drill';
	}
	if (safeCount % cap('standard') === 0) {
		return 'standard';
	}
	if (safeCount % cap('compact') === 0) {
		return 'compact';
	}
	return 'drill';
}

/**
 * Normalize an operation name or symbol to a canonical operation ID.
 *
 * @param {string} op
 * @return {string|null}
 */
export function normalizeOperation(op) {
	if (typeof op !== 'string') {
		return null;
	}
	return OP_ALIASES[op.trim().toLowerCase()] || null;
}

/**
 * Fisher-Yates shuffle (in-place on a shallow copy).
 *
 * @template T
 * @param {T[]} items
 * @param {() => number} rng
 * @return {T[]}
 */
function shuffle(items, rng = Math.random) {
	const arr = items.slice();
	for (let i = arr.length - 1; i > 0; i--) {
		const j = Math.floor(rng() * (i + 1));
		[arr[i], arr[j]] = [arr[j], arr[i]];
	}
	return arr;
}

function makeProblem(operation, a, b, answer) {
	const meta = OPERATION_META[operation];
	return {
		operation,
		symbol: meta.symbol,
		a,
		b,
		answer,
		key: `${operation}:${a}:${b}`,
	};
}

/**
 * Build the complete unique problem pool for a single operation and range.
 *
 * @param {string} operation
 * @param {number} min
 * @param {number} max
 * @param {boolean} allowNegatives
 * @return {Array<object>}
 */
function buildOperationPool(operation, min, max, allowNegatives) {
	const pool = [];

	if (operation === 'addition') {
		for (let a = min; a <= max; a++) {
			for (let b = min; b <= max; b++) {
				pool.push(makeProblem('addition', a, b, a + b));
			}
		}
	} else if (operation === 'multiplication') {
		for (let a = min; a <= max; a++) {
			for (let b = min; b <= max; b++) {
				pool.push(makeProblem('multiplication', a, b, a * b));
			}
		}
	} else if (operation === 'subtraction') {
		for (let a = min; a <= max; a++) {
			const maxB = allowNegatives ? max : a;
			for (let b = min; b <= maxB; b++) {
				pool.push(makeProblem('subtraction', a, b, a - b));
			}
		}
	} else if (operation === 'division') {
		const divisorMin = Math.max(1, min);
		const divisorMax = Math.max(divisorMin, max);
		for (let divisor = divisorMin; divisor <= divisorMax; divisor++) {
			for (let quotient = min; quotient <= max; quotient++) {
				const dividend = divisor * quotient;
				pool.push(makeProblem('division', dividend, divisor, quotient));
			}
		}
	}

	return pool;
}

/**
 * Random integer in [min, max] inclusive.
 */
function randInt(min, max, rng) {
	return Math.floor(rng() * (max - min + 1)) + min;
}

/**
 * Sample a single random problem (used when the number range is too large to enumerate).
 */
function sampleProblem(operation, min, max, allowNegatives, rng) {
	if (operation === 'addition') {
		const a = randInt(min, max, rng);
		const b = randInt(min, max, rng);
		return makeProblem('addition', a, b, a + b);
	}
	if (operation === 'multiplication') {
		const a = randInt(min, max, rng);
		const b = randInt(min, max, rng);
		return makeProblem('multiplication', a, b, a * b);
	}
	if (operation === 'subtraction') {
		let a = randInt(min, max, rng);
		let b = randInt(min, max, rng);
		if (!allowNegatives && b > a) {
			[a, b] = [b, a];
		}
		return makeProblem('subtraction', a, b, a - b);
	}
	// division
	const divisorMin = Math.max(1, min);
	const divisorMax = Math.max(divisorMin, max);
	const divisor = randInt(divisorMin, divisorMax, rng);
	const quotient = randInt(min, max, rng);
	return makeProblem('division', divisor * quotient, divisor, quotient);
}

/**
 * Generate a list of math problems according to Mathabunga's rules.
 *
 * @param {object} [options]
 * @param {string[]} [options.operations=['addition']]
 * @param {number} [options.min=0]
 * @param {number} [options.max=12]
 * @param {number} [options.count=25]
 * @param {boolean} [options.allowNegatives=false]
 * @param {() => number} [options.rng=Math.random]
 * @return {{ problems: Array<object>, meta: { uniquePoolSize: number, repeated: boolean, operations: string[], min: number, max: number } }}
 */
export function generateProblems(options = {}) {
	const rawOps = Array.isArray(options.operations)
		? options.operations
		: [options.operations || 'addition'];

	const operations = [
		...new Set(rawOps.map(normalizeOperation).filter(Boolean)),
	];
	if (operations.length === 0) {
		operations.push('addition');
	}

	let min = Number.isFinite(Number(options.min))
		? Math.trunc(Number(options.min))
		: 0;
	let max = Number.isFinite(Number(options.max))
		? Math.trunc(Number(options.max))
		: 12;

	if (min > max) {
		[min, max] = [max, min];
	}
	min = Math.max(0, min);
	max = Math.max(min, max);

	const count = Math.max(
		1,
		Math.min(500, Math.trunc(Number(options.count) || 25))
	);
	const allowNegatives = Boolean(options.allowNegatives);
	const rng = typeof options.rng === 'function' ? options.rng : Math.random;

	const rangeSpan = max - min + 1;

	// For typical elementary ranges (<= 60 numbers), enumerate exact unique facts
	// so we can guarantee zero duplicates until exhausted, then even cycling.
	if (rangeSpan <= 60) {
		const pool = [];
		for (const op of operations) {
			pool.push(...buildOperationPool(op, min, max, allowNegatives));
		}

		const problems = [];
		let lastKey = null;

		while (problems.length < count) {
			const round = shuffle(pool, rng);
			if (
				round.length > 1 &&
				lastKey !== null &&
				round[0].key === lastKey
			) {
				// Swap first item with a random later item to prevent back-to-back repeats
				const swapIdx = 1 + Math.floor(rng() * (round.length - 1));
				[round[0], round[swapIdx]] = [round[swapIdx], round[0]];
			}

			for (const item of round) {
				if (problems.length >= count) {
					break;
				}
				problems.push(item);
				lastKey = item.key;
			}
		}

		return {
			problems,
			meta: {
				uniquePoolSize: pool.length,
				repeated: count > pool.length,
				operations,
				min,
				max,
			},
		};
	}

	// Large range fallback: random sampling with deduplication
	const problems = [];
	const seen = new Set();
	let attempts = 0;
	const maxAttempts = count * 20;

	while (problems.length < count && attempts < maxAttempts) {
		attempts++;
		const op = operations[Math.floor(rng() * operations.length)];
		const problem = sampleProblem(op, min, max, allowNegatives, rng);
		if (!seen.has(problem.key)) {
			seen.add(problem.key);
			problems.push(problem);
		}
	}

	return {
		problems,
		meta: {
			uniquePoolSize: Infinity,
			repeated: false,
			operations,
			min,
			max,
		},
	};
}
