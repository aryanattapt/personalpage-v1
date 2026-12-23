import { env } from '$env/dynamic/public';
import { error } from '@sveltejs/kit';
import {
	coerceSiteContent,
	type RawSiteContent
} from '$lib/data';

type PublicEntry<T> = {
	id: string;
	locale: string;
	status: string;
	version: number;
	data: T;
	createdAt: string;
	updatedAt: string;
};

type CmsEnvelope<T> = {
	success?: boolean;
	message?: string;
	data?: T;
	meta?: unknown;
};

function buildPublicEntryUrl() {
	const baseUrl = env.PUBLIC_HEADLESS_CMS_PUBLIC_BASE_URL?.trim() || 'http://localhost:8080/public';

	const contentTypeSlug = env.PUBLIC_SITE_CONTENT_TYPE_SLUG?.trim() || 'site-page';
	const entrySlug = env.PUBLIC_SITE_CONTENT_ENTRY_SLUG?.trim() || 'home';
	const query = `t=${Date.now()}`;
	return `${baseUrl.replace(/\/$/, '')}/${contentTypeSlug}/${entrySlug}?${query}`;
}

export async function loadSiteContent(fetch: typeof globalThis.fetch): Promise<RawSiteContent> {
	const apiUrl = buildPublicEntryUrl();

	if (!apiUrl) {
		throw error(503, 'CMS configuration is missing');
	}

	try {
		const response = await fetch(apiUrl, {
			headers: {
				accept: 'application/json'
			},
			cache: 'no-store'
		});

		if (!response.ok) {
			throw error(response.status === 404 ? 404 : 503, 'Content not available');
		}

		const payload = (await response.json()) as CmsEnvelope<PublicEntry<Partial<RawSiteContent>>>;
		const data = payload.data as
			| PublicEntry<Partial<RawSiteContent>>
			| { entry?: PublicEntry<Partial<RawSiteContent>> }
			| undefined;
		const entry = data && 'entry' in data ? data.entry : data;
		const siteData = entry && 'data' in entry ? entry.data : undefined;

		if (siteData) {
			return coerceSiteContent(siteData);
		}

		throw error(404, 'Content not available');
	} catch (caught) {
		if (typeof caught === 'object' && caught && 'status' in caught) {
			throw caught;
		}
		throw error(503, 'Unable to reach the content API');
	}
}
