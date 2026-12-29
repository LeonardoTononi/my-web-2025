<script>
	import { paths, pricing } from '$lib/pricing.js';
	import Lake from './lake.svelte';

	/** @type {{ lang: import('$lib/content.js').Lang }} */
	let { lang } = $props();
	const t = $derived(pricing[lang].teaser);
</script>

<section class="prices-band has-lake" id="prices">
	<Lake kind="sides" />
	<div class="wrap study-block study-text" data-r>
		<h2>{t.title}</h2>
		<div>
			<p>{t.text}</p>
			<a class="btn btn-ink" href={paths[lang]}>{t.more}</a>
		</div>
	</div>
</section>
