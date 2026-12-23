import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseDuration } from './duration.ts';

const axisEnd = 2027;

test('parseDuration accepts hyphen, en dash, and Present', () => {
	assert.deepEqual(parseDuration('Jan 2023 - Present', axisEnd), { start: 2023, end: 2027 });
	assert.ok(parseDuration('Aug 2018 – Nov 2018', axisEnd));
	assert.ok(parseDuration('Sep 2019 — Jan 2023', axisEnd));
});

test('parseDuration keeps a start in December of the current year positive', () => {
	const range = parseDuration('Dec 2026 - Present', axisEnd);
	assert.deepEqual(range, { start: 2026 + 11 / 12, end: axisEnd });
});

test('parseDuration supports same-month and single-month ranges', () => {
	assert.deepEqual(parseDuration('Jan 2023 - Jan 2023', axisEnd), {
		start: 2023,
		end: 2023 + 1 / 12
	});
	const oneMonth = parseDuration('Feb 2020 - Mar 2020', axisEnd);
	assert.ok(oneMonth && oneMonth.end > oneMonth.start);
});

test('parseDuration rejects invalid values', () => {
	assert.equal(parseDuration('Foo 2020 - Dec 2021', axisEnd), null);
	assert.equal(parseDuration('Dec 2021 - Jan 2020', axisEnd), null);
	assert.equal(parseDuration('2020 - 2021', axisEnd), null);
	assert.equal(parseDuration('Jan 2020', axisEnd), null);
	assert.equal(parseDuration(null, axisEnd), null);
	assert.equal(parseDuration('Dec 2027 - Present', axisEnd), null);
});
