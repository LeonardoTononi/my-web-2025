<script>
	import { onMount } from 'svelte';
	import { agencies, paths, pdf } from '$lib/agencies.js';
	import { content } from '$lib/content.js';
	import { email, revealEmail } from '$lib/email.svelte.js';
	import { startReveal } from '$lib/motion.js';
	import { agencyCommission, euro, percent, plans } from '$lib/prices.js';
	import { pricing } from '$lib/pricing.js';
	import Seo from './seo.svelte';
	import Navbar from './navbar.svelte';
	import Contact from './cta.svelte';
	import Footer from './footer.svelte';
	import Icon from './icon.svelte';
	import Light from './light.svelte';
	import PlanCard from './plan-card.svelte';

	/** @type {{ lang: import('$lib/content.js').Lang }} */
	let { lang } = $props();
	const copy = $derived(content[lang]);
	const t = $derived(agencies[lang]);
	const names = $derived(pricing[lang].plans);

	onMount(() => {
		revealEmail();
		return startReveal();
	});
</script>

<Seo {copy} {lang} {paths} title={t.title} description={t.description} />
<a class="skip" href="#main">{copy.skip}</a>
<Navbar {copy} {lang} {paths} home={copy.path} />
<main id="main">
	<header class="has-light">
		<Light />
		<div class="wrap agency-top">
			<h1><span>{t.heading[0]}</span><span class="h1-b">{t.heading[1]}</span></h1>
			<p class="lede">{t.lede}</p>
			<div class="hero-cta">
				<a class="btn btn-ink btn-lg" href={email.href}><Icon name="mail" />{copy.nav.write}</a>
				<a class="btn btn-ghost btn-lg" href={pdf} download><Icon name="download" />{t.download}</a>
			</div>
		</div>
	</header>

	<section class="wrap study-block">
		<div class="study-text" data-r><h2>{t.ways.title}</h2></div>
		<div class="ways">
			<div class="way" data-r>
				<h3>{t.ways.refer.title}</h3>
				<p>{t.ways.refer.text}</p>
				<h4>{t.ways.refer.label}</h4>
				<dl>
					{#each plans as plan, i}
						<div>
							<dt>{names[i].name}</dt>
							<dd>{euro(percent(plan.setup, agencyCommission), lang)}</dd>
						</div>
					{/each}
				</dl>
			</div>
			<div class="way" data-r>
				<h3>{t.ways.resell.title}</h3>
				<p>{t.ways.resell.text}</p>
				<h4>{t.ways.resell.label}</h4>
				<p>{t.ways.resell.note}</p>
				<a class="btn btn-ghost" href={email.href}><Icon name="mail" />{copy.nav.write}</a>
			</div>
		</div>
	</section>

	<section class="wrap study-block">
		<div class="study-text" data-r><h2>{t.offer.title}</h2></div>
		<div class="plans">
			{#each plans as plan, i}
				<PlanCard {plan} index={i} {lang} />
			{/each}
		</div>
		<p class="plans-note">{t.offer.note}</p>
	</section>

	<section class="wrap study-block">
		<div class="study-text" data-r><h2>{t.rules.title}</h2></div>
		<ul class="study-list">
			{#each t.rules.list as rule}
				<li>
					<h3>{rule.title}</h3>
					<p>{rule.text}</p>
				</li>
			{/each}
		</ul>
	</section>

	<Contact {copy} title={t.contact.title} text={t.contact.text} />
</main>
<Footer {copy} />
