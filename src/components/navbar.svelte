<script>
	import { paths as prices } from '$lib/pricing.js';
	import { email } from '$lib/email.svelte.js';

	/**
	 * `home` is the page that holds the sections, empty on the home page itself.
	 * @type {{ copy: import('$lib/content.js').Copy; lang: import('$lib/content.js').Lang; home?: string; paths?: { it: string; en: string } }}
	 */
	let { copy, lang, home = '', paths = { it: '/', en: '/en/' } } = $props();
</script>

<header class="nav" id="nav">
	<div class="nav-pill">
		<a class="brand" href={home || '#top'} aria-label="Leonardo Tononi, {copy.nav.home}">
			<img class="avatar" src="/leonardo-garda-avatar.webp" alt="" width="34" height="34" />
			<span class="brand-name">Leonardo Tononi</span>
		</a>
		<nav class="nav-links" aria-label={copy.nav.label}>
			<span class="nav-ind" aria-hidden="true"></span>
			<a href="{home}#work" data-s="work">{copy.nav.work}</a>
			<a
				href={prices[lang]}
				data-s="prices"
				aria-current={paths[lang] === prices[lang] ? 'page' : undefined}>{copy.nav.prices}</a
			>
			<a href="{home}#ai" data-s="ai">AI</a>
			<a href="{home}#story" data-s="story">{copy.nav.story}</a>
			<a href="#contact" data-s="contact">{copy.nav.contact}</a>
		</nav>
		<!-- Full reload so <html lang> always matches the page. -->
		<div class="lang" role="group" aria-label={copy.nav.language} data-sveltekit-reload>
			<a
				href={paths.it}
				lang="it"
				hreflang="it"
				aria-label="Italiano"
				aria-current={lang === 'it' ? 'true' : undefined}>IT</a
			>
			<a
				href={paths.en}
				lang="en"
				hreflang="en"
				aria-label="English"
				aria-current={lang === 'en' ? 'true' : undefined}>EN</a
			>
		</div>
		<a class="btn btn-ink btn-sm nav-cta" href={email.href}>{copy.nav.write}</a>
	</div>
</header>
