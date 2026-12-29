<script>
	import { onMount } from 'svelte';
	import { agencies, paths, pdf } from '$lib/agencies.js';
	import { content } from '$lib/content.js';
	import { email, revealEmail } from '$lib/email.svelte.js';
	import { startReveal } from '$lib/motion.js';
	import { agencyRates, euro, percent, plans } from '$lib/prices.js';
	import Seo from './seo.svelte';
	import Navbar from './navbar.svelte';
	import Contact from './cta.svelte';
	import Footer from './footer.svelte';
	import Icon from './icon.svelte';

	/** @type {{ lang: import('$lib/content.js').Lang }} */
	let { lang } = $props();
	const copy = $derived(content[lang]);
	const t = $derived(agencies[lang]);
	const ways = $derived([
		{ ...t.ways.refer, rate: agencyRates.commission },
		{ ...t.ways.resell, rate: 100 - agencyRates.discount }
	]);

	onMount(() => {
		revealEmail();
		return startReveal();
	});
</script>

<Seo {copy} {lang} {paths} title={t.title} description={t.description} />
<a class="skip" href="#main">{copy.skip}</a>
<Navbar {copy} {lang} {paths} home={copy.path} />
<main id="main">
	<header class="wrap agency-top">
		<h1><span>{t.heading[0]}</span><span class="h1-b">{t.heading[1]}</span></h1>
		<p class="lede">{t.lede}</p>
		<div class="hero-cta">
			<a class="btn btn-ink btn-lg" href={email.href}><Icon name="mail" />{copy.nav.write}</a>
			<a class="btn btn-ghost btn-lg" href={pdf} download><Icon name="download" />{t.download}</a>
		</div>
	</header>

	<section class="wrap study-block">
		<div class="study-text" data-r><h2>{t.ways.title}</h2></div>
		<div class="ways">
			{#each ways as way}
				<div class="way" data-r>
					<h3>{way.title}</h3>
					<p>{way.text}</p>
					<h4>{way.label}</h4>
					<dl>
						{#each plans as plan, i}
							<div>
								<dt>{t.offer.plans[i].name}</dt>
								<dd>{euro(percent(plan.setup, way.rate), lang)}</dd>
							</div>
						{/each}
					</dl>
				</div>
			{/each}
		</div>
	</section>

	<section class="wrap study-block">
		<div class="study-text" data-r><h2>{t.offer.title}</h2></div>
		<div class="plans">
			{#each plans as plan, i}
				<article class="plan plan-{plan.id}" data-r>
					<h3>{t.offer.plans[i].name}</h3>
					<p class="plan-price">{euro(plan.setup, lang)} <small>{t.offer.once}</small></p>
					<p class="plan-month">+ {euro(plan.month, lang)} {t.offer.month}</p>
					<ul>
						{#each t.offer.plans[i].list as item}<li><Icon name="check" />{item}</li>{/each}
					</ul>
				</article>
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
