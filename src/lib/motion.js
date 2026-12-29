/**
 * Scroll and pointer motion for the page. Everything is visible without it:
 * the hidden starting states only apply when <html> has the "js" class.
 * @returns {() => void} cleanup
 */
export function startMotion() {
	const abort = new AbortController();
	const { signal } = abort;
	const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
	/** @param {number} v */
	const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
	/** @param {number} t */
	const ease = (t) => 1 - Math.pow(1 - t, 3);
	/** @param {string} s @returns {HTMLElement[]} */
	const $$ = (s) => [...document.querySelectorAll(s)].map((el) => /** @type {HTMLElement} */ (el));
	/** @param {string} s */
	const $ = (s) => $$(s)[0];

	const io = new IntersectionObserver(
		(entries) =>
			entries.forEach((e) => {
				if (!e.isIntersecting) return;
				e.target.classList.add('is-in');
				io.unobserve(e.target);
			}),
		{ rootMargin: '0px 0px -8% 0px' }
	);
	$$('[data-r]').forEach((el) => io.observe(el));

	// The contact glow lights up and drifts only while it is on screen
	const live = new IntersectionObserver(
		([e]) => e.target.classList.toggle('is-live', e.isIntersecting),
		{ rootMargin: '0px 0px -12% 0px' }
	);
	live.observe($('.contact-glow'));
	// The glow under the devices opens once, when it is reached
	const bloom = new IntersectionObserver(([e]) => {
		if (!e.isIntersecting) return;
		$('.aurora').classList.add('is-live');
		bloom.disconnect();
	});
	bloom.observe($('.aurora i'));

	const cleanup = () => {
		abort.abort();
		io.disconnect();
		live.disconnect();
		bloom.disconnect();
	};

	// Nav: active link + sliding indicator
	const nav = $('#nav');
	const links = $$('.nav-links a');
	const ind = $('.nav-ind');
	// Prices is a page of its own: its link has no section here
	const sections = links.map((a) => $('#' + a.dataset.s));
	let activeIdx = -2;
	let hoverIdx = -1;
	/** Moves the pill under a link; it slides only if it is already visible. @param {number} i */
	const placeInd = (i) => {
		if (i < 0) {
			ind.style.opacity = '0';
			return;
		}
		const a = links[i];
		const hidden = ind.style.opacity !== '1';
		if (hidden) ind.style.transition = 'opacity 0.25s';
		ind.style.width = a.offsetWidth + 'px';
		ind.style.transform = 'translateX(' + a.offsetLeft + 'px)';
		if (hidden) {
			void ind.offsetWidth;
			ind.style.transition = '';
		}
		ind.style.opacity = '1';
	};
	/** @param {number} i */
	const setHover = (i) => {
		hoverIdx = i;
		placeInd(i < 0 ? activeIdx : i);
	};
	links.forEach((a, i) => {
		a.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && setHover(i), { signal });
		a.addEventListener('focus', () => a.matches(':focus-visible') && setHover(i), { signal });
		a.addEventListener('blur', () => setHover(-1), { signal });
	});
	$('.nav-links').addEventListener('pointerleave', () => setHover(-1), { signal });
	/** @param {number} i */
	const setActive = (i) => {
		if (i === activeIdx) return;
		activeIdx = i;
		links.forEach((a, j) => a.classList.toggle('is-active', j === i));
		if (hoverIdx < 0) placeInd(i);
	};
	const navState = () => {
		const vh = innerHeight;
		nav.classList.toggle('is-scrolled', scrollY > 24);
		let idx = -1;
		sections.forEach((s, i) => {
			if (s && s.getBoundingClientRect().top < vh * 0.45) idx = i;
		});
		setActive(idx);
	};

	const cluster = $('#cluster');
	const stages = $$('.stage');
	const stopsWrap = $('#stops');
	const stops = $$('.stop');
	const rail = $('.rail');
	const photos = $('#photos');

	if (reduce) {
		// Final states only: no scroll-linked transforms
		stops.forEach((el) => el.classList.add('is-on'));
		photos.classList.add('show-b');
		addEventListener('scroll', navState, { passive: true, signal });
		navState();
		return cleanup;
	}

	// Smoothed values: [current, target]
	const S = { p: [0, 0], fill: [0, 0], st: stages.map(() => ({ in: [0, 0], cover: [0, 0] })) };
	let raf = 0;

	const measure = () => {
		const vh = innerHeight;
		navState();
		S.p[1] = clamp(scrollY / (vh * 0.75));
		const rects = stages.map((s) => s.getBoundingClientRect());
		stages.forEach((s, i) => {
			const r = rects[i];
			const top = parseFloat(getComputedStyle(s).top) || 0;
			S.st[i].in[1] = clamp((vh - r.top) / (vh - top - 40));
			const n = rects[i + 1];
			S.st[i].cover[1] = n ? clamp(1 - (n.top - r.top - 14) / r.height) : 0;
		});
		const rr = rail.getBoundingClientRect();
		S.fill[1] = clamp((vh * 0.62 - rr.top) / rr.height);
		let on = -1;
		stops.forEach((el, i) => {
			const is = el.getBoundingClientRect().top < vh * 0.66;
			el.classList.toggle('is-on', is);
			if (is) on = i;
		});
		photos.classList.toggle('show-b', on >= 1);
	};

	/** @param {number[]} pair @param {number} k */
	const step = (pair, k) => {
		const d = pair[1] - pair[0];
		if (Math.abs(d) < 0.0005) {
			pair[0] = pair[1];
			return false;
		}
		pair[0] += d * k;
		return true;
	};
	const render = () => {
		raf = 0;
		const k = 0.16;
		let moving = step(S.p, k);
		cluster.style.setProperty('--p', ease(S.p[0]).toFixed(4));
		moving = step(S.fill, k) || moving;
		stopsWrap.style.setProperty('--fill', S.fill[0].toFixed(4));
		stages.forEach((s, i) => {
			const v = S.st[i];
			moving = step(v.in, k) || moving;
			moving = step(v.cover, k) || moving;
			s.style.setProperty('--in', ease(v.in[0]).toFixed(4));
			s.style.setProperty('--in2', ease(clamp((v.in[0] - 0.3) / 0.7)).toFixed(4));
			s.style.setProperty('--cover', v.cover[0].toFixed(4));
		});
		if (moving) raf = requestAnimationFrame(render);
	};
	const kick = () => {
		measure();
		if (!raf) raf = requestAnimationFrame(render);
	};
	addEventListener('scroll', kick, { passive: true, signal });
	addEventListener(
		'resize',
		() => {
			activeIdx = -2;
			kick();
		},
		{ signal }
	);
	addEventListener('load', kick, { signal });
	// Back from a case study: no replay, straight to where the scroll position says
	addEventListener(
		'motion:settle',
		() => {
			measure();
			[S.p, S.fill, ...S.st.flatMap((v) => [v.in, v.cover])].forEach((v) => (v[0] = v[1]));
			cancelAnimationFrame(raf);
			render();
		},
		{ signal }
	);
	kick();

	// Pointer parallax on the hero cluster (fine pointers only)
	if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
		const hero = $('.hero');
		let mx = 0,
			my = 0,
			tx = 0,
			ty = 0,
			r2 = 0;
		const loop = () => {
			mx += (tx - mx) * 0.08;
			my += (ty - my) * 0.08;
			cluster.style.setProperty('--mx', mx.toFixed(3));
			cluster.style.setProperty('--my', my.toFixed(3));
			r2 = Math.abs(tx - mx) + Math.abs(ty - my) > 0.002 ? requestAnimationFrame(loop) : 0;
		};
		hero.addEventListener(
			'pointermove',
			(e) => {
				tx = (e.clientX / innerWidth - 0.5) * 2;
				ty = (e.clientY / innerHeight - 0.5) * 2;
				if (!r2) r2 = requestAnimationFrame(loop);
			},
			{ signal }
		);
		hero.addEventListener(
			'pointerleave',
			() => {
				tx = ty = 0;
				if (!r2) r2 = requestAnimationFrame(loop);
			},
			{ signal }
		);
	}

	return cleanup;
}

/**
 * Lighter version for the pages without the home page's scroll scenes.
 * @returns {() => void} cleanup
 */
export function startReveal() {
	const abort = new AbortController();
	const io = new IntersectionObserver(
		(entries) =>
			entries.forEach((e) => {
				if (e.isIntersecting) e.target.classList.add('is-in');
			}),
		{ rootMargin: '0px 0px -8% 0px' }
	);
	document.querySelectorAll('[data-r]').forEach((el) => io.observe(el));
	const glow = new IntersectionObserver(
		([e]) => e.target.classList.toggle('is-live', e.isIntersecting),
		{ rootMargin: '0px 0px -12% 0px' }
	);
	document.querySelectorAll('.contact-glow').forEach((el) => glow.observe(el));
	const nav = document.querySelector('#nav');
	const onScroll = () => nav?.classList.toggle('is-scrolled', scrollY > 24);
	addEventListener('scroll', onScroll, { passive: true, signal: abort.signal });
	onScroll();
	return () => {
		abort.abort();
		io.disconnect();
		glow.disconnect();
	};
}
