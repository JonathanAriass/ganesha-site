---
title: Changelog
description: What changed in each Ganesha release.
---

Every release of Ganesha, newest first. Builds are on the
[Releases page](https://github.com/JonathanAriass/Ganesha/releases); with Homebrew, run
`brew upgrade --cask ganesha` to get the latest one.

## 1.1.2 — 9 December 2026

- **Port in the sidebar.** Each connection in the sidebar shows its port after the name, with
  the engine, host and port on hover — handy when several connections share a host.

## 1.1.1 — 2 December 2026

- **Add, duplicate and delete rows.** Pick rows from the new row-number gutter (Shift for a
  range, ⌘/Ctrl to add one), then duplicate or delete them, or add an empty row and fill it
  in. Everything is staged and written in one reviewed commit — see
  [Results & Editing](/results-editing/#add-duplicate-and-delete-rows).
- **Redesigned results toolbar** — view switch, filter, match options, row actions and export
  on one line.
- **Fixed:** the editor now suggests the columns of the table you are querying.

## 1.1.0 — 20 November 2026

- **New layout.** A two-zone sidebar lists every connection above the explorer for the active
  one; each pane has an environment bar with the connection, its mode and the run controls;
  tabs sit in one strip with an *All tabs / This connection* switch; the assistant and the
  tunnels share one dock on the right.
- **Import from DBeaver and MongoDB Compass**, from their export files or straight from the
  apps installed on the machine.
- **Environment label** per connection (PROD, STG, DEV…), shown as a text tag wherever the
  connection appears.
- **Tabbed connection form.**
- **Comfortable / Compact density** setting.
- **Faster MongoDB documents** — the document view only renders what is on screen.
- **Default row limit** setting (100) for the query written when you open a table or
  collection.

## 1.0.15 — 15 November 2026

- **Export and import connections**, with their groups. Passwords stay out of the file unless
  you opt in, and are then encrypted with a passphrase you choose.

## 1.0.14 — 26 August 2026

- **Connection groups and subgroups** on the dashboard, organised by drag-and-drop.

## 1.0.13 — 24 August 2026

- **Connections dashboard** — every connection as a card, reachable at any time from Home.
- **Connection picker menu** replacing the native dropdown.

## 1.0.12 — 20 August 2026

- **Focus Mode redesign** — a collapsible, resizable side panel (⌘B), one command bar that
  drives the focused tab, a status bar, and the assistant as a slide-in panel.

## 1.0.11 — 13 August 2026

- **Eight new themes** and a theme picker.
- **Refresh button** to re-run the current query.
- **Fixed:** the autocomplete list no longer clips single suggestions.

## 1.0.10 — 10 August 2026

- **Fixed:** SQL suggestions now appear as you type.

## 1.0.9 — 10 August 2026

- **Fixed:** the macOS app menu and About panel say Ganesha.

## 1.0.8 — 8 August 2026

- **First release signed and notarized by Apple** — the app opens with no security warning.

## 1.0.7 — 28 July 2026

- **Telescope inspector** for Laravel apps: browse requests, queries, exceptions, jobs and
  more, follow related entries, and watch new ones arrive live.
- **Crash-isolated AI engine**, downloaded on first use instead of shipped inside the app.

## 1.0.5 — 20 July 2026

- **`ganesha` terminal command** to open the app.

## 1.0.4 — 16 July 2026

- **Update banner** inside the app when a new version is out.

## 1.0.3 — 16 July 2026

- **Duplicate a connection.**
- **Resizable row inspector.**

## 1.0.2 — 15 July 2026

- **Load more rows on scroll.**
- **Search the whole result**, not only the loaded rows, with filter operators, per-column
  filters, highlighted matches and next/previous navigation.
- **Table info** tab — columns, indexes, foreign keys, constraints and size.
- **Edit JSON fields as a tree** in the row inspector.

## 1.0.1 — 6 July 2026

- **Fixed:** MongoDB connections to slow servers no longer time out after 10 seconds (now 30).

## 1.0.0 — 25 June 2026

First public release: PostgreSQL, MySQL, MariaDB and MongoDB connections with SSH tunnels and
read-only mode, Monaco query tabs with schema-aware autocomplete, split views with
drag-and-drop tabs, the virtualized results grid with in-place editing, the schema diagram,
AWS SSM tunnels, and the on-device AI assistant.
