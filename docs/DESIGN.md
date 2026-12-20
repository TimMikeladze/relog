---
name: relog.sh
description: Landing page and sample log explorer
colors:
  paper: "#faf9f5"
  ink: "#191917"
  muted: "#555550"
  line: "#dcdcd5"
  orange: "#fa5519"
  start: "#ff601f"
  command: "#f4f3ee"
  explorer: "#151619"
  field: "#202125"
  info: "#80b9ff"
  warn: "#ffbe65"
  error: "#ff8277"
  debug: "#bdabff"
typography:
  display:
    fontFamily: "Geist, sans-serif"
    fontSize: "clamp(51px, 5.64vw, 73px)"
    fontWeight: 660
    lineHeight: 1.045
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, sans-serif"
    fontSize: "clamp(31px, 3vw, 40px)"
    fontWeight: 620
    lineHeight: 1.15
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Geist, sans-serif"
    fontSize: "16px"
    lineHeight: 1.6
  command:
    fontFamily: "Geist Mono, monospace"
    fontSize: "14px"
  entry:
    fontFamily: "Geist Mono, monospace"
    fontSize: "13px"
rounded:
  level: "4px"
  field: "7px"
  action: "8px"
  explorer: "15px"
spacing:
  icon: "8px"
  command: "12px"
  toolbar: "24px"
  section: "90px"
components:
  start:
    backgroundColor: "{colors.start}"
    rounded: "{rounded.action}"
    padding: "0 21px"
  open-app:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.action}"
    padding: "10px 16px"
  command:
    backgroundColor: "{colors.command}"
    typography: "{typography.command}"
    rounded: "{rounded.action}"
  search:
    backgroundColor: "{colors.field}"
    rounded: "{rounded.field}"
    height: "36px"
  level:
    rounded: "{rounded.level}"
    padding: "0 7px"
  explorer:
    backgroundColor: "{colors.explorer}"
    rounded: "{rounded.explorer}"
---

# relog.sh

## Overview

The exploded server diagram shows where the logs go. A dark, interactive sample sits below it on warm white paper.

## Colors

Use orange for the storage layer, headline period and focus outlines. Get started uses a brighter orange. Pair each log level with its uppercase name.

## Layout

Center the page at `min(1136px, 89%)`. Split the introduction 52/48 and keep the heading on two lines. At 740px and below, stack the diagram under the commands and move log messages to a second line. At 385px and below, give each action its own row.

## Elevation & Depth

Only the explorer casts a shadow. Separate the header, questions and footer with thin rules.

## Components

Keep the copy button outside the selectable command. Wrap long SQL and expanded JSON. Pause the sample on row focus or scroll, and start paused when reduced motion is enabled.
