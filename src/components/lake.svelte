<script>
	/**
	 * Lines parallel to the shore of Lake Garda, for the empty space around the copy.
	 * `top` leaves the centre of a page opening clear, `sides` only fills the outer margins.
	 * The parent needs `has-lake`. Phones have no space to fill, so they never download the drawing.
	 * @type {{ kind?: 'top' | 'sides' }}
	 */
	let { kind = 'top' } = $props();
</script>

<div class="lake lake-{kind}" aria-hidden="true"><i></i></div>
