import { test } from 'node:test';
import assert from 'node:assert/strict';
import { NEKOTAKUMI_URL, withoutBlog, withoutFuture } from './nav.ts';

type NavItem = { id: string; label: string; path: string };

const item = (id: string, label: string, path: string): NavItem => ({ id, label, path });

test('withoutBlog removes blog by id, label, and path', () => {
	const items = [
		item('about', 'About', '/#about'),
		item('blog', 'Writing', '/'),
		item('notes', ' BLOG ', '/notes'),
		item('archive', 'Archive', '/blog'),
		item('post', 'Post', '/Blog/3'),
		item('blogger', 'Blogger', '/blogger')
	];
	assert.deepEqual(
		withoutBlog(items).map((entry) => entry.id),
		['about', 'blogger']
	);
});

test('withoutBlog tolerates non-string id and label', () => {
	const items = [
		{ id: 42, label: null, path: '/about' },
		item('projects', 'Projects', '/#projects')
	] as unknown as NavItem[];
	assert.deepEqual(
		withoutBlog(items).map((entry) => entry.id),
		[42, 'projects']
	);
});

test('withoutBlog removes duplicate Nekotakumi and keeps the constant URL', () => {
	const items = [
		item('nekotakumi', 'Lab', '/'),
		item('labs', 'Nekotakumi Labs', '/labs'),
		item('about', 'About', '/#about')
	];
	assert.deepEqual(
		withoutBlog(items).map((entry) => entry.id),
		['about']
	);
	assert.equal(NEKOTAKUMI_URL, 'https://nekotakumi.my.id');
});

test('withoutFuture removes the in-page future item only', () => {
	const items = [
		item('about', 'About', '/#about'),
		item('future', 'Future', '/#future'),
		item('future-labs', 'Future labs', '/future'),
		item('contact', 'Contact', '/#contact')
	];
	assert.deepEqual(
		withoutFuture(items).map((entry) => entry.id),
		['about', 'future-labs', 'contact']
	);
	assert.deepEqual(withoutFuture([{ path: null }] as unknown as NavItem[]), [{ path: null }]);
});
