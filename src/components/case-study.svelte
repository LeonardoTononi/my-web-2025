<script>
	import { onMount } from 'svelte';
	import { content } from '$lib/content.js';
	import { revealEmail } from '$lib/email.svelte.js';
	import { startReveal } from '$lib/motion.js';
	import { domain, projects } from '$lib/projects.js';
	import Seo from './seo.svelte';
	import Navbar from './navbar.svelte';
	import Contact from './cta.svelte';
	import Device from './device.svelte';
	import Footer from './footer.svelte';
	import Icon from './icon.svelte';
	import LakeMap from './lake-map.svelte';

	/** @type {{ study: import('$lib/studies.js').Study; lang: import('$lib/content.js').Lang }} */
	let { study, lang } = $props();
	const copy = $derived(content[lang]);
	const t = $derived(study[lang]);
	const { paths, shot, pair } = $derived(study);
	const project = $derived(projects.find((p) => p.id === study.id) ?? projects[0]);
	const img = $derived(`/case-studies/${study.id}`);
	const other = $derived(projects.find((p) => p.study && p.id !== study.id));

	let pos = $state(50);

	onMount(() => {
		revealEmail();
		return startReveal();
	});
</script>

<Seo {copy} {lang} {paths} title={t.title} description={t.description} />
<a class="skip" href="#main">{copy.skip}</a>
<Navbar {copy} {lang} {paths} home={copy.path} />
<main id="main" class="study">
	<header class="study-top">
		<div class="study-hero s-{project.id}">
			<div class="study-intro">
				<a class="study-back" href="{copy.path}#{project.id}">{t.all}</a>
				<p class="study-name">{project.name}</p>
				<h1>
					{#each t.heading.split(/(?<=\.) /) as sentence}<span>{sentence}{' '}</span>{/each}
				</h1>
				<p>{t.lede}</p>
				<a class="btn btn-white" href={project.url} target="_blank" rel="noopener">
					{t.visit}
					{domain(project.url)}<Icon name="arrow" />
				</a>
			</div>
			<div class="stage-devices">
				<Device
					{project}
					kind="desktop"
					eager
					sizes="(min-width: 1240px) 680px, (min-width: 761px) 52vw, 86vw"
					alt={copy.work.desktopAlt.replace('{name}', project.name)}
				/>
				<Device
					{project}
					kind="mobile"
					eager
					sizes="(min-width: 761px) 140px, 40vw"
					alt={copy.work.mobileAlt.replace('{name}', project.name)}
				/>
			</div>
		</div>
	</header>

	{#if t.why}
		<section class="wrap study-block study-text" data-r>
			<h2>{t.why.title}</h2>
			<p>{t.why.text}</p>
		</section>
	{/if}

	{#if t.before && pair}
		<section class="wrap study-block">
			<div class="study-text" data-r>
				<h2>{t.before.title}</h2>
				<p>{t.before.text}</p>
			</div>
			{#if study.slider}
				<div class="compare-wide">
					<div class="compare" style="--pos:{pos}%" data-r>
						<img
							src="{img}-after-1600.webp"
							srcset="{img}-after-800.webp 800w, {img}-after-1600.webp 1600w"
							sizes="(min-width: 1320px) 1240px, 94vw"
							alt={t.before.nowAlt}
							width="1600"
							height="1000"
							loading="lazy"
						/>
						<img
							class="compare-old"
							src="{img}-before-1600.webp"
							srcset="{img}-before-800.webp 800w, {img}-before-1600.webp 1600w"
							sizes="(min-width: 1320px) 1240px, 94vw"
							alt={t.before.oldAlt}
							width="1600"
							height="1000"
							loading="lazy"
						/>
						<input type="range" min="0" max="100" bind:value={pos} aria-label={t.before.slider} />
						<span class="compare-line" aria-hidden="true"><i></i></span>
					</div>
					<p class="compare-labels" aria-hidden="true">
						<span>{t.before.old}</span><span>{t.before.now}</span>
					</p>
				</div>
			{/if}
			<div class="pair" class:is-narrow={study.slider}>
				{#each [{ kind: 'before', alt: t.before.oldAlt, label: t.before.old, size: pair.before }, { kind: 'after', alt: t.before.nowAlt, label: t.before.now, size: pair.after }] as side}
					<figure>
						<figcaption>{side.label}</figcaption>
						<img
							src="{img}-pair-{side.kind}.webp"
							alt={side.alt}
							width={side.size[0]}
							height={side.size[1]}
							loading="lazy"
						/>
					</figure>
				{/each}
			</div>
		</section>
	{/if}

	<section class="wrap study-block">
		<div class="study-text" data-r>
			<h2>{t.changes.title}</h2>
		</div>
		<figure class="study-shot" class:is-wide={!shot.mobile} data-r>
			<picture>
				{#if shot.mobile}
					<source
						media="(max-width: 760px)"
						srcset="{img}-price-{shot.mobile.width}.webp"
						width={shot.mobile.width}
						height={shot.mobile.height}
					/>
				{/if}
				<img
					src="{img}-card-{shot.small}.webp"
					srcset="{img}-card-{shot.small}.webp {shot.small}w, {img}-card-{shot.large}.webp {shot.large}w"
					sizes="(min-width: 1320px) 1168px, 90vw"
					alt={t.changes.alt}
					width={shot.large}
					height={shot.height}
					loading="lazy"
				/>
			</picture>
			<figcaption>{t.changes.caption}</figcaption>
		</figure>
		<ul class="study-list">
			{#each t.changes.list as item}
				<li>
					<h3>{item.title}</h3>
					<p>{item.text}</p>
				</li>
			{/each}
		</ul>
	</section>

	{#if t.found && study.foundMobile}
		<section class="wrap study-block">
			<div class="found-head" data-r>
				<div class="study-text">
					<h2>{t.found.title}</h2>
					<p>{t.found.text}</p>
				</div>
				{#if t.found.map}
					<LakeMap name={project.name} {...t.found.map} />
				{/if}
			</div>
			<figure class="study-shot" data-r>
				<picture>
					<source
						media="(max-width: 760px)"
						srcset="{img}-found-mobile.webp"
						width={study.foundMobile[0]}
						height={study.foundMobile[1]}
					/>
					<img
						src="{img}-found-1000.webp"
						srcset="{img}-found-1000.webp 1000w, {img}-found-1920.webp 1920w"
						sizes="(min-width: 1320px) 1240px, 94vw"
						alt={t.found.alt}
						width="1920"
						height="1200"
						loading="lazy"
					/>
				</picture>
				<figcaption>{t.found.caption}</figcaption>
			</figure>
		</section>
	{/if}

	<section class="wrap study-block">
		<div class="revised" class:is-quote={study.quote} data-r>
			<h2>{t.revised.title}</h2>
			<dl>
				<div>
					<dt>{t.revised.fromLabel}</dt>
					<dd class="revised-old">{t.revised.from}</dd>
				</div>
				<div>
					<dt>{t.revised.toLabel}</dt>
					<dd>{t.revised.to}</dd>
				</div>
			</dl>
			<p>{t.revised.text}</p>
		</div>
	</section>

	<section class="wrap study-block study-text" data-r>
		<h2>{t.next.title}</h2>
		<div>
			<p>{t.next.text}</p>
			<a class="btn btn-ghost" href={project.url} target="_blank" rel="noopener">
				{t.visit}
				{domain(project.url)}<Icon name="arrow" />
			</a>
		</div>
	</section>
	<nav class="wrap study-more" aria-label={copy.work.title}>
		{#if other?.study}
			<a href={other.study[lang]}>{copy.work.other.replace('{name}', other.name)}</a>
		{/if}
		<a href="{copy.path}#work">{t.all}</a>
	</nav>
	<Contact {copy} />
</main>
<Footer {copy} />
