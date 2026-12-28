/** @type {import('@sveltejs/kit').Handle} */
export function handle({ event, resolve }) {
	const lang = event.url.pathname.startsWith('/en') ? 'en' : 'it';
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', lang)
	});
}
