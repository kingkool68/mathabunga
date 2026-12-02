import test from 'node:test';
import assert from 'node:assert/strict';
import {
	evaluateInput,
	getTrickyFacts,
	mergeFactStat,
	summarizeSession,
} from '../assets/js/modules/stats-store.mjs';

test('evaluateInput auto-submits once entered length reaches expected answer length', () => {
	// 2-digit answer: 14
	assert.deepEqual(evaluateInput('', 14), { ready: false, correct: false });
	assert.deepEqual(evaluateInput('1', 14), { ready: false, correct: false });
	assert.deepEqual(evaluateInput('14', 14), { ready: true, correct: true });
	assert.deepEqual(evaluateInput('15', 14), { ready: true, correct: false });

	// 1-digit answer: 7
	assert.deepEqual(evaluateInput('7', 7), { ready: true, correct: true });
	assert.deepEqual(evaluateInput('8', 7), { ready: true, correct: false });

	// Negative answer: -3 (length 2)
	assert.deepEqual(evaluateInput('-', -3), { ready: false, correct: false });
	assert.deepEqual(evaluateInput('-3', -3), { ready: true, correct: true });
	assert.deepEqual(evaluateInput('-4', -3), { ready: true, correct: false });

	// Force submit via Enter on shorter wrong input
	assert.deepEqual(evaluateInput('5', 14, true), {
		ready: true,
		correct: false,
	});
});

test('summarizeSession computes accuracy, best streak, average time, and missed list', () => {
	const p1 = { key: 'addition:2:3', a: 2, b: 3, symbol: '+', answer: 5 };
	const p2 = { key: 'addition:4:5', a: 4, b: 5, symbol: '+', answer: 9 };
	const attempts = [
		{ problem: p1, userAnswer: '5', correct: true, durationMs: 1000 },
		{ problem: p2, userAnswer: '9', correct: true, durationMs: 1200 },
		{ problem: p1, userAnswer: '6', correct: false, durationMs: 2000 },
		{ problem: p2, userAnswer: '9', correct: true, durationMs: 800 },
	];

	const summary = summarizeSession(attempts, 5000);
	assert.equal(summary.correct, 3);
	assert.equal(summary.incorrect, 1);
	assert.equal(summary.total, 4);
	assert.equal(summary.accuracy, 75);
	assert.equal(summary.bestStreak, 2);
	assert.equal(summary.avgMs, 1250);
	assert.equal(summary.missed.length, 1);
});

test('mergeFactStat accumulates per-fact stats and getTrickyFacts ranks by miss rate', () => {
	const p1 = {
		key: 'multiplication:7:8',
		operation: 'multiplication',
		a: 7,
		b: 8,
		symbol: '×',
		answer: 56,
	};
	const p2 = {
		key: 'multiplication:6:7',
		operation: 'multiplication',
		a: 6,
		b: 7,
		symbol: '×',
		answer: 42,
	};

	let f1 = mergeFactStat(
		null,
		'sam',
		{ problem: p1, correct: false, durationMs: 3000 },
		100
	);
	f1 = mergeFactStat(
		f1,
		'sam',
		{ problem: p1, correct: true, durationMs: 1000 },
		200
	);

	const f2 = mergeFactStat(
		null,
		'sam',
		{ problem: p2, correct: false, durationMs: 2000 },
		150
	);

	assert.equal(f1.attempts, 2);
	assert.equal(f1.correct, 1);
	assert.equal(f1.incorrect, 1);
	assert.equal(f1.avgMs, 2000);

	const tricky = getTrickyFacts([f1, f2]);
	assert.equal(tricky.length, 2);
	// f2 has 100% miss rate vs f1's 50%
	assert.equal(tricky[0].key, 'multiplication:6:7');
	assert.equal(tricky[1].key, 'multiplication:7:8');
});
