/**
 * Local-first persistence for Mathabunga kid profiles, session history,
 * and per-fact mastery stats. Uses IndexedDB when available with a
 * transparent localStorage / in-memory fallback.
 */

const DB_NAME = 'mathabunga-db';
const DB_VERSION = 1;
const STORE_PROFILES = 'profiles';
const STORE_SESSIONS = 'sessions';
const STORE_FACTS = 'facts';
const ACTIVE_PROFILE_KEY = 'mathabunga:active-profile:v1';
const FALLBACK_KEY = 'mathabunga:stats-fallback:v1';

export const DEFAULT_PROFILE = {
	id: 'default',
	name: 'Player 1',
	createdAt: 0,
};

/**
 * Compute session summary metrics from an array of recorded attempts.
 *
 * @param {Array<{ problem: object, userAnswer: string, correct: boolean, durationMs: number }>} attempts
 * @param {number} totalDurationMs
 * @return {{ correct: number, incorrect: number, total: number, accuracy: number, bestStreak: number, avgMs: number, totalMs: number, missed: Array<object> }}
 */
export function summarizeSession(attempts, totalDurationMs = 0) {
	let correct = 0;
	let incorrect = 0;
	let streak = 0;
	let bestStreak = 0;
	let sumMs = 0;
	const missed = [];

	for (const item of attempts) {
		const ms = Math.max(0, Number(item.durationMs) || 0);
		sumMs += ms;
		if (item.correct) {
			correct++;
			streak++;
			if (streak > bestStreak) {
				bestStreak = streak;
			}
		} else {
			incorrect++;
			streak = 0;
			missed.push(item);
		}
	}

	const total = correct + incorrect;
	const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
	const avgMs = total > 0 ? Math.round(sumMs / total) : 0;

	return {
		correct,
		incorrect,
		total,
		accuracy,
		bestStreak,
		avgMs,
		totalMs: Math.max(0, Math.round(totalDurationMs || sumMs)),
		missed,
	};
}

/**
 * Merge a single attempt into an existing per-fact stat record.
 *
 * @param {object|null} existing
 * @param {string} profileId
 * @param {{ problem: object, correct: boolean, durationMs: number }} attempt
 * @param {number} [now=Date.now()]
 * @return {object}
 */
export function mergeFactStat(existing, profileId, attempt, now = Date.now()) {
	const p = attempt.problem;
	const id = `${profileId}::${p.key}`;
	const prev = existing || {
		id,
		profileId,
		key: p.key,
		operation: p.operation,
		a: p.a,
		b: p.b,
		symbol: p.symbol,
		answer: p.answer,
		attempts: 0,
		correct: 0,
		incorrect: 0,
		totalMs: 0,
		avgMs: 0,
		lastSeen: now,
	};

	const attempts = prev.attempts + 1;
	const correct = prev.correct + (attempt.correct ? 1 : 0);
	const incorrect = prev.incorrect + (attempt.correct ? 0 : 1);
	const totalMs = prev.totalMs + Math.max(0, Math.round(attempt.durationMs || 0));

	return {
		...prev,
		attempts,
		correct,
		incorrect,
		totalMs,
		avgMs: Math.round(totalMs / attempts),
		lastSeen: now,
	};
}

/**
 * Return the trickiest facts for a profile (most missed, then slowest).
 *
 * @param {Array<object>} facts
 * @param {number} [limit=6]
 * @return {Array<object>}
 */
export function getTrickyFacts(facts, limit = 6) {
	return facts
		.filter((f) => f.incorrect > 0)
		.slice()
		.sort((a, b) => {
			const missRateA = a.incorrect / Math.max(1, a.attempts);
			const missRateB = b.incorrect / Math.max(1, b.attempts);
			if (missRateB !== missRateA) {
				return missRateB - missRateA;
			}
			if (b.incorrect !== a.incorrect) {
				return b.incorrect - a.incorrect;
			}
			return b.avgMs - a.avgMs;
		})
		.slice(0, limit);
}

