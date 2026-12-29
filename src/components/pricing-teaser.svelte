<script>
	import { paths, pricing } from '$lib/pricing.js';

	/** @type {{ lang: import('$lib/content.js').Lang }} */
	let { lang } = $props();
	const t = $derived(pricing[lang].teaser);
</script>

<section class="wrap study-block study-text" id="prices" data-r>
	<h2>{t.title}</h2>
	<div>
		<p>{t.text}</p>
		<a class="btn btn-ink" href={paths[lang]}>{t.more}</a>
	</div>
</section>
