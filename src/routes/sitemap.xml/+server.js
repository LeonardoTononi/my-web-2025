import { paths as agencies } from '$lib/agencies.js';
import { content, siteUrl } from '$lib/content.js';
import { paths as hotelVittoria } from '$lib/hotel-vittoria.js';
import { paths as joaquina } from '$lib/joaquina.js';
import { paths as pricing } from '$lib/pricing.js';

export const prerender = true;

const pages = [
	{ it: content.it.path, en: content.en.path },
	hotelVittoria,
	joaquina,
	pricing,
	agencies
];

export function GET() {
	const urls = pages.flatMap((page) =>
		[page.it, page.en].map(
			(path) => `
	<url>
		<loc>${siteUrl}${path}</loc>
		<xhtml:link rel="alternate" hreflang="it" href="${siteUrl}${page.it}"/>
		<xhtml:link rel="alternate" hreflang="en" href="${siteUrl}${page.en}"/>
		<xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}${page.it}"/>
	</url>`
		)
	);

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}
</urlset>
`,
		{ headers: { 'Content-Type': 'application/xml' } }
	);
}
