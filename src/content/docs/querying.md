---
title: Querying
description: Query tabs, schema-aware autocomplete, run modes, saved queries and the Telescope inspector.
---

Ganesha's editor is [Monaco](https://microsoft.github.io/monaco-editor/) — the engine behind
VS Code — tuned per database with custom Midnight and Daylight themes.

## Query tabs

- **Per-engine language** — SQL for the relational engines, mongosh-style JavaScript for
  MongoDB, each with local language workers.
- **State that survives** — a tab's text, results and running query persist as you switch
  tabs, and the open tabs themselves survive an app restart (text only; nothing re-runs on
  launch).
- **Organize them** — double-click a tab to rename it; right-click for close actions (close
  others / to the right / to the left / all). Tabs sit in one strip with an
  **All tabs / This connection** switch, so with several servers open you can see everything
  or just the active connection's tabs.
- **Split the view** — drag a tab onto the editor body, or use the Split button, to work in
  two panes side by side; drag tabs to reorder them or move them across.

## The environment bar

Under the tab strip, each pane names its **connection**, its **mode** ("Read-only — writes are
blocked" or "Edits stage until you commit") and its **host**, and carries the run controls:
Refresh, Save, Run all, Run and Cancel.

## Schema-aware autocomplete

Autocomplete knows your schema, not just SQL keywords:

- **SQL** — tables and views, database/schema names, and the in-scope `FROM`/`JOIN` tables'
  columns (unqualified inside a `WHERE`, or after `alias.` / `table.`).
- **MongoDB** — collections after `db.`, document fields inside a method's argument, database
  names inside `getSiblingDB("…")`, and operation snippets after `db.coll.`.

## Run exactly what you mean

| Chord | What runs |
|---|---|
| **⌘↵** | The selection if there is one → else the statement under the cursor → else the whole tab |
| **⇧⌘↵** | *All* statements top-to-bottom as individual queries, with per-statement collapsible results, stopping at the first error |

## Saved queries & history

- Save a query with the **Save** button in the environment bar and it lives in the sidebar's
  **Saved** view and the ⌘K palette, **per connection**. Click one to open it in a fresh tab
  and run it.
- Every run is recorded — success or failure — and can be loaded back into a tab with one
  click from the sidebar's **History** view.

## Table info and schema diagram

- **Table info** opens a tab with a table's columns, indexes, foreign keys, constraints and
  size.
- The **schema diagram** draws the tables of a connection and the relationships between
  them, with pan and zoom.

## MongoDB input modes

Two ways to talk to Mongo, both parsed by a restricted AST evaluator (**no code execution**):

```js
// mongosh shell syntax
db.users.find({ active: true }).sort({ createdAt: -1 }).limit(5)
```

```json
// raw EJSON command
{ "find": "users", "filter": { "active": true }, "limit": 5 }
```

## Telescope inspector

Connect to a Laravel app's database with [Telescope](https://laravel.com/docs/telescope)
installed and a **telescope button** (also in the ⌘K palette) opens a built-in inspector.

- Browse every entry type — requests, queries, exceptions, jobs, mail, logs and more — in a
  virtualized list with per-type detail panes (request headers/payload/response, SQL +
  bindings, collapsible stack traces with vendor frames folded away).
- **Text search** across all content, a **tag filter**, and a **Related** tab that follows a
  request's child entries.
- New entries **stream in live** — a "*N* new entries" banner surfaces them without moving
  your scroll.

:::note[Strictly read-only]
Telescope inspection uses only parameterized `SELECT`s inside a server-side read-only
transaction. The renderer never builds SQL, and Telescope tables are never editable.
Auto-detected from the `telescope_entries` table (MySQL/MariaDB).
:::

Next: [Results & Editing](/results-editing/) covers what happens after a query runs.
