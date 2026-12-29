<script>
	import '../app.css';
	import { onMount } from 'svelte';
	import { dev } from '$app/environment';
	import { onNavigate } from '$app/navigation';
	import { watchSwipes, zoom } from '$lib/zoom.js';
	import displayFont from '@fontsource-variable/funnel-display/files/funnel-display-latin-wght-normal.woff2?url';
	import bodyFont from '@fontsource-variable/onest/files/onest-latin-wght-normal.woff2?url';
	import { inject } from '@vercel/analytics';

	let { children } = $props();

	onMount(watchSwipes);
	onNavigate(zoom);

	inject({ mode: dev ? 'development' : 'production' });
</script>

<svelte:head>
	{#each [displayFont, bodyFont] as href}
		<link rel="preload" {href} as="font" type="font/woff2" crossorigin="anonymous" />
	{/each}
</svelte:head>

{@render children()}
