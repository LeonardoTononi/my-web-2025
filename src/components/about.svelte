<script>
	import Lake from './lake.svelte';

	/** @type {{ copy: import('$lib/content.js').Copy }} */
	let { copy } = $props();
</script>

<section class="story has-lake" id="story">
	<Lake kind="sides" />
	<div class="wrap story-grid">
		<div class="story-side">
			<h2>{copy.story.title}</h2>
			<div class="photos" id="photos">
				<figure class="photo photo-a">
					<img
						src="/leonardo-garda-960.webp"
						srcset="/leonardo-garda-480.webp 480w, /leonardo-garda-960.webp 960w"
						sizes="(min-width: 761px) 420px, 76vw"
						width="960"
						height="1280"
						alt={copy.story.photo.alt}
						loading="lazy"
						decoding="async"
					/>
					<figcaption>{copy.story.photo.caption}</figcaption>
				</figure>
				<figure class="photo photo-b">
					<img
						src="/leonardo-toscana-480.webp"
						srcset="/leonardo-toscana-480.webp 480w, /leonardo-toscana-960.webp 960w"
						sizes="(min-width: 761px) 220px, 37vw"
						width="960"
						height="1280"
						alt={copy.story.secondPhotoAlt}
						loading="lazy"
						decoding="async"
					/>
				</figure>
			</div>
		</div>
		<div class="stops-wrap" id="stops">
			<span class="rail" aria-hidden="true"><span class="rail-fill"></span></span>
			<ol class="stops">
				{#each copy.story.stops as stop, i}
					<li class="stop" style="--c:var(--c{i + 1})">
						<span class="dot" aria-hidden="true"></span>
						<h3>{stop.label}</h3>
						<p>{stop.text}</p>
					</li>
				{/each}
			</ol>
		</div>
	</div>
</section>