/**
 * Evaluate whether a typed input string should auto-submit for a problem.
 * Auto-submits as soon as the entered length matches the expected answer string length.
 *
 * @param {string} input
 * @param {number} expectedAnswer
 * @param {boolean} [forceSubmit=false]
 * @return {{ ready: boolean, correct: boolean }}
 */
export function evaluateInput(input, expectedAnswer, forceSubmit = false) {
	const expectedStr = String(expectedAnswer);
	const trimmed = String(input ?? '').trim();

	if (!trimmed || trimmed === '-') {
		return { ready: false, correct: false };
	}

	if (!forceSubmit && trimmed.length < expectedStr.length) {
		return { ready: false, correct: false };
	}

	return {
		ready: true,
		correct: Number(trimmed) === expectedAnswer && trimmed === expectedStr,
	};
}

// --- Storage Backend (IndexedDB with localStorage fallback) ---

function hasIndexedDB() {
	return typeof indexedDB !== 'undefined';
}

function openDB() {
	return new Promise((resolve, reject) => {
		const req = indexedDB.open(DB_NAME, DB_VERSION);
		req.onupgradeneeded = () => {
			const db = req.result;
			if (!db.objectStoreNames.contains(STORE_PROFILES)) {
				db.createObjectStore(STORE_PROFILES, { keyPath: 'id' });
			}
			if (!db.objectStoreNames.contains(STORE_SESSIONS)) {
				const s = db.createObjectStore(STORE_SESSIONS, {
					keyPath: 'id',
				});
				s.createIndex('byProfile', 'profileId', { unique: false });
			}
			if (!db.objectStoreNames.contains(STORE_FACTS)) {
				const f = db.createObjectStore(STORE_FACTS, { keyPath: 'id' });
				f.createIndex('byProfile', 'profileId', { unique: false });
			}
		};
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error);
	});
}

function readFallback() {
	try {
		const raw = window.localStorage.getItem(FALLBACK_KEY);
		if (raw) {
			return JSON.parse(raw);
		}
	} catch {
		// ignore
	}
	return { profiles: [DEFAULT_PROFILE], sessions: [], facts: {} };
}

function writeFallback(data) {
	try {
		window.localStorage.setItem(FALLBACK_KEY, JSON.stringify(data));
	} catch {
		// ignore
	}
}

export class StatsStore {
	constructor() {
		this._dbPromise = null;
	}

	async _db() {
		if (!hasIndexedDB()) {
			return null;
		}
		if (!this._dbPromise) {
			this._dbPromise = openDB().catch(() => null);
		}
		return this._dbPromise;
	}

	getActiveProfileId() {
		try {
			return (
				window.localStorage.getItem(ACTIVE_PROFILE_KEY) ||
				DEFAULT_PROFILE.id
			);
		} catch {
			return DEFAULT_PROFILE.id;
		}
	}

	setActiveProfileId(profileId) {
		try {
			window.localStorage.setItem(ACTIVE_PROFILE_KEY, profileId);
		} catch {
			// ignore
		}
	}

	async getProfiles() {
		const db = await this._db();
		if (!db) {
			const data = readFallback();
			return data.profiles.length > 0 ? data.profiles : [DEFAULT_PROFILE];
		}

		return new Promise((resolve) => {
			const tx = db.transaction(STORE_PROFILES, 'readwrite');
			const store = tx.objectStore(STORE_PROFILES);
			const req = store.getAll();
			req.onsuccess = () => {
				const list = req.result || [];
				if (list.length === 0) {
					store.put(DEFAULT_PROFILE);
					resolve([DEFAULT_PROFILE]);
				} else {
					list.sort((a, b) => a.createdAt - b.createdAt);
					resolve(list);
				}
			};
			req.onerror = () => resolve([DEFAULT_PROFILE]);
		});
	}

