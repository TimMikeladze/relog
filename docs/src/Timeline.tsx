// Keep the chart and its d3 dependencies in one module.
import { barY, defineChart } from "@tanstack/charts";
import { Chart } from "@tanstack/charts/react";
import { scaleBand } from "@tanstack/charts/scales/band";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { tooltip } from "@tanstack/charts/tooltip";
import { clock, type Bucket } from "./sample";

export function Timeline({ buckets }: { buckets: Bucket[] }) {
	const x = (b: Bucket) => b.time;
	const normal = (b: Bucket) => b.info + b.debug;
	const throughWarnings = (b: Bucket) => normal(b) + b.warn;
	const definition = defineChart({
		margin: 0,
		marks: [
			barY(buckets, { x, y1: 0, y2: normal, fill: "#8898aa" }),
			barY(buckets, { x, y1: normal, y2: throughWarnings, fill: "#ffb05b" }),
			barY(buckets, {
				x,
				y1: throughWarnings,
				y2: (b) => throughWarnings(b) + b.error,
				fill: "#fa603b",
			}),
		],
		scales: {
			x: { scale: () => scaleBand().padding(0.24), axis: false },
			y: { scale: scaleLinear, axis: false },
		},
		tooltip: {
			use: tooltip,
			format: ({ datum: b }) =>
				`${clock(b.time).slice(0, 8)} · ${b.info} info · ${b.debug} debug · ${b.warn} warn · ${b.error} error`,
		},
	});
	return (
		<div className="timeline">
			<Chart
				definition={definition}
				height={72}
				ariaLabel="Sample log volume by level over ten minutes in five-second intervals"
			/>
			<div className="times">
				{[0, 2, 4, 6, 8, 10].map((min) => (
					<span key={min}>
						{clock(buckets[buckets.length - 1].time - (10 - min) * 60000).slice(0, 5)}
					</span>
				))}
			</div>
		</div>
	);
}
