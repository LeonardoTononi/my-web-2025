<script>
	import { onMount } from 'svelte';
	import { track } from '@vercel/analytics';
	import { content, siteUrl } from '$lib/content.js';
	import { email, revealEmail } from '$lib/email.svelte.js';
	import { startReveal } from '$lib/motion.js';
	import { activities, euro, extras, plans, yearly } from '$lib/prices.js';
	import { hotelUrl, paths, pricing } from '$lib/pricing.js';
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
	const t = $derived(pricing[lang]);

	// Restaurant: the most common request, so the summary is never empty
	let chosen = $state(2);
	let byYear = $state(false);

	// Phones show the plans only: no business is chosen, so none is suggested or written in the email
	let phone = $state(false);

	const activity = $derived(activities[chosen]);
	const chosenPlan = $derived(plans.find((p) => p.id === activity.plan) ?? plans[0]);
	const setup = $derived(chosenPlan.setup + activity.extra);
	const firstYear = $derived(setup + (byYear ? yearly(chosenPlan.month) : chosenPlan.month * 12));

	/** @param {number} month */
	const fee = (month) =>
		byYear ? `${euro(yearly(month), lang)} ${t.fee.year}` : `${euro(month, lang)} ${t.fee.month}`;

	/**
	 * Ready-made email. Without JavaScript the address is hidden, so the link leads to the contacts.
	 * @param {number} i index of the plan
	 */
	function mailto(i) {
		if (!email.address) return email.href;
		const plan = plans[i];
		const mine = !phone && plan.id === activity.plan;
		const offer = mine ? t.activities[chosen].offer : t.plans[i].name;
		const price = euro(mine ? setup : plan.setup, lang);
		const body = [
			t.mail.hello,
			'',
			`${t.mail.activity} ${phone ? '' : t.activities[chosen].name}`,
			`${t.mail.offer} ${offer} (${price} + ${fee(plan.month)})`,
			...t.mail.blanks.map((line) => line + ' ')
		].join('\r\n');
		const subject = `${t.mail.subject} ${t.plans[i].name}`;
		return `${email.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
	}

	const service = $derived({
		'@type': 'Service',
		'@id': `${siteUrl}${paths[lang]}#service`,
		name: t.service,
		serviceType: 'Web design',
		provider: { '@id': `${siteUrl}/#person` },
		url: siteUrl + paths[lang],
		offers: plans.map((plan, i) => ({
			'@type': 'Offer',
			name: t.plans[i].name,
			description: t.plans[i].list.join('. '),
			price: plan.setup,
			priceCurrency: 'EUR',
			priceSpecification: [
				{ '@type': 'UnitPriceSpecification', price: plan.setup, priceCurrency: 'EUR' },
				{
					'@type': 'UnitPriceSpecification',
					price: plan.month,
					priceCurrency: 'EUR',
					unitCode: 'MON',
					referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' }
				}
			]
		}))
	});

	onMount(() => {
		revealEmail();
		const query = matchMedia('(max-width: 760px)');
		const update = () => (phone = query.matches);
		update();
		query.addEventListener('change', update);
		const stop = startReveal();
		return () => {
			query.removeEventListener('change', update);
			stop();
		};
	});
</script>

<Seo {copy} {lang} {paths} title={t.title} description={t.description} graph={[service]} />
<a class="skip" href="#main">{copy.skip}</a>
<Navbar {copy} {lang} {paths} home={copy.path} />
<main id="main">
	<header class="has-light">
		<Light />
		<div class="wrap agency-top">
			<h1>{t.heading}</h1>
			<p class="lede">{t.lede}</p>
		</div>
	</header>

	<section class="wrap picker" aria-label={t.choose}>
		<fieldset class="chips">
			<legend>{t.choose}</legend>
			<div>
				{#each t.activities as item, i}
					<label
						><input type="radio" name="activity" value={i} bind:group={chosen} /><span
							>{item.name}</span
						></label
					>
				{/each}
				<a href={hotelUrl} target="_blank" rel="noopener">{t.hotel}<Icon name="arrow" /></a>
			</div>
		</fieldset>
		<div class="summary">
			<div class="summary-text" aria-live="polite">
				<div>
					<h2>{t.activities[chosen].offer}</h2>
					<p>{t.activities[chosen].why}</p>
				</div>
				<div class="summary-price">
					<strong>{euro(setup, lang)}</strong>
					<span>+ {fee(chosenPlan.month)}</span>
					<span>{t.firstYear} {euro(firstYear, lang)}</span>
				</div>
			</div>
			<a
				class="btn btn-ink btn-lg"
				href={mailto(plans.indexOf(chosenPlan))}
				onclick={() => track('pricing_write', { plan: chosenPlan.id, lang, from: 'summary' })}
				><Icon name="mail" />{copy.nav.write}</a
			>
		</div>
		<div class="toggle" role="group" aria-label={t.pay.label}>
			<button type="button" aria-pressed={!byYear} onclick={() => (byYear = false)}
				>{t.pay.month}</button
			>
			<button type="button" aria-pressed={byYear} onclick={() => (byYear = true)}
				>{t.pay.year}</button
			>
		</div>
		<h2 class="sr-only">{t.plansTitle}</h2>
		<div class="plans">
			{#each plans as plan, i}
				<PlanCard
					{plan}
					index={i}
					{lang}
					fee={fee(plan.month)}
					hook
					badge={!phone && plan.id === activity.plan ? t.yours : ''}
				>
					<a
						class="btn btn-white"
						href={mailto(i)}
						aria-label="{copy.nav.write}: {t.plans[i].name}"
						onclick={() => track('pricing_write', { plan: plan.id, lang, from: 'card' })}
						>{copy.nav.write}</a
					>
				</PlanCard>
			{/each}
		</div>
		<p class="plans-note">{t.note}</p>
		<p class="plans-note plans-hotel">
			<a href={hotelUrl} target="_blank" rel="noopener">{t.hotelNote}<Icon name="arrow" /></a>
		</p>
	</section>

	<section class="wrap study-block" data-r>
		<div class="included">
			<h2>{t.always.title}</h2>
			<div class="included-groups">
				{#each t.always.groups as group}
					<div>
						<h3>{group.name}</h3>
						<ul>
							{#each group.list as item}<li><Icon name="check" />{item}</li>{/each}
						</ul>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<section class="wrap study-block extras" data-r>
		<h2>{t.extrasTitle}</h2>
		<dl>
			{#each extras as extra, i}
				<div>
					<dt>
						{t.extras[i].name}
						{#if t.extras[i].detail}<span>{t.extras[i].detail}</span>{/if}
					</dt>
					<dd>
						{#if extra.from}<small>{t.from}</small>{/if}
						{euro(extra.price, lang)}
					</dd>
				</div>
			{/each}
		</dl>
		<p class="plans-note">{t.extrasNote}</p>
	</section>

	<section class="wrap study-block study-text" data-r>
		<h2>{t.faqTitle}</h2>
		<div class="faq">
			{#each t.faq as item, i}
				<details open={i === 0}>
					<summary>{item.q}<Icon name="chevron" /></summary>
					<p>{item.a}</p>
				</details>
			{/each}
		</div>
	</section>

	<Contact {copy} />
</main>
<Footer {copy} />
