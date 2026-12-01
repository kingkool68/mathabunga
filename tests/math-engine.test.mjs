import test from 'node:test';
import assert from 'node:assert/strict';
import {
	generateProblems,
	getIdealDensity,
	normalizeOperation,
} from '../assets/js/modules/math-engine.mjs';

test('normalizeOperation handles names and symbols', () => {
	assert.equal(normalizeOperation('+'), 'addition');
	assert.equal(normalizeOperation('addition'), 'addition');
	assert.equal(normalizeOperation('-'), 'subtraction');
	assert.equal(normalizeOperation('−'), 'subtraction');
	assert.equal(normalizeOperation('*'), 'multiplication');
	assert.equal(normalizeOperation('×'), 'multiplication');
	assert.equal(normalizeOperation('/'), 'division');
	assert.equal(normalizeOperation('÷'), 'division');
	assert.equal(normalizeOperation('unknown'), null);
});

test('addition stays within [min, max] and computes accurate answers', () => {
	const { problems } = generateProblems({
		operations: ['addition'],
		min: 2,
		max: 9,
		count: 40,
	});

	assert.equal(problems.length, 40);
	for (const p of problems) {
		assert.equal(p.operation, 'addition');
		assert.equal(p.symbol, '+');
		assert.ok(p.a >= 2 && p.a <= 9);
		assert.ok(p.b >= 2 && p.b <= 9);
		assert.equal(p.answer, p.a + p.b);
	}
});

test('subtraction enforces non-negative answers by default', () => {
	const { problems } = generateProblems({
		operations: ['subtraction'],
		min: 0,
		max: 12,
		count: 60,
		allowNegatives: false,
	});

	assert.equal(problems.length, 60);
	for (const p of problems) {
		assert.equal(p.operation, 'subtraction');
		assert.ok(p.a >= p.b, `expected ${p.a} >= ${p.b}`);
		assert.ok(p.answer >= 0);
		assert.equal(p.answer, p.a - p.b);
	}
});

test('subtraction allows negative answers when allowNegatives is true', () => {
	const { problems, meta } = generateProblems({
		operations: ['subtraction'],
		min: 1,
		max: 5,
		count: 25,
		allowNegatives: true,
	});

	assert.equal(meta.uniquePoolSize, 25);
	const hasNegative = problems.some((p) => p.answer < 0);
	assert.ok(hasNegative, 'expected negative subtraction results in full pool');
});

test('division uses factor/quotient bounds with whole-number answers and no divide-by-zero', () => {
	const { problems, meta } = generateProblems({
		operations: ['division'],
		min: 0,
		max: 12,
		count: 156,
	});

	// divisor in 1..12 (12 values) * quotient in 0..12 (13 values) = 156 unique facts
	assert.equal(meta.uniquePoolSize, 156);
	assert.equal(problems.length, 156);

	for (const p of problems) {
		assert.equal(p.operation, 'division');
		assert.equal(p.symbol, '÷');
		assert.ok(p.b >= 1 && p.b <= 12, `divisor ${p.b} out of bounds`);
		assert.ok(p.answer >= 0 && p.answer <= 12, `quotient ${p.answer} out of bounds`);
		assert.equal(p.a, p.b * p.answer);
		assert.equal(p.a % p.b, 0);
	}
});

test('mixed operations include problems across selected operations', () => {
	const { problems } = generateProblems({
		operations: ['addition', 'subtraction', 'multiplication', 'division'],
		min: 1,
		max: 5,
		count: 60,
	});

	const seenOps = new Set(problems.map((p) => p.operation));
	assert.equal(seenOps.size, 4);
});

test('avoids duplicates while unique pool lasts and avoids back-to-back repeats when cycling', () => {
	// Range 1..3 for addition has 9 unique facts. Asking for 27 cycles 3 full rounds.
	const { problems, meta } = generateProblems({
		operations: ['addition'],
		min: 1,
		max: 3,
		count: 27,
	});

	assert.equal(meta.uniquePoolSize, 9);
	assert.equal(meta.repeated, true);

	// First 9 must all be unique
	const firstRoundKeys = new Set(problems.slice(0, 9).map((p) => p.key));
	assert.equal(firstRoundKeys.size, 9);

	// Every fact should appear exactly 3 times across 27 problems
	const counts = new Map();
	for (const p of problems) {
		counts.set(p.key, (counts.get(p.key) || 0) + 1);
	}
	for (const c of counts.values()) {
		assert.equal(c, 3);
	}

	// No back-to-back duplicates
	for (let i = 1; i < problems.length; i++) {
		assert.notEqual(
			problems[i].key,
			problems[i - 1].key,
			`back-to-back duplicate at index ${i}`
		);
	}
});

test('swaps min and max if inverted and guards min=0 max=0 division', () => {
	const { problems } = generateProblems({
		operations: ['division'],
		min: 0,
		max: 0,
		count: 3,
	});
	assert.equal(problems.length, 3);
	for (const p of problems) {
		assert.equal(p.b, 1);
		assert.equal(p.a, 0);
		assert.equal(p.answer, 0);
	}
});

test('getIdealDensity picks clean single-page fits and exact multi-page splits', () => {
	// Vertical: 16 large, 25 standard, 40 compact, 100 drill
	assert.equal(getIdealDensity(10, 'vertical'), 'large');
	assert.equal(getIdealDensity(16, 'vertical'), 'large');
	assert.equal(getIdealDensity(25, 'vertical'), 'standard');
	assert.equal(getIdealDensity(40, 'vertical'), 'compact');
	assert.equal(getIdealDensity(50, 'vertical'), 'standard'); // 2 x 25
	assert.equal(getIdealDensity(80, 'vertical'), 'compact'); // 2 x 40
	assert.equal(getIdealDensity(100, 'vertical'), 'drill'); // 1 x 100

	// Horizontal: 16 large, 30 standard, 48 compact, 80 drill
	assert.equal(getIdealDensity(16, 'horizontal'), 'large');
	assert.equal(getIdealDensity(30, 'horizontal'), 'standard');
	assert.equal(getIdealDensity(48, 'horizontal'), 'compact');
	assert.equal(getIdealDensity(60, 'horizontal'), 'standard'); // 2 x 30
	assert.equal(getIdealDensity(80, 'horizontal'), 'drill'); // 1 x 80
});
