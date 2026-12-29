// Needs playwright and sharp, which are not project dependencies:
//   pnpm dlx --package playwright --package sharp node scripts/capture-project-shots.mjs [id-kind ...]
// With names, such as santandrea-desktop, it captures only those.
import { chromium } from 'playwright';
import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../static/projects');

const sites = {
	'hotel-vittoria': 'https://hotelvittoriamaderno.it/',
	'borgo-antico': 'https://borgoanticoapartments.com/',
	camerio: 'https://www.camerio.it/',
	sitochefunziona: 'https://www.sitochefunziona.it/',
	santandrea: 'https://www.residencesantandrea.it/',
	bernardita: 'https://www.terapiaconbernardita.com/',
	joaquina: 'https://www.joaquinatrainer.com/'
};

const devices = {
	desktop: {
		viewport: { width: 1440, height: 900 },
		deviceScaleFactor: 2,
		widths: [640, 1280, 1920]
	},
	mobile: {
		viewport: { width: 390, height: 844 },
		deviceScaleFactor: 3,
		isMobile: true,
		hasTouch: true,
		widths: [320, 640]
	}
};

// Chosen by hand (inner sections of the site): capturing these again would overwrite them.
const manual = new Set(['joaquina-mobile']);

// Shots of an inner section: the heading to look for, how far above it the picture starts, and an optional crop.
const sections = {
	'joaquina-desktop': {
		heading: /^Smart Training\s*Method$/,
		above: 300,
		hide: 'a[href*="wa.me"], a[href*="whatsapp"] { visibility: hidden !important; }',
		clip: { x: 50, y: 56, width: 1220, height: 762.5 }
	},
	'bernardita-desktop': { heading: /^How I can support you$/, above: 120 },
	'santandrea-desktop': { heading: /^Azalea$/, above: 335 }
};

/** Scrolls the whole page first, so lazy images are loaded, then stops at the section. */
async function goToSection(page, { heading, above, hide = '' }) {
	await page.addStyleTag({ content: `html { scroll-behavior: auto !important; } ${hide}` });
	await page.evaluate(async () => {
		for (let y = 0; y < document.body.scrollHeight; y += 600) {
			scrollTo(0, y);
			await new Promise((r) => setTimeout(r, 100));
		}
	});
	const title = page.locator('h1, h2, h3, h4').filter({ hasText: heading }).first();
	await title.evaluate((el, d) => scrollTo(0, el.getBoundingClientRect().top + scrollY - d), above);
	await page.waitForTimeout(1500);
}

// Seasonal decorations would date the portfolio.
const hideSeasonal = '.promo-bar, .festive-santa-hat { display: none !important; }';

const only = process.argv.slice(2);

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });

await Promise.all(
	Object.entries(sites).flatMap(([id, url]) =>
		Object.entries(devices)
			.filter(([kind]) =>
				only.length ? only.includes(`${id}-${kind}`) : !manual.has(`${id}-${kind}`)
			)
			.map(async ([kind, { widths, ...device }]) => {
				const section = sections[`${id}-${kind}`];
				const context = await browser.newContext({
					...device,
					locale: 'it-IT',
					reducedMotion: section ? 'reduce' : 'no-preference'
				});
				const page = await context.newPage();
				try {
					await page.goto(url, { waitUntil: 'load', timeout: 45000 });
					await page.addStyleTag({ content: hideSeasonal });
					await page.waitForTimeout(3500);
					if (section) await goToSection(page, section);
					const png = await page.screenshot({ clip: section?.clip });
					for (const width of widths) {
						await sharp(png)
							.resize(width)
							.webp({ quality: 80 })
							.toFile(path.join(outDir, `${id}-${kind}-${width}.webp`));
					}
					console.log('ok', id, kind);
				} catch (err) {
					console.error('fail', id, kind, err.message);
					process.exitCode = 1;
				} finally {
					await context.close();
				}
			})
	)
);

await browser.close();
