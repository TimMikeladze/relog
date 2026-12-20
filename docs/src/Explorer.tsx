import {
	ChevronDown,
	ChevronRight,
	ListFilter,
	Pause,
	Play,
	Search,
	SquareTerminal,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { clock, levels, sample } from "./sample";
import { Timeline } from "./Timeline";

export function Explorer() {
	const [tick, setTick] = useState(0);
	const [playing, setPlaying] = useState(
		() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
	);
	const [search, setSearch] = useState("");
	const [level, setLevel] = useState("");
	const [expanded, setExpanded] = useState<number | null>(null);
	const list = useRef<HTMLDivElement>(null);
	const { buckets, rows } = sample(tick, search, level);

	useEffect(() => {
		if (!playing) return;
		const interval = setInterval(() => {
			if (!document.hidden) setTick((t) => t + 1);
		}, 5000);
		return () => clearInterval(interval);
	}, [playing]);

	function resetRows() {
		setExpanded(null);
		list.current?.scrollTo(0, 0);
	}

	return (
		<section className="explorer" aria-labelledby="demo-title">
			<div className="toolbar">
				<h2 id="demo-title">
					<SquareTerminal size={20} />
					Sample logs
				</h2>
				<button
					className="live"
					onClick={() => {
						resetRows();
						setPlaying(!playing);
					}}
					aria-label={playing ? "Pause live demo" : "Resume demo"}
				>
					{playing ? (
						<>
							<i />
							Live demo
							<Pause size={13} />
						</>
					) : (
						<>
							<Play size={13} />
							Resume demo
						</>
					)}
				</button>
				<div className="controls">
					<label>
						<Search size={16} />
						<input
							type="search"
							placeholder="Try CARD_DECLINED"
							aria-label="Search sample logs"
							value={search}
							onChange={(event) => {
								resetRows();
								setSearch(event.target.value);
							}}
						/>
					</label>
					<label className="filter">
						<ListFilter size={16} />
						<select
							aria-label="Log level"
							value={level}
							onChange={(event) => {
								resetRows();
								setLevel(event.target.value);
							}}
						>
							<option value="">All levels</option>
							{levels.map((value) => (
								<option key={value} value={value}>
									{value.toUpperCase()}
								</option>
							))}
						</select>
						<ChevronDown size={14} />
					</label>
				</div>
			</div>
			<a href="#quickstart" className="skip-demo">
				Skip log entries
			</a>
			<Timeline buckets={buckets} />
			<div className="columns headings" aria-hidden="true">
				<span>Timestamp</span>
				<span>Level</span>
				<span>Service</span>
				<span>Message</span>
			</div>
			<div
				className="entries"
				ref={list}
				onFocus={() => setPlaying(false)}
				onScroll={(event) => {
					if (event.currentTarget.scrollTop > 0) setPlaying(false);
				}}
			>
				{rows.length === 0 && (
					<p role="status">
						No sample logs match these filters.{" "}
						<button
							onClick={() => {
								setLevel("");
								setSearch("");
							}}
						>
							Clear filters
						</button>
					</p>
				)}
				{rows.map((row) => {
					const open = expanded === row.time;
					return (
						<div key={row.time}>
							<button
								className="columns entry"
								aria-expanded={open}
								onClick={() => {
									setPlaying(false);
									setExpanded(open ? null : row.time);
								}}
							>
								<span className="time">{clock(row.time)}</span>
								<span className={`level ${row.level}`}>{row.level}</span>
								<span className="service">{row.service}</span>
								<span className="message">
									{row.message}
									{"duration_ms" in row.meta && <small>{row.meta.duration_ms}ms</small>}
								</span>
								<ChevronRight size={15} />
							</button>
							{open && <pre>{JSON.stringify(row.meta, null, 2)}</pre>}
						</div>
					);
				})}
			</div>
		</section>
	);
}
