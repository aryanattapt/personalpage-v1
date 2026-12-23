import type { ContentBlock } from '$lib/data';
import { slugify } from '$lib/utils/format';

export type HeadingEntry = { id: string; text: string; blockIndex: number };

export function collectHeadings(blocks: ContentBlock[]): HeadingEntry[] {
	const counts = new Map<string, number>();
	const entries: HeadingEntry[] = [];
	blocks.forEach((block, blockIndex) => {
		if (block.type !== 'heading') return;
		const base = slugify(block.value);
		const seen = counts.get(base) ?? 0;
		counts.set(base, seen + 1);
		entries.push({
			id: seen === 0 ? base : `${base}-${seen + 1}`,
			text: block.value,
			blockIndex
		});
	});
	return entries;
}
