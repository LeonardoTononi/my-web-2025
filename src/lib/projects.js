/**
 * @typedef {{
 *   id: string;
 *   url: string;
 *   name: string;
 *   group: 'own' | 'client';
 *   role?: { it: string; en: string };
 *   stack: string[];
 *   description: { it: string; en: string };
 * }} Project
 */

/**
 * In page order: his own companies first, then websites made for clients. Images live in /static/projects/{id}-{desktop|mobile}-{width}.webp
 * (see scripts/capture-project-shots.mjs) and stage colours in app.css (.s-{id}).
 * @type {Project[]}
 */
export const projects = [
	{
		id: 'hotel-vittoria',
		group: 'own',
		role: { it: 'Responsabile gestione, finanza e tecnologia', en: 'Manager, CFO and CTO' },
		url: 'https://hotelvittoriamaderno.it',
		name: 'Hotel Vittoria',
		stack: ['SvelteKit', 'Booking engine'],
		description: {
			it: 'Hotel 3 stelle a Toscolano Maderno, sul Lago di Garda. Il sito accompagna l’ospite dalla prima visita alla prenotazione diretta.',
			en: 'A 3-star hotel in Toscolano Maderno, on Lake Garda. The website takes guests from first visit to direct booking.'
		}
	},
	{
		id: 'borgo-antico',
		group: 'own',
		role: { it: 'Responsabile gestione, finanza e tecnologia', en: 'Manager, CFO and CTO' },
		url: 'https://borgoanticoapartments.com',
		name: 'Borgo Antico Apartments',
		stack: ['SvelteKit', 'Booking'],
		description: {
			it: 'Appartamenti vacanza sul Lago di Garda: alloggi rinnovati, piscina condivisa e giardino di ulivi, con un percorso chiaro per prenotare direttamente.',
			en: 'Holiday apartments on Lake Garda: renovated flats, a shared pool and an olive garden, with a clear path to book direct.'
		}
	},
	{
		id: 'camerio',
		group: 'own',
		role: { it: 'Fondatore', en: 'Founder' },
		url: 'https://www.camerio.it',
		name: 'Camerio',
		stack: ['Next.js'],
		description: {
			it: 'Il gestionale per hotel, B&B e appartamenti: calendario, portali, prezzi, messaggi e check-in in un unico posto. Lista d’attesa aperta per la stagione pilota 2027.',
			en: 'The management system for hotels, B&Bs and apartments: calendar, channels, pricing, messages and check-in in one place. Waitlist open for the 2027 pilot season.'
		}
	},
	{
		id: 'sitochefunziona',
		group: 'own',
		role: { it: 'Fondatore', en: 'Founder' },
		url: 'https://www.sitochefunziona.it',
		name: 'SitoCheFunziona',
		stack: ['Next.js'],
		description: {
			it: 'Siti per hotel, B&B e case vacanza. Si parte da un mockup gratuito.',
			en: 'Websites for hotels, B&Bs and holiday homes. It starts with a free mockup.'
		}
	},
	{
		id: 'santandrea',
		group: 'client',
		url: 'https://www.residencesantandrea.it',
		name: 'Residence Sant’Andrea',
		stack: ['Next.js'],
		description: {
			it: 'Appartamenti arredati in affitto annuale a Salò e Gardone Riviera. Sito in italiano, inglese e tedesco.',
			en: 'Furnished apartments for annual rent in Salò and Gardone Riviera. Website in Italian, English and German.'
		}
	},
	{
		id: 'bernardita',
		group: 'client',
		url: 'https://terapiaconbernardita.com',
		name: 'Terapia con Bernardita',
		stack: ['SvelteKit', 'Booking'],
		description: {
			it: 'Terapia online con la psicologa Bernardita García Celedón: prenotazione delle sedute, in spagnolo e in inglese.',
			en: 'Online therapy with psychologist Bernardita García Celedón: session booking, in Spanish and English.'
		}
	},
	{
		id: 'joaquina',
		group: 'client',
		url: 'https://joaquinatrainer.com',
		name: 'Joaquina Trainer',
		stack: ['SvelteKit'],
		description: {
			it: 'Personal trainer e health coach: pacchetti su misura, prezzi chiari e un modo diretto per iniziare.',
			en: 'Personal trainer and health coach: tailored packages, clear pricing and a direct way to start.'
		}
	}
];

/** @param {string} url */
export const domain = (url) => url.replace(/^https?:\/\/(www\.)?/, '');
