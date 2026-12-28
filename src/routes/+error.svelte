<script>
	import { page } from '$app/stores';
</script>

<svelte:head>
	<title>{$page.status} | Leonardo Tononi</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main class="wrap error">
	<h1>{$page.status === 404 ? 'Questa pagina non esiste.' : 'Qualcosa non ha funzionato.'}</h1>
	<p lang="en">{$page.status === 404 ? 'This page does not exist.' : 'Something went wrong.'}</p>
	<div>
		<a class="btn btn-ink" href="/">Vai alla home</a>
		<a class="btn btn-ghost" href="/en/" lang="en" data-sveltekit-reload>Go to the home page</a>
	</div>
</main>
