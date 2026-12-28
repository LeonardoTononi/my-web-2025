import { siteUrl } from '$lib/content.js';

export const prerender = true;

const alternates = `
		<xhtml:link rel="alternate" hreflang="it" href="${siteUrl}/"/>
		<xhtml:link rel="alternate" hreflang="en" href="${siteUrl}/en/"/>
		<xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/"/>`;

export function GET() {
	const urls = ['/', '/en/'].map(
		(path) => `
	<url>
		<loc>${siteUrl}${path}</loc>${alternates}
	</url>`
	);

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}
</urlset>
`,
		{ headers: { 'Content-Type': 'application/xml' } }
	);
}
