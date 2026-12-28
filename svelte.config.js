import static_adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: static_adapter({
			pages: 'public',
			assets: 'public',
			// Must not be index.html: it would overwrite the prerendered home with an empty shell.
			fallback: '404.html',
			precompress: false,
			strict: true
		})
	}
};

export default config;
