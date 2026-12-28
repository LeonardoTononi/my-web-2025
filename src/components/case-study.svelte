<script>
	import { onMount } from 'svelte';
	import { content } from '$lib/content.js';
	import { revealEmail } from '$lib/email.svelte.js';
	import { paths, study } from '$lib/hotel-vittoria.js';
	import { startReveal } from '$lib/motion.js';
	import { domain, projects } from '$lib/projects.js';
	import Seo from './seo.svelte';
	import Navbar from './navbar.svelte';
	import Contact from './cta.svelte';
	import Device from './device.svelte';
	import Footer from './footer.svelte';
	import Icon from './icon.svelte';

	/** @type {{ lang: import('$lib/content.js').Lang }} */
	let { lang } = $props();
	const copy = $derived(content[lang]);
	const t = $derived(study[lang]);
	const project = projects[0];
	const img = '/case-studies/hotel-vittoria';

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
	<header class="wrap study-top">
		<div class="study-hero s-{project.id}">
			<div class="study-intro">
				<a class="study-back" href="{copy.path}#work">{t.all}</a>
				<p class="study-name">{project.name}</p>
				<h1>{t.heading}</h1>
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

	<section class="wrap study-block">
		<div class="study-text" data-r>
			<h2>{t.before.title}</h2>
			<p>{t.before.text}</p>
		</div>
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
	</section>

	<section class="wrap study-block">
		<div class="study-text" data-r>
			<h2>{t.changes.title}</h2>
		</div>
		<figure class="study-shot" data-r>
			<picture>
				<source media="(max-width: 760px)" srcset="{img}-price-596.webp" width="596" height="540" />
				<img
					src="{img}-card-1200.webp"
					srcset="{img}-card-1200.webp 1200w, {img}-card-2336.webp 2336w"
					sizes="(min-width: 1320px) 1168px, 90vw"
					alt={t.changes.alt}
					width="2336"
					height="548"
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

	<section class="wrap study-block">
		<div class="revised" data-r>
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
		<p>{t.next.text}</p>
	</section>
	<Contact {copy} />
</main>
<Footer {copy} />
