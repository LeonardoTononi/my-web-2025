<script>
	import { email } from '$lib/email.svelte.js';

	/** @type {{ copy: import('$lib/content.js').Copy; lang: import('$lib/content.js').Lang }} */
	let { copy, lang } = $props();
</script>

<header class="nav" id="nav">
	<div class="nav-pill">
		<a class="brand" href="#top" aria-label="Leonardo Tononi, {copy.nav.home}">
			<img class="avatar" src="/leonardo-garda-avatar.webp" alt="" width="34" height="34" />
			<span class="brand-name">Leonardo Tononi</span>
		</a>
		<nav class="nav-links" aria-label={copy.nav.label}>
			<span class="nav-ind" aria-hidden="true"></span>
			<a href="#work" data-s="work">{copy.nav.work}</a>
			<a href="#ai" data-s="ai">AI</a>
			<a href="#story" data-s="story">{copy.nav.story}</a>
			<a href="#contact" data-s="contact">{copy.nav.contact}</a>
		</nav>
		<!-- Full reload so <html lang> always matches the page. -->
		<div class="lang" role="group" aria-label={copy.nav.language} data-sveltekit-reload>
			<a
				href="/"
				lang="it"
				hreflang="it"
				aria-label="Italiano"
				aria-current={lang === 'it' ? 'true' : undefined}>IT</a
			>
			<a
				href="/en/"
				lang="en"
				hreflang="en"
				aria-label="English"
				aria-current={lang === 'en' ? 'true' : undefined}>EN</a
			>
		</div>
		<a class="btn btn-ink btn-sm nav-cta" href={email.href}>{copy.nav.write}</a>
	</div>
</header>
