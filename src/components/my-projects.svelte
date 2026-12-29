<script>
	import { domain, projects } from '$lib/projects.js';
	import Device from './device.svelte';
	import Icon from './icon.svelte';

	/** @type {{ copy: import('$lib/content.js').Copy; lang: import('$lib/content.js').Lang }} */
	let { copy, lang } = $props();

	const own = projects.filter((p) => p.group === 'own');
	const family = projects.filter((p) => p.group === 'family');
	const clients = projects.filter((p) => p.group === 'client');
</script>

{#snippet inside(
	/** @type {import('$lib/projects.js').Project} */ project,
	/** @type {boolean} */ big
)}
	<div class="stage-copy">
		<h4>{project.name}</h4>
		{#if project.role}<p class="role">{project.role[lang]}</p>{/if}
		<p class="hook">
			{#each project.hook[lang].split(/(?<=\.) /) as sentence}<span>{sentence}{' '}</span>{/each}
		</p>
		<p>{project.description[lang]}</p>
		{#if project.study}
			<a class="btn btn-white" href={project.study[lang]}
				>{project.fromScratch ? copy.work.studyNew : copy.work.study}</a
			>
			<!-- Small cards keep one action, so the buttons line up across the row -->{#if big}
				<a class="stage-link" href={project.url} target="_blank" rel="noopener">
					{domain(project.url)}<Icon name="arrow" />
				</a>
			{/if}
		{:else}
			<a class="btn btn-white" href={project.url} target="_blank" rel="noopener">
				{copy.work.open}
				{domain(project.url)}<Icon name="arrow" />
			</a>
		{/if}
	</div>
	<a
		class="stage-devices"
		href={project.study?.[lang] ?? project.url}
		target={project.study ? undefined : '_blank'}
		rel={project.study ? undefined : 'noopener'}
		tabindex="-1"
		aria-hidden="true"
	>
		<Device
			{project}
			kind={project.section ? 'section' : 'desktop'}
			sizes={big
				? '(min-width: 1240px) 680px, (min-width: 761px) 52vw, 86vw'
				: '(min-width: 1001px) 560px, (min-width: 761px) 50vw, 86vw'}
			alt={copy.work.desktopAlt.replace('{name}', project.name)}
		/>
		<Device
			{project}
			kind="mobile"
			sizes="(min-width: 761px) 140px, 40vw"
			alt={copy.work.mobileAlt.replace('{name}', project.name)}
		/>
	</a>
{/snippet}

{#snippet groupHead(/** @type {{ title: string; text: string }} */ group)}
	<div class="wrap group-head" data-r>
		<h3>{group.title}</h3>
		<p>{group.text}</p>
	</div>
{/snippet}

{#snippet cards(/** @type {import('$lib/projects.js').Project[]} */ list)}
	<div class="cases wrap">
		{#each list as project}
			<article class="case s-{project.id}" id={project.id}>
				{@render inside(project, false)}
			</article>
		{/each}
	</div>
{/snippet}

<section class="work" id="work">
	<div class="wrap section-head" data-r>
		<h2>{copy.work.title}</h2>
		<p>{copy.work.intro}</p>
		<ul class="jump" aria-label={copy.work.jump}>
			{#each projects as project}
				<li><a class="s-{project.id}" href="#{project.id}"><i></i>{project.name}</a></li>
			{/each}
		</ul>
	</div>
	{@render groupHead(copy.work.client)}
	<div class="stages wrap">
		{#each clients as project, i}
			<div class="stage-anchor" id={project.id}></div>
			<article class="stage s-{project.id}" style="--i:{i}">
				<div class="stage-card">{@render inside(project, true)}</div>
			</article>
		{/each}
	</div>
	{@render cards(family)}
	{@render groupHead(copy.work.own)}
	{@render cards(own)}
</section>
