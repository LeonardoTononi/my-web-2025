/**
 * Single source for the public prices, in euro: pages, email drafts and structured data read them here.
 * `setup` is paid once, `month` every month.
 */
export const plans = [
	{ id: 'one', setup: 199, month: 19 },
	{ id: 'five', setup: 790, month: 29 },
	{ id: 'ten', setup: 1290, month: 49 }
];

const feature = 150;

/** `extra` is added to the plan's setup. Names and reasons are in pricing.js, in the same order. */
export const activities = [
	{ plan: 'one', extra: 0 },
	{ plan: 'one', extra: feature },
	{ plan: 'five', extra: 0 },
	{ plan: 'five', extra: 0 },
	{ plan: 'five', extra: 0 },
	{ plan: 'five', extra: 0 },
	{ plan: 'ten', extra: 0 },
	{ plan: 'ten', extra: 0 }
];

/** Same order as `extras` in pricing.js. `from` marks a starting price. */
export const extras = [
	{ price: 90 },
	{ price: 150 },
	{ price: 250 },
	{ price: feature },
	{ price: 120 },
	{ price: 60 },
	{ price: 50, from: true }
];

export const shop = { setup: 2490, month: 69 };

/** Paying a year in advance costs 11 months. */
export const yearly = (/** @type {number} */ month) => month * 11;

/** What an agency earns on `setup` when it introduces a client, in percent. */
export const agencyCommission = 15;

/** @param {number} amount @param {number} rate */
export const percent = (amount, rate) => Math.round(amount * rate) / 100;

/** @param {number} amount @param {import('./content.js').Lang} lang */
export function euro(amount, lang) {
	const digits = Number.isInteger(amount) ? 0 : 2;
	const number = new Intl.NumberFormat(lang === 'it' ? 'it-IT' : 'en-GB', {
		// Italian leaves four-digit numbers ungrouped by default: 1290 instead of 1.290
		useGrouping: 'always',
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	}).format(amount);
	return lang === 'it' ? `${number}\u00a0€` : `€${number}`;
}
