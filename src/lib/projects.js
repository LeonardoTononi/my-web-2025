import { paths as hotelVittoria } from './hotel-vittoria.js';
import { paths as joaquina } from './joaquina.js';

/**
 * @typedef {{
 *   id: string;
 *   url: string;
 *   name: string;
 *   group: 'client' | 'family' | 'own';
 *   role?: { it: string; en: string };
 *   hook: { it: string; en: string };
 *   study?: { it: string; en: string };
 *   fromScratch?: boolean;
 *   section?: boolean;
 *   description: { it: string; en: string };
 * }} Project
 */

/**
 * In page order: websites made for clients, then for his family's two businesses, then the companies he founded. Images live in /static/projects/{id}-{desktop|section|mobile}-{width}.webp
 * (see scripts/capture-project-shots.mjs) and stage colours in app.css (.s-{id}).
 * `section`: the header already shows this home page, so the card shows an inner part of it.
 * @type {Project[]}
 */
export const projects = [
	{
		id: 'joaquina',
		group: 'client',
		url: 'https://joaquinatrainer.com',
		study: joaquina,
		fromScratch: true,
		name: 'Joaquina Trainer',
		hook: {
			it: 'I clienti la trovano anche su ChatGPT.',
			en: 'Clients find her on ChatGPT too.'
		},
		description: {
			it: 'Personal trainer a Barcellona. Prezzi chiari, e per iniziare basta un WhatsApp.',
			en: 'Personal trainer in Barcelona. Clear prices, and one WhatsApp to get started.'
		}
	},
	{
		id: 'bernardita',
		group: 'client',
		url: 'https://terapiaconbernardita.com',
		name: 'Terapia con Bernardita',
		hook: {
			it: 'La prima seduta si prenota online, senza telefonare.',
			en: 'Book the first session online, no phone call.'
		},
		description: {
			it: 'Terapia online in spagnolo e in inglese, con le tariffe già in chiaro.',
			en: 'Online therapy in Spanish and English, with fees shown upfront.'
		}
	},
	{
		id: 'santandrea',
		group: 'client',
		url: 'https://www.residencesantandrea.it',
		name: 'Residence Sant’Andrea',
		hook: {
			it: 'Sette appartamenti, sette pagine, tre lingue.',
			en: 'Seven apartments, seven pages, three languages.'
		},
		description: {
			it: 'Case arredate in affitto annuale a Salò e Gardone Riviera.',
			en: 'Furnished homes for annual rent in Salò and Gardone Riviera.'
		}
	},
	{
		id: 'hotel-vittoria',
		section: true,
		group: 'family',
		role: {
			it: 'Attività di famiglia: ne seguo gestione, finanza e tecnologia',
			en: 'Family business: I look after management, finance and technology'
		},
		url: 'https://hotelvittoriamaderno.it',
		study: hotelVittoria,
		name: 'Hotel Vittoria',
		hook: {
			it: 'Chi prenota dal sito paga meno che su Booking.',
			en: 'Book on the hotel’s website and pay less than on Booking.'
		},
		description: {
			it: 'In genere il 10% in meno, e il sito lo dice subito. Hotel 3 stelle a Toscolano Maderno, sul Lago di Garda.',
			en: 'Usually 10% less, and the website says so right away. A 3-star hotel in Toscolano Maderno, on Lake Garda.'
		}
	},
	{
		id: 'borgo-antico',
		section: true,
		group: 'family',
		role: {
			it: 'Attività di famiglia: ne seguo gestione, finanza e tecnologia',
			en: 'Family business: I look after management, finance and technology'
		},
		url: 'https://borgoanticoapartments.com',
		name: 'Borgo Antico Apartments',
		hook: {
			it: 'Cinque lingue. Zero commissioni ai portali.',
			en: 'Five languages. Zero portal commission.'
		},
		description: {
			it: 'Chi prenota dal sito tratta direttamente con noi. Undici appartamenti con piscina sul Lago di Garda, nello stesso parco dell’hotel.',
			en: 'Guests who book on the website deal directly with us. Eleven apartments with a pool on Lake Garda, in the same grounds as the hotel.'
		}
	},
	{
		id: 'camerio',
		group: 'own',
		role: { it: 'Fondatore', en: 'Founder' },
		url: 'https://www.camerio.it',
		name: 'Camerio',
		hook: {
			it: 'Ti consiglia il prezzo giusto per ogni camera. Da 25 € al mese.',
			en: 'It suggests the right price for every room. From €25 a month.'
		},
		description: {
			it: 'Gestionale per hotel, B&B e appartamenti. Un algoritmo intelligente legge la domanda e propone, tu decidi. Lista d’attesa per fine stagione 2027.',
			en: 'Management system for hotels, B&Bs and apartments. A smart algorithm reads demand and proposes, you decide. Waitlist for the end of the 2027 season.'
		}
	},
	{
		id: 'sitochefunziona',
		section: true,
		group: 'own',
		role: { it: 'Fondatore', en: 'Founder' },
		url: 'https://www.sitochefunziona.it',
		name: 'SitoCheFunziona',
		hook: {
			it: 'Ti dico cosa non va nel tuo sito. Gratis.',
			en: 'I tell you what’s wrong with your website. Free.'
		},
		description: {
			it: 'Siti per hotel, B&B e case vacanza. Parli sempre con me, dall’inizio alla fine.',
			en: 'Websites for hotels, B&Bs and holiday homes. You always deal with me, from start to finish.'
		}
	}
];

/** @param {string} url */
export const domain = (url) => url.replace(/^https?:\/\/(www\.)?/, '');
