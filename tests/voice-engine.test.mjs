import test from 'node:test';
import assert from 'node:assert/strict';
import {
	parseSpokenNumber,
	parseVoiceCommand,
	problemToSpeechText,
} from '../assets/js/modules/voice-engine.mjs';

test('parseSpokenNumber parses direct digits and negatives', () => {
	assert.equal(parseSpokenNumber('0'), 0);
	assert.equal(parseSpokenNumber('14'), 14);
	assert.equal(parseSpokenNumber('-7'), -7);
	assert.equal(parseSpokenNumber('negative 5'), -5);
	assert.equal(parseSpokenNumber('minus 12'), -12);
	assert.equal(parseSpokenNumber('the answer is 56'), 56);
});

test('parseSpokenNumber parses English number words and compounds', () => {
	assert.equal(parseSpokenNumber('zero'), 0);
	assert.equal(parseSpokenNumber('twelve'), 12);
	assert.equal(parseSpokenNumber('twenty four'), 24);
	assert.equal(parseSpokenNumber('twenty-four'), 24);
	assert.equal(parseSpokenNumber('one hundred'), 100);
	assert.equal(parseSpokenNumber('one hundred and eight'), 108);
	assert.equal(parseSpokenNumber('one hundred forty four'), 144);
	assert.equal(parseSpokenNumber('negative nine'), -9);
	assert.equal(parseSpokenNumber('um forty two'), 42);
});

test('parseSpokenNumber handles common kid-speech homophones', () => {
	assert.equal(parseSpokenNumber('won'), 1);
	assert.equal(parseSpokenNumber('to'), 2);
	assert.equal(parseSpokenNumber('too'), 2);
	assert.equal(parseSpokenNumber('for'), 4);
	assert.equal(parseSpokenNumber('ate'), 8);
	assert.equal(parseSpokenNumber('oh'), 0);
});

test('parseSpokenNumber returns null for non-number speech', () => {
	assert.equal(parseSpokenNumber(''), null);
	assert.equal(parseSpokenNumber('hello world'), null);
	assert.equal(parseSpokenNumber('um wait'), null);
});

test('parseVoiceCommand recognizes repeat, skip, and stop', () => {
	assert.equal(parseVoiceCommand('repeat please'), 'repeat');
	assert.equal(parseVoiceCommand('say that again'), 'repeat');
	assert.equal(parseVoiceCommand('skip'), 'skip');
	assert.equal(parseVoiceCommand('pass'), 'skip');
	assert.equal(parseVoiceCommand('stop'), 'stop');
	assert.equal(parseVoiceCommand('twenty four'), null);
});

test('problemToSpeechText formats all four operations naturally', () => {
	assert.equal(
		problemToSpeechText({ operation: 'addition', a: 7, b: 5 }),
		'7 plus 5'
	);
	assert.equal(
		problemToSpeechText({ operation: 'subtraction', a: 12, b: 4 }),
		'12 minus 4'
	);
	assert.equal(
		problemToSpeechText({ operation: 'multiplication', a: 7, b: 8 }),
		'7 times 8'
	);
	assert.equal(
		problemToSpeechText({ operation: 'division', a: 56, b: 8 }),
		'56 divided by 8'
	);
});
