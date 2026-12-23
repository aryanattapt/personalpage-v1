export interface YearRange {
	start: number;
	end: number;
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

function parsePoint(value: string): number | null {
	const match = /^([a-z]{3})[a-z]*\.?\s+(\d{4})$/i.exec(value.trim());
	if (!match) return null;
	const month = MONTHS.indexOf(match[1].toLowerCase());
	return month < 0 ? null : Number(match[2]) + month / 12;
}

/** `axisEnd` is where "Present" stops, for example the current UTC year + 1. */
export function parseDuration(value: unknown, axisEnd: number): YearRange | null {
	if (typeof value !== 'string') return null;
	const parts = value.split(/\s*[-–—]\s*/);
	if (parts.length !== 2) return null;
	const start = parsePoint(parts[0]);
	if (start === null) return null;
	if (/^(present|now|current)$/i.test(parts[1].trim())) {
		return start < axisEnd ? { start, end: axisEnd } : null;
	}
	const last = parsePoint(parts[1]);
	if (last === null || last < start) return null;
	return { start, end: last + 1 / 12 };
}
