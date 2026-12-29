<script>
	import { onMount } from 'svelte';
	import { content } from '$lib/content.js';
	import { revealEmail } from '$lib/email.svelte.js';
	import { startMotion } from '$lib/motion.js';
	import Seo from './seo.svelte';
	import Navbar from './navbar.svelte';
	import Header from './header.svelte';
	import MyProjects from './my-projects.svelte';
	import Ai from './ai.svelte';
	import About from './about.svelte';
	import PricingTeaser from './pricing-teaser.svelte';
	import AgenciesTeaser from './agencies-teaser.svelte';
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

<Seo {copy} {lang} />
<a class="skip" href="#main">{copy.skip}</a>
<Navbar {copy} {lang} />
<main id="main">
	<Header {copy} />
	<MyProjects {copy} {lang} />
	<PricingTeaser {lang} />
	<Ai {copy} />
	<About {copy} />
	<AgenciesTeaser {lang} />
	<Contact {copy} />
</main>
<Footer {copy} />
