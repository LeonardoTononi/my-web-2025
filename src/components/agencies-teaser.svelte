<script>
	import { agencies, paths, pdf } from '$lib/agencies.js';
	import Icon from './icon.svelte';

	/** @type {{ lang: import('$lib/content.js').Lang }} */
	let { lang } = $props();
	const t = $derived(agencies[lang]);
</script>

<section class="wrap study-block" id="agencies">
	<div class="revised agency-teaser" data-r>
		<h2>{t.teaser.title}</h2>
		<div>
			<p>{t.teaser.text}</p>
			<div class="agency-cta">
				<a class="btn btn-ink" href={paths[lang]}>{t.teaser.more}</a>
				<a class="btn btn-ghost" href={pdf} download><Icon name="download" />{t.download}</a>
			</div>
		</div>
	</div>
</section>
