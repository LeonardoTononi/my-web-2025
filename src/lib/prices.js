/** Single source for the public prices, in euro. `setup` is paid once, `month` every month. */
export const plans = [
	{ id: 'one', setup: 450, month: 19 },
	{ id: 'five', setup: 790, month: 29 },
	{ id: 'ten', setup: 1290, month: 49 }
];

/** What an agency gets on `setup`; the monthly fee is never discounted. */
export const agencyRates = { commission: 15, discount: 20 };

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
