// Draws static/lake.svg: lines parallel to the shore of Lake Garda, used as a mask for the page backgrounds.
// They follow the distance from the shore; they are not depths. Outline: Natural Earth 1:10m lakes (public domain).
// Needs d3-contour, which is not a project dependency:
//   pnpm dlx --package d3-contour node scripts/draw-lake-lines.mjs
import { contours } from 'd3-contour';
import { writeFileSync } from 'fs';

/** Longitude and latitude, clockwise from the north */
const shore = [
	[10.8551, 45.8956],
	[10.8678, 45.8797],
	[10.8698, 45.8603],
	[10.8628, 45.8376],
	[10.8481, 45.8135],
	[10.7845, 45.7434],
	[10.7762, 45.7316],
	[10.7624, 45.721],
	[10.72, 45.6704],
	[10.7109, 45.6522],
	[10.692, 45.5974],
	[10.6897, 45.5759],
	[10.7109, 45.5809],
	[10.7129, 45.5653],
	[10.7253, 45.5285],
	[10.7312, 45.5182],
	[10.7182, 45.4823],
	[10.7124, 45.4741],
	[10.7056, 45.4588],
	[10.7041, 45.4538],
	[10.7009, 45.4493],
	[10.6932, 45.4511],
	[10.68, 45.4573],
	[10.6558, 45.4594],
	[10.6305, 45.467],
	[10.612, 45.4814],
	[10.6084, 45.5044],
	[10.6026, 45.4811],
	[10.5831, 45.472],
	[10.5593, 45.4744],
	[10.539, 45.4841],
	[10.5466, 45.4909],
	[10.5384, 45.4947],
	[10.5304, 45.497],
	[10.5213, 45.4982],
	[10.5116, 45.4982],
	[10.5116, 45.5044],
	[10.5163, 45.5047],
	[10.5193, 45.5065],
	[10.5216, 45.5091],
	[10.5675, 45.5406],
	[10.5737, 45.5491],
	[10.5675, 45.5615],
	[10.5575, 45.5724],
	[10.5555, 45.5812],
	[10.5737, 45.5871],
	[10.5678, 45.5986],
	[10.5569, 45.6057],
	[10.5422, 45.6086],
	[10.5254, 45.608],
	[10.5911, 45.6354],
	[10.6029, 45.6422],
	[10.6282, 45.6628],
	[10.7144, 45.7172],
	[10.7294, 45.7302],
	[10.7636, 45.787],
	[10.783, 45.7999],
	[10.7877, 45.8064],
	[10.8239, 45.8438],
	[10.8316, 45.8567],
	[10.8357, 45.8709],
	[10.8419, 45.8847],
	[10.8551, 45.8956]
];

const width = 1600;
const height = 1100;
const length = 880; // the lake from north to south, in units of the drawing
const turn = (-68 * Math.PI) / 180; // lying down, to follow a wide screen
const cell = 5;

const lat = shore.map((p) => p[1]);
const lon = shore.map((p) => p[0]);
const midLat = (Math.min(...lat) + Math.max(...lat)) / 2;
const midLon = (Math.min(...lon) + Math.max(...lon)) / 2;
const scale = length / (Math.max(...lat) - Math.min(...lat));
const squeeze = Math.cos((midLat * Math.PI) / 180);
const points = shore.map(([x, y]) => {
	const px = (x - midLon) * squeeze * scale;
	const py = (midLat - y) * scale;
	return [
		width / 2 + px * Math.cos(turn) - py * Math.sin(turn),
		height / 2 + px * Math.sin(turn) + py * Math.cos(turn)
	];
});

/** Distance from the shore: positive on the water, negative on land */
function distance(x, y) {
	let best = Infinity;
	let inside = false;
	for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
		const [ax, ay] = points[j];
		const [bx, by] = points[i];
		const dx = bx - ax;
		const dy = by - ay;
		const len = dx * dx + dy * dy;
		const t = len ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / len)) : 0;
		best = Math.min(best, Math.hypot(x - ax - t * dx, y - ay - t * dy));
		if (ay > y !== by > y && x < (dx * (y - ay)) / dy + ax) inside = !inside;
	}
	return inside ? best : -best;
}

const cols = width / cell + 3;
const rows = height / cell + 3;
let field = Float64Array.from({ length: cols * rows }, (_, i) =>
	distance(((i % cols) - 1) * cell, (Math.floor(i / cols) - 1) * cell)
);
// Two passes of a small blur round the corners of the outline
for (let pass = 0; pass < 2; pass++) {
	field = field.map((v, i) => {
		const x = i % cols;
		const y = Math.floor(i / cols);
		if (!x || !y || x === cols - 1 || y === rows - 1) return v;
		return (2 * v + field[i - 1] + field[i + 1] + field[i - cols] + field[i + cols]) / 6;
	});
}

const levels = [];
for (let d = -800; d < 0; d += 20) levels.push(d);
for (let d = 0; d < 140; d += 13) levels.push(d);

/** A smooth path through every few points of a ring; pieces along the frame are left out. */
function trace(ring) {
	const step = 12;
	const pts = ring.map(([x, y]) => [(x - 1.5) * cell, (y - 1.5) * cell]);
	const edge = ([x, y]) =>
		x <= -cell / 2 || y <= -cell / 2 || x >= width + cell / 2 || y >= height + cell / 2;
	const start = pts.findIndex(edge);
	const closed = start < 0;
	const turned = closed ? pts.slice(0, -1) : [...pts.slice(start, -1), ...pts.slice(0, start)];
	const lines = [];
	let line = [];
	for (const p of turned) {
		if (edge(p)) {
			if (line.length > 3) lines.push(line);
			line = [];
		} else line.push(p);
	}
	if (line.length > 3) lines.push(line);
	return lines
		.map((l) => {
			const k = l.filter((_, i) => i % step === 0 || (!closed && i === l.length - 1));
			if (k.length < 3) return '';
			const at = (i) =>
				closed ? k[(i + k.length) % k.length] : k[Math.max(0, Math.min(k.length - 1, i))];
			const n = (v) => Math.round(v);
			let d = 'M' + n(k[0][0]) + ' ' + n(k[0][1]);
			for (let i = 0; i < k.length - (closed ? 0 : 1); i++) {
				const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
				d +=
					'C' +
					[
						b[0] + (c[0] - a[0]) / 6,
						b[1] + (c[1] - a[1]) / 6,
						c[0] - (e[0] - b[0]) / 6,
						c[1] - (e[1] - b[1]) / 6,
						c[0],
						c[1]
					]
						.map(n)
						.join(' ');
			}
			return d + (closed ? 'Z' : '');
		})
		.join('');
}

const paths = contours()
	.size([cols, rows])
	.thresholds(levels)(field)
	.map((level) => {
		const d = level.coordinates.flat().map(trace).join('');
		return d && `<path d="${d}"${level.value === 0 ? ' stroke-width="2.6"' : ''}/>`;
	})
	.join('');

writeFileSync(
	new URL('../static/lake.svg', import.meta.url),
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" fill="none" stroke="#000" stroke-width="1.3">${paths}</svg>
`
);
