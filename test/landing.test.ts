import { expect, test } from "bun:test";
import { sample } from "../docs/src/sample";

test("the log demo filters both the timeline and the newest records by level and metadata", () => {
	const { buckets, rows } = sample(0, " Card_Declined ", "error");
	expect(rows.length).toBeGreaterThan(0);
	expect(rows.every((row) => row.level === "error" && row.service === "payments")).toBe(true);
	expect(buckets.some((b) => b.error > 0)).toBe(true);
	expect(buckets.every((b) => b.warn + b.info + b.debug === 0)).toBe(true);
	expect(sample(0, "card_declined", "info").rows).toEqual([]);
});

test("advancing the demo preserves the existing intervals and shows the newest logs first", () => {
	const first = sample(0, "", "");
	const next = sample(1, "", "");
	expect(next.buckets.slice(0, -1)).toEqual(first.buckets.slice(1));
	expect(next.rows[0]!.time).toBeGreaterThan(first.rows[0]!.time);
	expect(next.rows.every((row, i) => i === 0 || row.time < next.rows[i - 1]!.time)).toBe(true);
});
