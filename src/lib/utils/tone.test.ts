import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toneFor } from './tone.ts';

test('toneFor maps known categories', () => {
	assert.equal(toneFor('Web Development'), 'tone-web');
	assert.equal(toneFor('Automation'), 'tone-auto');
});

test('toneFor falls back safely for unknown and prototype keys', () => {
	assert.equal(toneFor('Design'), 'tone-other');
	assert.equal(toneFor('constructor'), 'tone-other');
	assert.equal(toneFor('toString'), 'tone-other');
});
