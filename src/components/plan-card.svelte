<script>
	import { euro } from '$lib/prices.js';
	import { pricing } from '$lib/pricing.js';
	import Icon from './icon.svelte';

	/**
	 * @type {{
	 *   plan: typeof import('$lib/prices.js').plans[number]; index: number; lang: import('$lib/content.js').Lang;
	 *   fee?: string; hook?: boolean; badge?: string; children?: import('svelte').Snippet;
	 * }}
	 */
	let { plan, index, lang, fee, hook = false, badge = '', children } = $props();
	const t = $derived(pricing[lang]);
	const text = $derived(t.plans[index]);
</script>

<article class="plan plan-{plan.id}">
	{#if hook}<p class="plan-badge" class:is-on={badge}>{badge || t.yours}</p>{/if}
	<h3>{text.name}</h3>
	{#if hook}<p class="plan-hook">{text.hook}</p>{/if}
	<p class="plan-price">{euro(plan.setup, lang)} <small>{t.once}</small></p>
	<p class="plan-month">+ {fee ?? `${euro(plan.month, lang)} ${t.fee.month}`}</p>
	<ul>
		{#each text.list as item}<li><Icon name="check" />{item}</li>{/each}
	</ul>
	{@render children?.()}
</article>
