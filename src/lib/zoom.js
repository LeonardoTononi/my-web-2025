import { projects } from './projects.js';

/**
 * Opening a case study from its card on the home page: the card itself grows into the top of the new
 * page, and shrinks back on return. Browsers without view transitions, and people who ask for less
 * motion, get the normal page change. The timing lives in app.css (.is-zooming).
 */

const homes = ['/', '/en/'];

/** @param {string | undefined} path */
const studyAt = (path) =>
	projects.find((p) => p.study && Object.values(p.study).some((s) => s === path));

/** Going back with a swipe, Safari already animates the page by itself. */
let swiped = false;

/** @returns {() => void} cleanup */
export function watchSwipes() {
	/** @param {PopStateEvent} e */
	const onPop = (e) => (swiped = Boolean(/** @type {any} */ (e).hasUAVisualTransition));
	addEventListener('popstate', onPop);
	return () => removeEventListener('popstate', onPop);
}

/** The card on the home page or the top of the case study. @param {string} id @returns {HTMLElement | null} */
const cardOf = (id) =>
	document.querySelector(
		`.study-hero.s-${id}, .stage.s-${id} > .stage-card, .case.s-${id}:not(.stage)`
	);

/** @param {DOMRect} a @param {DOMRect} b */
const holds = (a, b) =>
	b.left >= a.left - 1 && b.right <= a.right + 1 && b.bottom <= a.bottom + 1 && b.top >= a.top - 1;

/**
 * Names the parts that travel between the two pages.
 * @param {HTMLElement} card
 * @returns {HTMLElement[]}
 */
function name(card) {
	const nested = CSS.supports('view-transition-group', 'contain');
	const box = card.getBoundingClientRect();
	/** @type {HTMLElement[]} */
	const named = [card];
	card.style.viewTransitionName = 'work-card';
	if (nested) card.style.setProperty('view-transition-group', 'contain');
	for (const [selector, part] of [
		['.stage-copy, .study-intro', 'work-copy'],
		['.browser', 'work-browser'],
		['.phone', 'work-phone']
	]) {
		const el = /** @type {HTMLElement | null} */ (card.querySelector(selector));
		// The small cards cut their screens: without nested groups those would spill out, so they stay in the card
		if (!el || (!nested && !holds(box, el.getBoundingClientRect()))) continue;
		el.style.viewTransitionName = part;
		named.push(el);
	}
	return named;
}

/** @param {HTMLElement[]} els */
const unname = (els) =>
	els.forEach((el) => {
		el.style.viewTransitionName = '';
		el.style.removeProperty('view-transition-group');
	});

/** @param {HTMLElement} el */
const onScreen = (el) => {
	const r = el.getBoundingClientRect();
	return r.bottom > 80 && r.top < innerHeight - 80;
};

/** Waits for the pictures of the card, but never long enough to be felt. @param {HTMLElement} card */
const pictures = (card) =>
	Promise.race([
		Promise.allSettled([...card.querySelectorAll('img')].map((img) => img.decode())),
		new Promise((done) => setTimeout(done, 300))
	]);

/**
 * @param {import('@sveltejs/kit').OnNavigate} navigation
 * @returns {Promise<void> | void}
 */
export function zoom(navigation) {
	const { from, to, type } = navigation;
	const wasSwiped = type === 'popstate' && swiped;
	swiped = false;
	if (!document.startViewTransition || wasSwiped || !from || !to) return;
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	const opening = homes.includes(from.url.pathname) ? studyAt(to.url.pathname) : undefined;
	const closing = homes.includes(to.url.pathname) ? studyAt(from.url.pathname) : undefined;
	const project = opening ?? closing;
	if (!project) return;
	// Other links to the home page lead to other sections, away from the card
	if (closing && type !== 'popstate' && to.url.hash !== `#${project.id}`) return;

	const start = cardOf(project.id);
	if (!start || !onScreen(start)) return;

	const root = document.documentElement;
	const box = start.getBoundingClientRect();
	root.style.setProperty('--zoom-x', `${box.left + box.width / 2}px`);
	root.style.setProperty('--zoom-y', `${box.top + box.height / 2}px`);
	root.classList.add('is-zooming');
	root.classList.toggle('is-closing', Boolean(closing));
	let named = name(start);

	return new Promise((resolve) => {
		const transition = document.startViewTransition(async () => {
			resolve();
			await navigation.complete;
			unname(named);
			named = [];
			const end = cardOf(project.id);
			// Puts the home page's scroll scenes in their final place, instead of playing them again
			dispatchEvent(new Event('motion:settle'));
			if (!end || !onScreen(end)) return;
			await pictures(end);
			named = name(end);
		});
		// Skipped, for example by a second click: the new page is simply there
		transition.ready.catch(() => {});
		transition.finished
			.catch(() => {})
			.finally(() => {
				unname(named);
				root.classList.remove('is-zooming', 'is-closing');
			});
	});
}
