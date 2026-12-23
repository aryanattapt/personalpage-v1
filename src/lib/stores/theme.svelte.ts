export const THEME_KEY = 'arya-theme';
export const theme = $state({ dark: false });

export function syncThemeFromDom() {
	theme.dark = document.documentElement.dataset.theme === 'dark';
}

export function toggleTheme() {
	const dark = document.documentElement.dataset.theme !== 'dark';
	if (dark) document.documentElement.dataset.theme = 'dark';
	else delete document.documentElement.dataset.theme;
	document
		.querySelector('meta[name="theme-color"]')
		?.setAttribute('content', dark ? '#171714' : '#f5f0e6');
	theme.dark = dark;
	try {
		localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
	} catch {
		// Storage can be blocked; the theme still applies to this page.
	}
}
