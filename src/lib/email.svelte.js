// The address stays out of the HTML and is only put together in the browser,
// so simple spam crawlers do not find it. Until then links lead to the contacts.
const parts = ['leonardotononi', 'gmail.com'];

export const email = $state({ address: '', text: parts.join(' (at) '), href: '#contact' });

/** Call from onMount only: on the server it would write the address in the page. */
export function revealEmail() {
	email.address = email.text = parts.join('@');
	email.href = `mailto:${email.address}`;
}
