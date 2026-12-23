import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
	formatDate,
	formatLongDate,
	formatMonth,
	groupExperience,
	initialsFor,
	mailtoUrl,
	slugify,
	splitHyphenated,
	telUrl,
	whatsappUrl
} from './format.ts';

test('formats dates in UTC without shifting the day', () => {
	assert.equal(formatMonth('2024-05'), 'May 2024');
	assert.equal(formatMonth('not-a-month'), 'not-a-month');
	assert.equal(formatDate('2025-03-15'), 'Mar 15, 2025');
	assert.equal(formatDate('2025-02-31'), '2025-02-31');
	assert.equal(formatLongDate('2025-03-15'), 'March 15, 2025');
});

test('builds slugs and contact URLs safely', () => {
	assert.equal(slugify('Why Runes?'), 'why-runes');
	assert.equal(slugify('***'), 'section');
	assert.equal(mailtoUrl('hello@example.com'), 'mailto:hello@example.com');
	assert.equal(mailtoUrl('not an email'), null);
	assert.equal(telUrl('+62 813-8080-1234'), 'tel:+6281380801234');
	assert.equal(whatsappUrl('+62 813-8080-1234'), 'https://wa.me/6281380801234');
	assert.equal(whatsappUrl('123'), null);
});

test('splits hyphenated title tokens without losing whitespace', () => {
	const tokens = splitHyphenated('ShopHub E-commerce (Prototype)');
	assert.equal(tokens.map((token) => token.text).join(''), 'ShopHub E-commerce (Prototype)');
	assert.equal(tokens.find((token) => token.text === 'E-commerce')?.nowrap, true);
	assert.equal(tokens.find((token) => token.text === 'ShopHub')?.nowrap, false);
});

test('initialsFor derives compact titles', () => {
	assert.equal(initialsFor('AI Chat Bot'), 'AI');
	assert.equal(initialsFor('CV Builder'), 'CV');
	assert.equal(initialsFor('Bina Tunas Bangsa School'), 'BTB');
	assert.equal(initialsFor('ShopHub E-commerce (Prototype)'), 'SE');
	assert.equal(initialsFor('Personal Expense Tracker Bot'), 'PET');
	assert.equal(initialsFor(''), '?');
});

test('groups consecutive experience entries by company', () => {
	const items = [
		{ company: 'A', role: 'One' },
		{ company: 'A', role: 'Two' },
		{ company: 'B', role: 'Three' }
	];
	const groups = groupExperience(items);
	assert.deepEqual(
		groups.map((group) => [group.company, group.roles.map((role) => role.role)]),
		[
			['A', ['One', 'Two']],
			['B', ['Three']]
		]
	);
});
