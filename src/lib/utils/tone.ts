const TONE = new Map([
	['Web Development', 'tone-web'],
	['Automation', 'tone-auto']
]);

export const toneFor = (category: string) => TONE.get(category) ?? 'tone-other';
