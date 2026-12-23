export const NEKOTAKUMI_URL = 'https://nekotakumi.my.id';

const text = (value: unknown) => (typeof value === 'string' ? value.trim().toLowerCase() : '');

export function withoutBlog<T extends { id: string; label: string; path: string }>(
	items: T[]
): T[] {
	return items.filter((item) => {
		const id = text(item.id);
		const label = text(item.label);
		if (id === 'blog' || label === 'blog') return false;
		if (/^\/blog(?:[/?#]|$)/i.test(item.path)) return false;
		return !id.startsWith('nekotakumi') && !label.startsWith('nekotakumi');
	});
}

export function withoutFuture<T extends { path: string }>(items: T[]): T[] {
	return items.filter((item) => {
		const path = typeof item.path === 'string' ? item.path.trim() : '';
		return !/^\/#future(?:[/?#]|$)/i.test(path);
	});
}
