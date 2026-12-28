<script>
	import { onMount } from 'svelte';
	import displayFont from '@fontsource-variable/funnel-display/files/funnel-display-latin-wght-normal.woff2?url';
	import bodyFont from '@fontsource-variable/onest/files/onest-latin-wght-normal.woff2?url';
	import { content } from '$lib/content.js';
	import { revealEmail } from '$lib/email.svelte.js';
	import { startMotion } from '$lib/motion.js';
	import Seo from './seo.svelte';
	import Navbar from './navbar.svelte';
	import Header from './header.svelte';
	import MyProjects from './my-projects.svelte';
	import Ai from './ai.svelte';
	import About from './about.svelte';
	import Contact from './cta.svelte';
	import Footer from './footer.svelte';

	/** @type {{ lang: import('$lib/content.js').Lang }} */
	let { lang } = $props();
	const copy = $derived(content[lang]);

	onMount(() => {
		revealEmail();
		return startMotion();
	});
</script>

<svelte:head>
	{#each [displayFont, bodyFont] as href}
		<link rel="preload" {href} as="font" type="font/woff2" crossorigin="anonymous" />
	{/each}
</svelte:head>

<Seo {copy} {lang} />
<a class="skip" href="#main">{copy.skip}</a>
<Navbar {copy} {lang} />
<main id="main">
	<Header {copy} />
	<MyProjects {copy} {lang} />
	<Ai {copy} />
	<About {copy} />
	<Contact {copy} />
</main>
<Footer {copy} />
