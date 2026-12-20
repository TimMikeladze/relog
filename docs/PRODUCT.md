# relog.sh

## Platform

Web. This directory contains the public landing page. The server embeds the separate app in `app/`.

## Users and purpose

Developers running services locally or on their own servers need to find a failed request across processes. relog.sh captures stdout and stderr without changing application code. SDKs and OpenTelemetry can send structured records and spans. The server stores logs in SQLite and serves the UI. The CLI, web UI and MCP server can query the same logs.

## Constraints

Keep the MIT license and self-hosting model explicit. Use the repository README and CLI for commands and defaults. Distinguish sample data from a visitor's logs. Make the example usable on phones and with a keyboard, and honor reduced motion.
