<script>
	import { instagram, linkedin } from '$lib/content.js';
	import { email } from '$lib/email.svelte.js';
	import Icon from './icon.svelte';

	/** @type {{ copy: import('$lib/content.js').Copy; title?: string; text?: string }} */
	let { copy, title = copy.contact.title, text = copy.contact.text } = $props();

	let copied = $state(false);
	/** @type {ReturnType<typeof setTimeout> | undefined} */
	let timer;

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(email.address);
		} catch {
			location.href = email.href;
			return;
		}
		copied = true;
		clearTimeout(timer);
		timer = setTimeout(() => (copied = false), 2200);
	}
</script>

<section class="contact" id="contact">
	<div class="wrap">
		<div class="contact-panel" data-r>
			<div class="contact-glow" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
			<h2>{title}</h2>
			<p class="contact-text">
				<img
					class="avatar"
					src="/leonardo-toscana-avatar.webp"
					alt=""
					width="48"
					height="48"
					loading="lazy"
				/>
				{text}
			</p>
			<div class="mailbar">
				<a class="mail-link" href={email.href}><Icon name="mail" /><span>{email.text}</span></a>
				<button class="btn btn-ink copy" class:is-done={copied} type="button" onclick={copyEmail}>
					<!-- Both states share one cell, so the button never changes width -->
					<span class="copy-state" aria-hidden={copied}
						><Icon name="copy" /><span class="copy-label">{copy.contact.copy}</span></span
					>
					<span class="copy-state" aria-hidden={!copied}
						><Icon name="check" /><span class="copy-label">{copy.contact.copied}</span></span
					>
				</button>
			</div>
			<p class="sr-only" aria-live="polite">{copied ? copy.contact.copiedStatus : ''}</p>
			<div class="contact-more">
				<a class="btn btn-ghost" href={linkedin} target="_blank" rel="noopener"
					><Icon name="linkedin" />LinkedIn<Icon name="arrow" /></a
				>
				<a class="btn btn-ghost" href={instagram} target="_blank" rel="noopener"
					>Instagram<Icon name="arrow" /></a
				>
			</div>
		</div>
	</div>
</section>
