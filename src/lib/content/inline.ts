import { safeUrl } from '../utils/url.ts';

export type InlineToken =
	| { type: 'text'; value: string }
	| { type: 'strong'; value: string }
	| { type: 'code'; value: string }
	| { type: 'link'; label: string; href: string; external: boolean };

const MAX_SOURCE_LENGTH = 20_000;

export function parseInline(source: string): InlineToken[] {
	if (typeof source !== 'string') {
		return [{ type: 'text', value: String(source ?? '') }];
	}
	if (source.length > MAX_SOURCE_LENGTH) {
		return [{ type: 'text', value: source }];
	}

	const tokens: InlineToken[] = [];
	let text = '';
	let index = 0;

	function flushText() {
		if (text) {
			tokens.push({ type: 'text', value: text });
			text = '';
		}
	}

	while (index < source.length) {
		const char = source[index];

		if (char === '`') {
			const end = source.indexOf('`', index + 1);
			if (end > index + 1) {
				flushText();
				tokens.push({ type: 'code', value: source.slice(index + 1, end) });
				index = end + 1;
				continue;
			}
			text += '`';
			index += 1;
			continue;
		}

		if (char === '*' && source.startsWith('**', index)) {
			const end = source.indexOf('**', index + 2);
			if (end > index + 2) {
				flushText();
				tokens.push({ type: 'strong', value: source.slice(index + 2, end) });
				index = end + 2;
				continue;
			}
			text += '**';
			index += 2;
			continue;
		}

		if (char === '[') {
			const closeBracket = source.indexOf(']', index + 1);
			if (closeBracket > index && source[closeBracket + 1] === '(') {
				const closeParen = source.indexOf(')', closeBracket + 2);
				if (closeParen > closeBracket + 1) {
					const label = source.slice(index + 1, closeBracket);
					const rawUrl = source.slice(closeBracket + 2, closeParen);
					const href = label ? safeUrl(rawUrl) : null;
					if (href) {
						flushText();
						tokens.push({
							type: 'link',
							label,
							href,
							external: /^https?:/.test(href)
						});
						index = closeParen + 1;
						continue;
					}
					text += source.slice(index, closeParen + 1);
					index = closeParen + 1;
					continue;
				}
			}
			text += '[';
			index += 1;
			continue;
		}

		text += char;
		index += 1;
	}

	flushText();
	return tokens;
}
