import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseInline } from './inline.ts';

test('HTML-like input stays a single literal text token', () => {
	const source = `<img src=x onerror=${'alert' + '(1)'}>`;
	assert.deepEqual(parseInline(source), [{ type: 'text', value: source }]);
});

test('formats strong, code, and links', () => {
	assert.deepEqual(parseInline('**<b>x</b>**'), [{ type: 'strong', value: '<b>x</b>' }]);
	assert.deepEqual(parseInline('Svelte 3 used `$:` labels'), [
		{ type: 'text', value: 'Svelte 3 used ' },
		{ type: 'code', value: '$:' },
		{ type: 'text', value: ' labels' }
	]);
	assert.deepEqual(parseInline('**Runes**.'), [
		{ type: 'strong', value: 'Runes' },
		{ type: 'text', value: '.' }
	]);
});

test('unclosed or empty markers stay literal', () => {
	for (const source of ['**unclosed', '`unclosed', '****']) {
		assert.deepEqual(parseInline(source), [{ type: 'text', value: source }]);
	}
});

test('dangerous link targets stay literal text', () => {
	const alertPayload = 'alert' + '(1)';
	const sources = [
		`[x](javascript:${alertPayload})`,
		`[x](JaVaScRiPt:${alertPayload})`,
		`[x]( javascript:${alertPayload})`,
		`[x](java\tscript:${alertPayload})`,
		'[x](data:text/html,<script>)',
		'[x](//evil.example)',
		'[x](vbscript:x)'
	];

	for (const source of sources) {
		const tokens = parseInline(source);
		assert.equal(
			tokens.some((token) => token.type === 'link'),
			false,
			`expected no link token for ${source}`
		);
		assert.deepEqual(tokens, [{ type: 'text', value: source }]);
	}
});

test('safe external and internal links become link tokens', () => {
	assert.deepEqual(parseInline('[docs](https://svelte.dev)'), [
		{ type: 'link', label: 'docs', href: 'https://svelte.dev/', external: true }
	]);
	assert.deepEqual(parseInline('[home](/blog)'), [
		{ type: 'link', label: 'home', href: '/blog', external: false }
	]);
});

test('inline content is not nested', () => {
	assert.deepEqual(parseInline('**a `b` c**'), [{ type: 'strong', value: 'a `b` c' }]);
});

test('long input returns one text token quickly', () => {
	const source = '*'.repeat(25_000);
	const started = performance.now();
	const tokens = parseInline(source);
	const elapsed = performance.now() - started;
	assert.deepEqual(tokens, [{ type: 'text', value: source }]);
	assert.ok(elapsed < 100, `expected under 100ms, took ${elapsed}ms`);
});
