<script>
	/** @type {{ name: 'arrow' | 'mail' | 'copy' | 'check' | 'lock' | 'download' | 'chevron' | 'linkedin' }} */
	let { name } = $props();
</script>

{#if name === 'arrow'}
	<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"
		><path
			class="i-arrow"
			d="M4.5 11.5l7-7M6 4.5h5.5V10"
			fill="none"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
		/></svg
	>
{:else if name === 'mail'}
	<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"
		><rect
			x="2.5"
			y="4.5"
			width="15"
			height="11"
			rx="3"
			fill="none"
			stroke="currentColor"
			stroke-width="1.7"
		/><path
			class="i-flap"
			d="M3.5 6.5l6.5 5 6.5-5"
			fill="none"
			stroke="currentColor"
			stroke-width="1.7"
			stroke-linecap="round"
			stroke-linejoin="round"
		/></svg
	>
{:else if name === 'copy'}
	<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"
		><rect
			class="i-sheet"
			x="7"
			y="7"
			width="9.5"
			height="9.5"
			rx="2.5"
			fill="none"
			stroke="currentColor"
			stroke-width="1.7"
		/><path
			d="M13 4.6A2 2 0 0011.2 3.5H5.5a2 2 0 00-2 2v5.7A2 2 0 004.6 13"
			fill="none"
			stroke="currentColor"
			stroke-width="1.7"
			stroke-linecap="round"
		/></svg
	>
{:else if name === 'check'}
	<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"
		><path
			class="i-check"
			d="M4.5 10.5l3.7 3.7 7.3-8"
			pathLength="1"
			fill="none"
			stroke="currentColor"
			stroke-width="2.1"
			stroke-linecap="round"
			stroke-linejoin="round"
		/></svg
	>
{:else if name === 'lock'}
	<svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"
		><rect x="2" y="5.2" width="8" height="5.3" rx="1.6" fill="currentColor" /><path
			d="M4 5.2V3.8a2 2 0 014 0v1.4"
			fill="none"
			stroke="currentColor"
			stroke-width="1.3"
		/></svg
	>
{:else if name === 'chevron'}
	<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"
		><path
			d="M5.5 8l4.5 4.5L14.5 8"
			fill="none"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
		/></svg
	>
{:else if name === 'download'}
	<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"
		><path
			d="M10 3.5v9M6.2 9l3.8 3.8L13.8 9M4 16.5h12"
			fill="none"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
		/></svg
	>
{:else}
	<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"
		><path
			fill="currentColor"
			d="M4.6 7.6h2.5V16H4.6zM5.85 3.9a1.45 1.45 0 110 2.9 1.45 1.45 0 010-2.9zM8.7 7.6h2.4v1.15h.03c.33-.63 1.15-1.3 2.37-1.3 2.53 0 3 1.67 3 3.83V16H14v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.22V16H8.7z"
		/></svg
	>
{/if}
