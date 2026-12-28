// Needs playwright and sharp, which are not project dependencies:
//   pnpm dlx --package playwright --package sharp node scripts/capture-project-shots.mjs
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
const manual = new Set(['joaquina-mobile', 'joaquina-desktop']);

// Seasonal decorations would date the portfolio.
const hideSeasonal = '.promo-bar, .festive-santa-hat { display: none !important; }';

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });

await Promise.all(
	Object.entries(sites).flatMap(([id, url]) =>
		Object.entries(devices)
			.filter(([kind]) => !manual.has(`${id}-${kind}`))
			.map(async ([kind, { widths, ...device }]) => {
				const context = await browser.newContext({ ...device, locale: 'it-IT' });
				const page = await context.newPage();
				try {
					await page.goto(url, { waitUntil: 'load', timeout: 45000 });
					await page.addStyleTag({ content: hideSeasonal });
					await page.waitForTimeout(3500);
					const png = await page.screenshot();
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
