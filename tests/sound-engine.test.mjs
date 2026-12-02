import test from 'node:test';
import assert from 'node:assert/strict';
import { SoundEngine } from '../assets/js/modules/sound-engine.mjs';

function makeMemoryStorage() {
	const map = new Map();
	return {
		getItem: (k) => (map.has(k) ? map.get(k) : null),
		setItem: (k, v) => map.set(k, String(v)),
	};
}

test('SoundEngine persists mute state and scales gain cleanly', () => {
	const storage = makeMemoryStorage();
	const engine = new SoundEngine(storage);

	assert.equal(engine.isMuted(), false);
	assert.equal(engine.getGainScale(), 1);

	engine.setDucked(true);
	assert.equal(engine.getGainScale(), 0.25);

	engine.toggleMute();
	assert.equal(engine.isMuted(), true);
	assert.equal(engine.getGainScale(), 0);

	// Reloading from same storage preserves mute state
	const reloaded = new SoundEngine(storage);
	assert.equal(reloaded.isMuted(), true);
});
