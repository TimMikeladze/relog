import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Check, Copy } from "lucide-react";
import { Explorer } from "./Explorer";
import stack from "./stack.svg";

const repo = "https://github.com/TimMikeladze/relog";
const docs = repo + "#readme";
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
						How it works
					</a>
					<a href={docs}>Docs</a>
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
					All your logs in
					<br />
					one SQLite file<span>.</span>
				</h1>
				<p>
					relog.sh is an open-source, self-hosted log server. Capture output from any app without
					changing its code. Search logs live or query them with SQL.
				</p>
				<div className="actions">
					<a className="button start" href="#quickstart">
						Get started <ArrowDown size={18} />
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
		title: "Start the server",
		description: (
			<>
				Run this with <a href="https://bun.sh">Bun</a>. The server creates the database and opens
				the log explorer at <code>localhost:3485</code>.
			</>
		),
		command: start,
	},
	{
		title: "Capture your app’s output",
		description: (
			<>
				In another terminal, replace <code>bun run dev</code> with your usual command. relog.sh
				sends stdout and stderr to the server and still prints both in your terminal.
			</>
		),
		command: "bunx relog.sh -- bun run dev",
	},
	{
		title: "Find errors by service",
		description: (
			<>
				Run this in the Query tab to count errors for each service. You can also search and tail
				logs from the <a href={repo + "#cli"}>CLI</a>.
			</>
		),
		query: "SELECT service, COUNT(*) AS errors\nFROM logs\nWHERE level = 'error'\nGROUP BY service",
	},
];

function QuickStart() {
	return (
		<section id="quickstart" tabIndex={-1}>
			<div>
				<h2>Run it locally</h2>
				<p>One process runs the server and the web UI. SQLite stores the logs on your machine.</p>
				<a className="guide" href={repo + "#quick-start"}>
					Read the quick start <ArrowUpRight size={17} />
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
		"Can I send structured logs?",
		<>
			Use the <a href={repo + "#client-sdk"}>TypeScript</a> or{" "}
			<a href={repo + "#python-client"}>Python</a> client to attach fields like a user ID or request
			duration. If you already use <a href={repo + "#opentelemetry-otlp"}>OpenTelemetry</a>, send
			logs and traces to the server over OTLP/JSON.
		</>,
	],
	[
		"How do I follow a request across services?",
		<>
			Pass the same <code>trace_id</code> between services. Open Traces in the{" "}
			<a href={repo + "#the-web-ui"}>web UI</a> to see the timing of each span and the logs it
			produced.
		</>,
	],
	[
		"Can my coding agent search logs?",
		<>
			Yes. Connect your editor to the <a href={repo + "#mcp-server"}>MCP server</a> with{" "}
			<code>bunx relog.sh mcp</code>. Your agent can search for an error, look up its trace and run
			read-only SQL.
		</>,
	],
	[
		"What happens when the database grows?",
		<>
			By default, relog.sh prunes old records based on a 30-day age limit and a 500 MB size limit.
			You can <a href={repo + "#auto-prune--archival"}>change the limits or archive to S3</a> before
			pruning.
		</>,
	],
	[
		"What do I need to run it in production?",
		<>
			Run the server with persistent storage for the SQLite file. Set API keys for ingest, read and
			admin access before exposing it to the network. See the{" "}
			<a href={repo + "#deploy"}>deployment guide</a> for Docker and Fly.io examples.
		</>,
	],
] as const;

function App() {
	return (
		<>
			<Header />
			<main className="wrap">
				<Hero />
				<Explorer />
				<QuickStart />
				<section className="faq">
					<h2>Common questions</h2>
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
