<script>
	import { content, instagram, linkedin, siteUrl } from '$lib/content.js';

	/** @type {{ copy: import('$lib/content.js').Copy; lang: import('$lib/content.js').Lang; paths?: { it: string; en: string }; title?: string; description?: string; graph?: object[] }} */
	let {
		copy,
		lang,
		paths = { it: content.it.path, en: content.en.path },
		title = copy.title,
		description = copy.description,
		graph = []
	} = $props();

	const url = $derived(siteUrl + paths[lang]);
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
				},
				...graph
			]
		})
	);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<link rel="alternate" hreflang="it" href={siteUrl + paths.it} />
	<link rel="alternate" hreflang="en" href={siteUrl + paths.en} />
	<link rel="alternate" hreflang="x-default" href={siteUrl + paths.it} />

	<meta property="og:site_name" content="Leonardo Tononi" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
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
