const ALLOWED_PROTOCOLS = new Set(['http:', 'https:']);
// eslint-disable-next-line no-control-regex -- block control characters per guardrail D2
const CONTROL_CHARS = /[\u0000-\u001F\u007F]/;

export function safeUrl(input: unknown, opts: { allowRelative?: boolean } = {}): string | null {
	const { allowRelative = true } = opts;
	if (typeof input !== 'string') return null;
	const value = input.trim();
	if (!value || value.length > 2048 || CONTROL_CHARS.test(value)) return null;
	if (
		allowRelative &&
		value.startsWith('/') &&
		!value.startsWith('//') &&
		!value.startsWith('/\\')
	) {
		return value;
	}
	try {
		const url = new URL(value);
		return ALLOWED_PROTOCOLS.has(url.protocol) ? url.href : null;
	} catch {
		return null;
	}
}
