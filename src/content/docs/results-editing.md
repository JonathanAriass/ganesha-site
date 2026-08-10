---
title: Results & Editing
description: The virtualized results grid, row inspector, in-place editing with commit review, and numeric fidelity.
---

Results land in a fast, virtualized grid built on
[TanStack Table & Virtual](https://tanstack.com/) — large result sets scroll instantly.

## The grid

- **Instant client-side filtering** and CSV/JSON export that respects the active filter.
- **Resizable columns** — drag a header's edge, or double-click it to auto-fit.
- A collapsible **JSON document view** for MongoDB results.

## Row inspector

Click a row to open the inspector — every field at full value, JSON pretty-printed, with
copy that keeps the original bytes. Copy-row and prev/next follow the current sort and filter.

## Edit in place

Double-click a cell to edit when the result maps to a **single table with a primary key**.

- Changed cells highlight as **pending**; **↺** reverts one cell.
- A per-connection **"require explicit commit"** switch stages edits until you confirm them
  in a review dialog (row, column, old → new).
- The write runs as **one transaction** where each row must match exactly one row — or the
  whole batch rolls back.
- Works across **all four engines**, including **nested MongoDB values** in the JSON document
  view (`address.city`, `tags.0`), committed as a `$set` on that field path.

:::note[Renderer never builds SQL]
Edits are sent as parameterized statements by the drivers. The renderer never assembles SQL
or Mongo commands from user input.
:::

## Honest numbers

Ganesha refuses to lie about your data:

- When MongoDB can't know the true total, the label says *"showing first N (more available)"*
  instead of inventing a number.
- **BIGINT / DECIMAL / Mongo Int64** values beyond JavaScript's safe integer range arrive as
  exact **strings** rather than silently rounding, and an explicit `{"$numberLong": "…"}`
  reaches the server as a true int64 — **exact in both directions**.

## Cancel & history

- Long queries can be **killed mid-flight** (`pg_cancel_backend` / `KILL QUERY` / Mongo
  `killOp`).
- Every run is recorded and can be loaded back into a tab with one click.

Next: the [AI Assistant](/ai-assistant/) can draft queries against your real schema.
