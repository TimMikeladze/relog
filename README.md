# relog.sh

relog.sh captures stdout and stderr from a command and stores each line in SQLite. You can search the logs in your browser, follow them in a terminal or run SQL against the same database. The server runs on Bun and serves the web UI.

[Try the sample logs](https://relog.sh/#demo) · [Read the reference](docs/reference.md) · [Deploy with Docker](docs/reference.md#docker)

## Quick start

Start the server with [Bun](https://bun.sh).

```sh
bunx relog.sh start
```

Leave it running. The server opens [Explore](http://localhost:3485) and writes logs to `~/.relog/relog.db`. Pass `--no-open` to skip opening the browser.

In another terminal, send a failed payment with an order ID.

```sh
bunx relog.sh send --service payments --level error --message "Payment failed" --meta '{"order_id":"abc","code":"CARD_DECLINED"}'
```

Open the row in Explore to see the order ID and decline code. To find the same error from the terminal, run

```sh
bunx relog.sh search --service payments --level error
```

![Explore showing log levels over time and the records that match the current filters](screenshots/explore.png)

## Capture your app’s output

Put your usual startup command after `--`. For example, run these in separate terminals to collect logs from an API and a worker.

```sh
bunx relog.sh --service api -- bun run dev
```

```sh
bunx relog.sh --service worker -- python worker.py
```

Both processes still print to their terminals. For JSON lines, relog.sh reads the level and message and keeps additional fields as metadata. For plain text, it recognizes prefixes like `[ERROR]`. See [how relog.sh detects log levels](docs/reference.md#wrapping-any-command).

To watch errors from both processes as they arrive, run

```sh
bunx relog.sh tail --level error
```

## Query the logs

Paste this into **Query** to count errors by service.

```sql
SELECT service, COUNT(*) AS errors
FROM logs
WHERE level = 'error'
GROUP BY service
ORDER BY errors DESC
```

On a new database with just the sample payment, the query returns one row.

| service  | errors |
| -------- | -----: |
| payments |      1 |

You can also [query a database file](docs/reference.md#relogsh-query) directly when the server is stopped.

```sh
bunx relog.sh query --db ~/.relog/relog.db --sql "SELECT COUNT(*) FROM logs"
```

## Send structured logs

Install the TypeScript client to attach fields to individual records.

```sh
bun add relog.sh
```

```ts
import { createLogger } from "relog.sh/client";

const log = createLogger({ url: "http://localhost:3485", service: "payments" });
log.error("Payment failed", { order_id: "abc", code: "CARD_DECLINED" });
await log.flush();
```

The client batches records. Call `flush()` before a short script exits. For a request handler, use a [wide event](docs/reference.md#wide-events) to collect fields as the request runs and write one record when it finishes.

| If you use         | Start here                                                                             |
| ------------------ | -------------------------------------------------------------------------------------- |
| Python             | [Install the Python client and send a record](docs/reference.md#python-client)         |
| Next.js            | [Capture server logs and forward browser errors](docs/reference.md#nextjs-integration) |
| Browser JavaScript | [Send errors through a proxy](docs/reference.md#browser-logging)                       |
| OpenTelemetry      | [Export logs and spans over OTLP/JSON](docs/reference.md#opentelemetry-otlp)           |
| An HTTP client     | [Post records to the HTTP API](docs/reference.md#http-api)                             |

## Follow a request across services

Pass the same `trace_id` between services and give each span its own `span_id`. Open **Traces** to see where the request spent its time. Select a span to inspect the logs it produced.

![Traces showing the duration and nesting of spans across services](screenshots/traces.png)

[Inspect a log record](screenshots/log-detail.png) · [View the SQL editor](screenshots/query.png) · [Run the OpenTelemetry example](examples/otel/)

## Save a query as a dashboard

Use the error count query as a table on a [dashboard](docs/reference.md#dashboards). Add a variable to reuse the same query for different services.

![Dashboard with log volume, error rate and throughput](screenshots/dashboard.png)

For website traffic, start the server with `--analytics` and add the [tracking script](docs/reference.md#web-analytics) to your site. Pageviews and events go into the same database, so you can [compare traffic with errors](docs/reference.md#joining-traffic-against-errors).

[View the analytics dashboard](screenshots/analytics.png)

## Connect an MCP client

Configure your editor to launch the [MCP server](docs/reference.md#mcp-server) over stdio.

```sh
bunx relog.sh mcp
```

With the log server running, ask your agent to find the latest error from `payments` and report the order ID.

## Run your own server

Mount persistent storage for `~/.relog`. The directory holds the SQLite file and saved dashboard settings. Configure [API keys](docs/reference.md#relogsh-start) before exposing the server to the network.

By default, relog.sh prunes records older than 30 days and removes older records when the database exceeds 500 MB. Set `--max-age-days` and `--max-db-size` to change those limits. Configure [S3 archival](docs/reference.md#auto-prune--archival) to save records as Parquet before pruning.

[Docker and Fly.io](docs/reference.md#deploy) · [Standalone binary](docs/reference.md#standalone-binary) · [Environment variables](docs/reference.md#environment-variables) · [CLI](docs/reference.md#cli)

## Development

```sh
bun run setup
bun run dev
```

This starts the server, a sample log generator, the web UI and the landing page. See [development commands](docs/reference.md#development) and [contributing](CONTRIBUTING.md).

## License

[MIT](LICENSE)
