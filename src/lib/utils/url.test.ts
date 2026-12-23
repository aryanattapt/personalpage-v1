import { test } from 'node:test';
import assert from 'node:assert/strict';
import { safeUrl } from './url.ts';

test('safeUrl rejects dangerous and invalid inputs', () => {
	const alertPayload = 'alert' + '(1)';
	const invalid = [
		`javascript:${alertPayload}`,
		`JaVaScRiPt:${alertPayload}`,
		`data:text/html,<script>${alertPayload}</script>`,
		'vbscript:msgbox(1)',
		'//evil.example/path',
		'/\\evil.example/path',
		'https://example.com/\u0000',
		'https://example.com/\nfoo',
		'',
		'   ',
		null,
		undefined,
		42,
		{ url: 'https://example.com' }
	];

	for (const input of invalid) {
		assert.equal(safeUrl(input), null, `expected null for ${String(input)}`);
	}
});

test('safeUrl accepts http, https, and internal paths', () => {
	assert.equal(safeUrl('https://x.y/a'), 'https://x.y/a');
	assert.equal(safeUrl('http://x.y'), 'http://x.y/');
	assert.equal(safeUrl('/pasfoto.jpg'), '/pasfoto.jpg');
	assert.equal(safeUrl('/blog'), '/blog');
});

test('safeUrl can disallow relative paths', () => {
	assert.equal(safeUrl('/x', { allowRelative: false }), null);
	assert.equal(safeUrl('https://x.y/a', { allowRelative: false }), 'https://x.y/a');
});

test('safeUrl rejects overly long values and control characters', () => {
	assert.equal(safeUrl(`https://example.com/${'a'.repeat(2100)}`), null);
	assert.equal(safeUrl('https://example.com/\tfoo'), null);
});
