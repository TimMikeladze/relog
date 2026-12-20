import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Check, Copy } from "lucide-react";
import { Explorer } from "./Explorer";
import stack from "./stack.svg";

const repo = "https://github.com/TimMikeladze/relog";
const docs = repo + "/blob/main/docs/reference.md";
const start = "bunx relog.sh start";

function Brand() {
	return (
		<a className="brand" href="/">
			<img src="/favicon.svg" width="34" height="34" alt="" />
			relog.sh
		</a>
	);
}

function Header() {
	return (
		<header>
			<div className="wrap bar">
				<Brand />
				<nav aria-label="Main">
					<a className="how" href="#quickstart">
						Quick start
					</a>
					<a href={docs}>Reference</a>
					<a href={repo} aria-label="GitHub">
						<GitHubIcon />
						<span>GitHub</span>
					</a>
					<a className="button black" href="https://app.relog.sh">
						Open app <ArrowUpRight size={17} />
					</a>
				</nav>
			</div>
		</header>
	);
}

function Command({ text, sql = false }: { text: string; sql?: boolean }) {
	const [status, setStatus] = useState("");
	const code = useRef<HTMLElement>(null);
	useEffect(() => {
		if (!status) return;
		const timer = setTimeout(() => setStatus(""), 2200);
		return () => clearTimeout(timer);
	}, [status]);

	async function copy() {
		try {
			await navigator.clipboard.writeText(text);
			setStatus("Copied");
		} catch {
			if (code.current) window.getSelection()?.selectAllChildren(code.current);
			setStatus("Select and copy manually");
		}
	}

	return (
		<div className="command">
			{!sql && <span aria-hidden="true">$</span>}
			<code ref={code}>{text}</code>
			<button onClick={copy} aria-label={`Copy ${text}`} title="Copy command">
				{status === "Copied" ? <Check size={18} /> : <Copy size={17} />}
			</button>
			<span role="status">{status}</span>
		</div>
	);
}

function Hero() {
	return (
		<section className="hero">
			<div className="intro">
				<h1>
					Search your logs
					<br />
					with SQLite<span>.</span>
				</h1>
				<p>
					Run your app through relog.sh to save stdout and stderr in SQLite. Watch new logs arrive
					in your browser and query them on your own server.
				</p>
				<div className="actions">
					<a className="button start" href="#quickstart">
						Run locally <ArrowDown size={18} />
					</a>
					<Command text={start} />
				</div>
			</div>
			<img className="stack" src={stack} width="600" height="420" alt="" />
		</section>
	);
}

const steps = [
	{
		title: "Start relog.sh",
		description: (
			<>
				Run this with <a href="https://bun.sh">Bun</a> and leave the terminal open. The server
				creates <code>~/.relog/relog.db</code> and opens{" "}
				<a href="http://localhost:3485">localhost:3485</a>.
			</>
		),
		command: start,
	},
	{
		title: "Log a failed payment",
		description: (
			<>
				In a second terminal, send one error. Open the new row in Explore to see the order ID and
				the decline code.
			</>
		),
		command: `bunx relog.sh send --service payments --level error --message "Payment failed" --meta '{"order_id":"abc","code":"CARD_DECLINED"}'`,
	},
	{
		title: "Count errors by service",
		description: (
			<>
				Paste this into Query. On a fresh database you’ll see one error for <code>payments</code>.
			</>
		),
		query:
			"SELECT service, COUNT(*) AS errors\nFROM logs\nWHERE level = 'error'\nGROUP BY service\nORDER BY errors DESC",
	},
	{
		title: "Capture your own logs",
		description: (
			<>
				Replace <code>bun run dev</code> with your app’s startup command. You’ll still see its
				output in the terminal. Use the <a href={docs + "#cli"}>CLI</a> to follow logs from several
				processes at once.
			</>
		),
		command: "bunx relog.sh -- bun run dev",
	},
];

function QuickStart() {
	return (
		<section id="quickstart" tabIndex={-1}>
			<div>
				<h2>Log your first error</h2>
				<p>
					The sample logs above run in your browser. These commands write to a SQLite database on
					your machine.
				</p>
				<a className="guide" href={repo + "#quick-start"}>
					See the terminal examples <ArrowUpRight size={17} />
				</a>
			</div>
			<ol>
				{steps.map((step) => (
					<li key={step.title}>
						<h3>{step.title}</h3>
						<p>{step.description}</p>
						<Command text={step.command ?? step.query} sql={!!step.query} />
					</li>
				))}
			</ol>
		</section>
	);
}

const questions = [
	[
		"How does relog.sh recognize errors?",
		<>
			The <a href={docs + "#wrapping-any-command"}>command wrapper</a> reads the level from JSON
			logs and recognizes text like <code>[ERROR]</code>. For lines without a level, it treats
			stdout as info and stderr as warn.
		</>,
	],
	[
		"How do I add an order ID to a log?",
		<>
			Pass it as metadata with the <a href={docs + "#client-sdk"}>TypeScript</a> or{" "}
			<a href={docs + "#python-client"}>Python</a> client. For example,{" "}
			<code>{'log.info("Order created", { order_id: "abc" })'}</code> stores the ID alongside the
			message.
		</>,
	],
	[
		"Where did a request spend its time?",
		<>
			Send spans over <a href={docs + "#opentelemetry-otlp"}>OTLP/JSON</a> or include trace and span
			IDs in your logs. Open Traces to compare span durations across services and read the logs for
			each span.
		</>,
	],
	[
		"How can my editor look up a failed request?",
		<>
			Set <code>bunx relog.sh mcp</code> as the command in your editor’s{" "}
			<a href={docs + "#mcp-server"}>MCP configuration</a>. Ask your agent to find the latest
			payment error and return the order ID.
		</>,
	],
	[
		"How long are logs kept?",
		<>
			The server removes logs older than 30 days by default. It can remove them sooner if the
			database grows past 500 MB. You can{" "}
			<a href={docs + "#auto-prune--archival"}>change both limits or archive logs to S3</a> before
			removal.
		</>,
	],
	[
		"How do I share a server with my team?",
		<>
			Mount persistent storage for <code>~/.relog</code> and configure API keys before allowing
			network access. Give applications ingest keys and teammates read keys. See the{" "}
			<a href={docs + "#deploy"}>Docker and Fly.io examples</a>.
		</>,
	],
] as const;

function App() {
	return (
		<>
			<Header />
			<main className="wrap">
				<Hero />
				<div id="demo">
					<h2>Find a failed payment</h2>
					<p>
						Search the sample logs for <code>CARD_DECLINED</code>. Open a result to see which order
						failed.
					</p>
					<Explorer />
				</div>
				<QuickStart />
				<section className="faq">
					<h2>Using relog.sh</h2>
					<div>
						{questions.map(([title, answer]) => (
							<details key={title}>
								<summary>{title}</summary>
								<p>{answer}</p>
							</details>
						))}
					</div>
				</section>
			</main>
			<footer>
				<div className="wrap bar">
					<Brand />
					<nav aria-label="Footer">
						<a href={repo + "/blob/main/LICENSE"}>MIT license</a>
						<a href="https://www.npmjs.com/package/relog.sh">npm</a>
						<a href={repo}>GitHub</a>
						<a href="https://linesofcode.dev">Lines of Code</a>
					</nav>
				</div>
			</footer>
		</>
	);
}

export default App;

function GitHubIcon() {
	return (
		<svg width="18" height="18" aria-hidden="true" viewBox="0 0 16 16" fill="currentColor">
			<path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
		</svg>
	);
}
