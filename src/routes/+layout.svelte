<script>
	import '../app.css';
	import { dev } from '$app/environment';
	import displayFont from '@fontsource-variable/funnel-display/files/funnel-display-latin-wght-normal.woff2?url';
	import bodyFont from '@fontsource-variable/onest/files/onest-latin-wght-normal.woff2?url';
	import { inject } from '@vercel/analytics';

	let { children } = $props();

	inject({ mode: dev ? 'development' : 'production' });
</script>

<svelte:head>
	{#each [displayFont, bodyFont] as href}
		<link rel="preload" {href} as="font" type="font/woff2" crossorigin="anonymous" />
	{/each}
</svelte:head>

{@render children()}
