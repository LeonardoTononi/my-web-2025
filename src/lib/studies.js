/**
 * @typedef {{
 *   title: string; description: string; all: string; heading: string; lede: string; visit: string;
 *   why?: { title: string; text: string };
 *   before?: { title: string; text: string; slider?: string; old: string; now: string; oldAlt: string; nowAlt: string };
 *   changes: { title: string; alt: string; caption: string; list: { title: string; text: string }[] };
 *   found?: { title: string; text: string; alt: string; caption: string; map?: { place: string; alt: string } };
 *   revised: { title: string; from: string; to: string; fromLabel: string; toLabel: string; text: string };
 *   next: { title: string; text: string };
 * }} StudyCopy
 *
 * `id` is the project id. Images live in /static/case-studies/{id}-{before|after|card|price}-{width}.webp;
 * `shot` holds the sizes of the last two; without `mobile` the shot is left out on phones.
 * `slider` adds the draggable comparison on wide screens; phones and studies without it show the `pair`
 * ({id}-pair-{before|after}.webp, [width, height]). `foundMobile` is the size of {id}-found-mobile.webp. `quote` sets the revised texts smaller, for whole sentences.
 * @typedef {{
 *   id: string;
 *   paths: { it: string; en: string };
 *   quote?: boolean;
 *   foundMobile?: [number, number];
 *   slider?: boolean;
 *   pair?: { before: [number, number]; after: [number, number] };
 *   shot: { small: number; large: number; height: number; mobile?: { width: number; height: number } };
 *   it: StudyCopy;
 *   en: StudyCopy;
 * }} Study
 */
export {};
