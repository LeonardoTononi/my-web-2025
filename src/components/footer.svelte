<script>
	/** @type {{ copy: import('$lib/content.js').Copy }} */
	let { copy } = $props();
</script>

<footer class="footer wrap">
	<span>© {new Date().getFullYear()} Leonardo Tononi</span>
	<span class="made"
		><span class="flag" aria-hidden="true"><i></i><i></i><i></i></span>{copy.footer}</span
	>
</footer>
