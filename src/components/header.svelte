<script>
	import { email } from '$lib/email.svelte.js';
	import { projects } from '$lib/projects.js';
	import Device from './device.svelte';
	import Icon from './icon.svelte';

	/** @type {{ copy: import('$lib/content.js').Copy }} */
	let { copy } = $props();

	/** @param {string} id */
	const byId = (id) =>
		/** @type {import('$lib/projects.js').Project} */ (projects.find((p) => p.id === id));
	const hotel = byId('hotel-vittoria');
	const borgo = byId('borgo-antico');
	const sito = byId('sitochefunziona');
	const camerio = byId('camerio');
	const joaquina = byId('joaquina');
	const side = '(min-width: 761px) 44vw, 250px';
	const phone = '(min-width: 761px) 13vw, 120px';
</script>

<section class="hero" id="top">
	<div class="wrap hero-copy">
		<h1>
			<span>{copy.hero.lines[0]}</span>
			<span class="h1-b">{copy.hero.lines[1]}</span>
		</h1>
		<p class="lede">{copy.hero.lede}</p>
		<div class="hero-cta">
			<a class="btn btn-ink btn-lg" href={email.href}
				><Icon name="mail" /><span>{copy.nav.write}</span></a
			>
			<a class="btn btn-ghost btn-lg" href="#work">{copy.hero.seeWork}</a>
		</div>
	</div>
	<div class="cluster-wrap" aria-hidden="true">
		<div class="aurora"></div>
		<div class="cluster" id="cluster">
			<div class="cluster-inner">
				<div class="c-item c-left">
					<Device project={borgo} kind="desktop" sizes={side} eager />
				</div>
				<div class="c-item c-right">
					<Device project={sito} kind="desktop" sizes={side} eager />
				</div>
				<div class="c-item c-center">
					<Device
						project={hotel}
						kind="desktop"
						sizes="(min-width: 1320px) 792px, (min-width: 761px) 60vw, 336px"
						eager
					/>
				</div>
				<div class="c-item c-phone-l">
					<Device project={camerio} kind="mobile" sizes={phone} eager />
				</div>
				<div class="c-item c-phone-r">
					<Device project={joaquina} kind="mobile" sizes={phone} eager />
				</div>
			</div>
		</div>
	</div>
</section>
