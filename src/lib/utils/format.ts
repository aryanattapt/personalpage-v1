const monthFormatter = new Intl.DateTimeFormat('en-US', {
	month: 'short',
	year: 'numeric',
	timeZone: 'UTC'
});

const dayFormatter = new Intl.DateTimeFormat('en-US', {
	month: 'short',
	day: 'numeric',
	year: 'numeric',
	timeZone: 'UTC'
});

const longDayFormatter = new Intl.DateTimeFormat('en-US', {
	month: 'long',
	day: 'numeric',
	year: 'numeric',
	timeZone: 'UTC'
});

function parseMonth(value: string): Date | null {
	const match = /^(\d{4})-(\d{2})$/.exec(value);
	if (!match) return null;
	const year = Number(match[1]);
	const month = Number(match[2]);
	if (month < 1 || month > 12) return null;
	return new Date(Date.UTC(year, month - 1, 1));
}

function parseDate(value: string): Date | null {
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
	if (!match) return null;
	const year = Number(match[1]);
	const month = Number(match[2]);
	const day = Number(match[3]);
	const date = new Date(Date.UTC(year, month - 1, day));
	if (
		date.getUTCFullYear() !== year ||
		date.getUTCMonth() !== month - 1 ||
		date.getUTCDate() !== day
	) {
		return null;
	}
	return date;
}

export function formatMonth(value: string): string {
	const date = parseMonth(value);
	return date ? monthFormatter.format(date) : value;
}

export function formatDate(value: string): string {
	const date = parseDate(value);
	return date ? dayFormatter.format(date) : value;
}

export function formatLongDate(value: string): string {
	const date = parseDate(value);
	return date ? longDayFormatter.format(date) : value;
}

export type HyphenToken = { text: string; nowrap: boolean };

export function splitHyphenated(value: string): HyphenToken[] {
	const tokens: HyphenToken[] = [];
	for (const part of value.split(/(\s+)/)) {
		if (!part) continue;
		tokens.push({ text: part, nowrap: /\S-\S/.test(part) });
	}
	return tokens;
}

export function initialsFor(title: string): string {
	const words = title
		.replace(/\([^)]*\)/g, ' ')
		.split(/\s+/)
		.filter((word) => /[\p{L}\p{N}]/u.test(word));
	if (words.length === 0) return '?';
	if (/^[\p{Lu}\p{N}]{2,3}$/u.test(words[0])) return words[0];
	return words
		.slice(0, 3)
		.map((word) => word.match(/[\p{L}\p{N}]/u)?.[0] ?? '')
		.join('')
		.toUpperCase();
}

export function slugify(value: string): string {
	const slug = value
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
	return slug || 'section';
}

export function whatsappUrl(phone: string): string | null {
	const digits = phone.replace(/\D/g, '');
	if (digits.length < 8) return null;
	return `https://wa.me/${digits}`;
}

export function mailtoUrl(email: string): string | null {
	const trimmed = email.trim();
	if (!/^[^\s@<>"]+@[^\s@<>"]+$/.test(trimmed)) return null;
	return `mailto:${trimmed}`;
}

export function telUrl(phone: string): string | null {
	const cleaned = phone.replace(/[^\d+]/g, '');
	const digits = cleaned.replace(/\D/g, '');
	if (digits.length < 6) return null;
	return `tel:${cleaned}`;
}

export function groupExperience<T extends { company: string }>(
	items: T[]
): Array<{ company: string; roles: T[] }> {
	const groups: Array<{ company: string; roles: T[] }> = [];
	for (const item of items) {
		const last = groups[groups.length - 1];
		if (last && last.company === item.company) {
			last.roles.push(item);
		} else {
			groups.push({ company: item.company, roles: [item] });
		}
	}
	return groups;
}
