const examples = [
	[
		"info",
		"api",
		"GET /api/users  200 OK",
		{ method: "GET", path: "/api/users", status: 200, duration_ms: 12 },
	],
	["info", "auth", "User signed in", { user_id: "u_42", method: "oauth" }],
	["warn", "database", "Slow query on orders", { table: "orders", duration_ms: 1240 }],
	["info", "worker", "Email delivery complete", { job: "send_receipt", duration_ms: 86 }],
	[
		"error",
		"payments",
		"Payment failed: card declined",
		{ order_id: "abc", code: "CARD_DECLINED" },
	],
	["debug", "cache", "Cache hit for user profile", { key: "user:u_42", ttl: 300 }],
	[
		"info",
		"api",
		"POST /api/orders  201 Created",
		{ method: "POST", path: "/api/orders", status: 201, duration_ms: 38 },
	],
	["info", "worker", "Processed invoice batch", { job: "invoice_generate", count: 24 }],
	[
		"info",
		"api",
		"GET /health  200 OK",
		{ method: "GET", path: "/health", status: 200, duration_ms: 2 },
	],
	["warn", "database", "Connection pool near capacity", { active: 48, limit: 50 }],
	["info", "auth", "Session token refreshed", { user_id: "u_88", method: "jwt" }],
	["debug", "cache", "Cache miss for dashboard", { key: "dashboard:u_42" }],
	["error", "worker", "Webhook delivery timed out", { attempt: 2, duration_ms: 5000 }],
	[
		"info",
		"api",
		"GET /api/projects  200 OK",
		{ method: "GET", path: "/api/projects", status: 200, duration_ms: 11 },
	],
] as const;

export const levels = ["info", "warn", "error", "debug"] as const;
export type Level = (typeof levels)[number];
export type Bucket = Record<Level, number> & { time: number };

export function clock(time: number) {
	return new Date(time).toISOString().slice(11, 23);
}

// Each five-second interval has the same records when it shifts left on the timeline.
export function sample(tick: number, search: string, level: string) {
	const needle = search.trim().toLowerCase();
	const matching = examples.map(
		([severity, service, message, meta]) =>
			(!level || level === severity) &&
			JSON.stringify([severity, service, message, meta]).toLowerCase().includes(needle),
	);
	const buckets: Bucket[] = [];
	const rows = [];
	for (let offset = 0; offset < 120; offset++) {
		const index = tick - offset;
		const time = Date.UTC(2026, 0, 1, 14, 32, 0) + index * 5000;
		const bucket: Bucket = { time, debug: 0, info: 0, warn: 0, error: 0 };
		const peak = Math.pow(Math.cos(index * 0.087 + 1), 8);
		const count = Math.floor(
			3 + 6 * Math.abs(Math.sin(index * 37)) + (3 + 16 * peak) * (1 + Math.sin(index * 9) * 0.45),
		);
		for (let i = 0; i < count; i++) {
			const id = (((i - index) % examples.length) + examples.length) % examples.length;
			if (!matching[id]) continue;
			const [severity, service, message, meta] = examples[id]!;
			bucket[severity]++;
			if (rows.length < 50)
				rows.push({
					time: time - Math.round(((i + 0.35) * 5000) / count),
					level: severity,
					service,
					message,
					meta,
				});
		}
		buckets.push(bucket);
	}
	return { buckets: buckets.reverse(), rows };
}
