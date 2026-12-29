<script>
	import { domain } from '$lib/projects.js';
	import Icon from './icon.svelte';

	/** @type {{ project: import('$lib/projects.js').Project; kind: 'desktop' | 'section' | 'mobile'; sizes: string; alt?: string; eager?: boolean }} */
	let { project, kind, sizes, alt = '', eager = false } = $props();

	const base = $derived(`/projects/${project.id}-${kind}`);
	const widths = $derived(kind === 'mobile' ? [320, 640] : [640, 1280, 1920]);
</script>

{#snippet shot()}
	<img
		src="{base}-{widths[1]}.webp"
		srcset={widths.map((w) => `${base}-${w}.webp ${w}w`).join(', ')}
		{sizes}
		{alt}
		width={kind === 'mobile' ? 640 : 1920}
		height={kind === 'mobile' ? 1385 : 1200}
		loading={eager ? 'eager' : 'lazy'}
		decoding="async"
	/>
{/snippet}

{#if kind !== 'mobile'}
	<div class="browser">
		<div class="browser-bar">
			<span class="dots"><i></i><i></i><i></i></span>
			<span class="url"><Icon name="lock" />{domain(project.url)}</span>
		</div>
		{@render shot()}
	</div>
{:else}
	<div class="phone">
		<div class="phone-body">
			{@render shot()}
		</div>
	</div>
{/if}
