<script>
	import { content, instagram, linkedin, siteUrl } from '$lib/content.js';

	/** @type {{ copy: import('$lib/content.js').Copy; lang: import('$lib/content.js').Lang }} */
	let { copy, lang } = $props();

	const url = $derived(siteUrl + copy.path);
	const image = $derived(`${siteUrl}/og-${lang}.png`);
	const jsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@graph': [
				{
					'@type': 'Person',
					'@id': `${siteUrl}/#person`,
					name: 'Leonardo Tononi',
					url: siteUrl,
					jobTitle: 'Web developer',
					sameAs: [linkedin, instagram]
				},
				{
					'@type': 'WebSite',
					'@id': `${siteUrl}/#website`,
					url: siteUrl,
					name: 'Leonardo Tononi',
					description: copy.description,
					inLanguage: lang,
					publisher: { '@id': `${siteUrl}/#person` }
				}
			]
		})
	);
</script>

<svelte:head>
	<title>{copy.title}</title>
	<meta name="description" content={copy.description} />
	<link rel="canonical" href={url} />
	<link rel="alternate" hreflang="it" href={siteUrl + content.it.path} />
	<link rel="alternate" hreflang="en" href={siteUrl + content.en.path} />
	<link rel="alternate" hreflang="x-default" href={siteUrl + content.it.path} />

	<meta property="og:site_name" content="Leonardo Tononi" />
	<meta property="og:title" content={copy.title} />
	<meta property="og:description" content={copy.description} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={copy.hero.lines.join(' ')} />
	<meta property="og:locale" content={copy.locale} />
	<meta name="twitter:card" content="summary_large_image" />

	{@html `<script type="application/ld+json">${jsonLd}<\/script>`}
</svelte:head>