	async createProfile(name) {
		const clean = String(name || '').trim().slice(0, 24);
		if (!clean) {
			return null;
		}
		const profile = {
			id: `p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
			name: clean,
			createdAt: Date.now(),
		};

		const db = await this._db();
		if (!db) {
			const data = readFallback();
			data.profiles.push(profile);
			writeFallback(data);
			return profile;
		}

		return new Promise((resolve, reject) => {
			const tx = db.transaction(STORE_PROFILES, 'readwrite');
			tx.objectStore(STORE_PROFILES).put(profile);
			tx.oncomplete = () => resolve(profile);
			tx.onerror = () => reject(tx.error);
		});
	}

	async recordSession(profileId, sessionMeta, attempts) {
		const now = Date.now();
		const summary = summarizeSession(attempts, sessionMeta.totalMs);
		const record = {
			id: `s_${now.toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
			profileId,
			createdAt: now,
			mode: sessionMeta.mode,
			operations: sessionMeta.operations,
			min: sessionMeta.min,
			max: sessionMeta.max,
			correct: summary.correct,
			incorrect: summary.incorrect,
			total: summary.total,
			accuracy: summary.accuracy,
			bestStreak: summary.bestStreak,
			avgMs: summary.avgMs,
			totalMs: summary.totalMs,
		};

		const db = await this._db();
		if (!db) {
			const data = readFallback();
			data.sessions.push(record);
			for (const attempt of attempts) {
				const factId = `${profileId}::${attempt.problem.key}`;
				data.facts[factId] = mergeFactStat(
					data.facts[factId],
					profileId,
					attempt,
					now
				);
			}
			writeFallback(data);
			return record;
		}

		return new Promise((resolve, reject) => {
			const tx = db.transaction(
				[STORE_SESSIONS, STORE_FACTS],
				'readwrite'
			);
			tx.objectStore(STORE_SESSIONS).put(record);
			const factStore = tx.objectStore(STORE_FACTS);

			// Group attempts by fact key in-memory so multiple attempts on the same fact accumulate cleanly
			const pending = new Map();
			const keys = [
				...new Set(attempts.map((a) => `${profileId}::${a.problem.key}`)),
			];

			let remaining = keys.length;
			if (remaining === 0) {
				tx.oncomplete = () => resolve(record);
				return;
			}

			for (const factId of keys) {
				const getReq = factStore.get(factId);
				getReq.onsuccess = () => {
					pending.set(factId, getReq.result || null);
					remaining--;
					if (remaining === 0) {
						for (const attempt of attempts) {
							const id = `${profileId}::${attempt.problem.key}`;
							const merged = mergeFactStat(
								pending.get(id),
								profileId,
								attempt,
								now
							);
							pending.set(id, merged);
						}
						for (const stat of pending.values()) {
							factStore.put(stat);
						}
					}
				};
			}

			tx.oncomplete = () => resolve(record);
			tx.onerror = () => reject(tx.error);
		});
	}

	async getProfileOverview(profileId, sessionLimit = 8) {
		const db = await this._db();
		if (!db) {
			const data = readFallback();
			const sessions = data.sessions
				.filter((s) => s.profileId === profileId)
				.sort((a, b) => b.createdAt - a.createdAt);
			const facts = Object.values(data.facts).filter(
				(f) => f.profileId === profileId
			);
			return {
				recentSessions: sessions.slice(0, sessionLimit),
				totalSessions: sessions.length,
				trickyFacts: getTrickyFacts(facts),
			};
		}

		return new Promise((resolve) => {
			const tx = db.transaction(
				[STORE_SESSIONS, STORE_FACTS],
				'readonly'
			);
			const sReq = tx
				.objectStore(STORE_SESSIONS)
				.index('byProfile')
				.getAll(profileId);
			const fReq = tx
				.objectStore(STORE_FACTS)
				.index('byProfile')
				.getAll(profileId);

			tx.oncomplete = () => {
				const sessions = (sReq.result || []).sort(
					(a, b) => b.createdAt - a.createdAt
				);
				const facts = fReq.result || [];
				resolve({
					recentSessions: sessions.slice(0, sessionLimit),
					totalSessions: sessions.length,
					trickyFacts: getTrickyFacts(facts),
				});
			};
			tx.onerror = () =>
				resolve({
					recentSessions: [],
					totalSessions: 0,
					trickyFacts: [],
				});
		});
	}
}
