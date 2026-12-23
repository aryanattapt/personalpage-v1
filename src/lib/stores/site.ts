import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import { isHttpError } from '@sveltejs/kit';
import { loadSiteContent } from '$lib/cms';
import { fallbackSiteContent, resolveSiteContent, type ResolvedSiteContent } from '$lib/data';

export type SiteLoadStatus = 'idle' | 'loading' | 'ready' | 'error';

export const siteContent = writable<ResolvedSiteContent>(resolveSiteContent(fallbackSiteContent));
export const siteLoadStatus = writable<SiteLoadStatus>('idle');
export const siteLoadError = writable<string | null>(null);

let inflight: Promise<void> | null = null;

export function refreshSiteContent(fetchFn: typeof fetch = fetch): Promise<void> {
	if (!browser) return Promise.resolve();
	if (inflight) return inflight;

	siteLoadStatus.set('loading');
	inflight = (async () => {
		try {
			siteContent.set(resolveSiteContent(await loadSiteContent(fetchFn)));
			siteLoadError.set(null);
			siteLoadStatus.set('ready');
		} catch (caught) {
			siteLoadError.set(isHttpError(caught) ? caught.body.message : 'Unable to load content');
			siteLoadStatus.set('error');
			if (import.meta.env.DEV) console.warn('[site] refresh failed', caught);
		} finally {
			inflight = null;
		}
	})();

	return inflight;
}
