<script>
	/** @type {{ copy: import('$lib/content.js').Copy }} */
	let { copy } = $props();
	const ai = $derived(copy.ai);
</script>

<section class="ai" id="ai">
	<div class="wrap">
		<div class="section-head" data-r>
			<h2>{ai.title}</h2>
			<p>{ai.intro}</p>
		</div>

		<article class="ai-main" data-r>
			<div class="ai-copy">
				<h3>{ai.find.title}</h3>
				<p>{ai.find.text}</p>
				<p>{ai.find.method}</p>
				<ol class="loop">
					{#each ai.find.loop as step}<li>{step}</li>{/each}
				</ol>
			</div>
			<figure class="ask">
				<p class="ask-q">{ai.find.question}</p>
				<div class="ask-site">
					<span>hotelvittoriamaderno.it</span>
					<dl>
						{#each ai.find.facts as fact, i}
							<div style="--c:var(--f{i + 1})">
								<dt>{fact.name}</dt>
								<dd><mark>{fact.value}</mark></dd>
							</div>
						{/each}
					</dl>
				</div>
				<p class="ask-a">
					{#each ai.find.answer as part}{#if part.fact}<mark style="--c:var(--f{part.fact})"
								>{part.text}</mark
							>{:else}{part.text}{/if}{/each}
				</p>
				<figcaption>{ai.find.caption}</figcaption>
			</figure>
		</article>

		<div class="ai-pair">
			<article class="ai-card" data-r>
				<div class="draft">
					<p class="draft-in" lang="de">{ai.help.message}</p>
					<p class="draft-tr">{ai.help.translation}</p>
					<div class="draft-out">
						<span>{ai.help.draftLabel}</span>
						<p>{ai.help.draft}</p>
						<b>{ai.help.approve}</b>
					</div>
				</div>
				<h3>{ai.help.title}</h3>
				<p>{ai.help.text}</p>
			</article>
			<article class="ai-card" data-r>
				<div class="plug">
					<ul>
						{#each ['Claude', 'ChatGPT'] as name}<li>{name}</li>{/each}
					</ul>
					<svg viewBox="0 0 60 120" preserveAspectRatio="none" aria-hidden="true"
						><path d="M0 27C36 27 24 60 60 60M0 93C36 93 24 60 60 60" /></svg
					>
					<strong>MCP</strong>
					<svg viewBox="0 0 60 120" preserveAspectRatio="none" aria-hidden="true"
						><path d="M0 60C36 60 24 17 60 17M0 60H60M0 60C36 60 24 103 60 103" /></svg
					>
					<ul>
						{#each ai.connect.tools as tool}<li>{tool}</li>{/each}
					</ul>
				</div>
				<h3>{ai.connect.title}</h3>
				<p>{ai.connect.text}</p>
			</article>
		</div>
	</div>
</section>
