---
title: Results & Editing
description: The virtualized results grid, filtering, the row inspector, editing cells and adding, duplicating or deleting rows with commit review.
---

Results land in a fast, virtualized grid built on
[TanStack Table & Virtual](https://tanstack.com/) — large result sets scroll instantly.

## The grid

- **More rows load as you scroll**, so a large result opens at once.
- **Resizable columns** — drag a header's edge, or double-click it to auto-fit.
- **Readable dates** — SQL date, time and timestamp columns show day-first.
- A collapsible **JSON document view** for MongoDB results; only the documents on screen are
  rendered, so long lists stay quick.
- **CSV / JSON export** that respects the active filter.

## Filter the result

The filter box in the results toolbar searches the **whole result**, not only the rows loaded
so far. Matches are highlighted, with next / previous navigation.

| You type | It keeps rows that… |
|---|---|
| `paid` | contain "paid" in any column |
| `paid madrid` | contain both terms |
| `paid OR pending` | contain either term |
| `-refunded` | don't contain "refunded" |
| `"new york"` | contain the exact phrase |
| `status:paid` | contain "paid" in the `status` column |
| `total>100`, `total<=50` | compare a column (`=`, `!=`, `>`, `<`, `>=`, `<=`) |

Three toggles next to the box switch on **match case**, **whole word** and **regular
expression**. The columns button shows a filter row under the headers, with one box per
column.

## Row inspector

Click a row to open the inspector — every field at full value, JSON pretty-printed, with
copy that keeps the original bytes. Copy-row and prev/next follow the current sort and filter.
The inspector is resizable, and JSON fields can be edited as a tree, so they stay JSON
rather than turning into a string.

## Edit in place

Double-click a cell to edit when the result maps to a **single table with a primary key**.

- Changed cells highlight as **pending**; **↺** reverts one cell.
- A per-connection **"require explicit commit"** switch stages edits until you confirm them
  in a review dialog (row, column, old → new). **⌘S** opens that review.
- The write runs as **one transaction** where each row must match exactly one row — or the
  whole batch rolls back.
- Works across **all four engines**, including **nested MongoDB values** in the JSON document
  view (`address.city`, `tags.0`), committed as a `$set` on that field path.

## Add, duplicate and delete rows

In the table view of an editable result, a narrow **row-number column** selects rows: click
for one, **Shift**-click for a range, **⌘/Ctrl**-click to add or remove one.

- **+ Row** adds an empty row at the top of the grid. Cells you leave untouched show
  `default` and are not sent, so the database fills in its own default or id. Click a cell to
  type; **Tab** moves to the next one.
- **Duplicate** (or **⌘D**) creates new rows from the selected ones, copying every value
  except the primary key. In MongoDB the whole document is copied without its `_id`.
- **Delete** (or **⌫**) strikes the selected rows through; select them again and the same
  button **restores** them.

Nothing is written yet. A bar under the grid counts what is pending, and the review dialog
lists rows to delete, values to change and rows to add before you confirm. Row changes always
wait for that confirmation, even on connections that write cell edits immediately. After the
commit the query runs again, so the grid shows the real ids and defaults.

On PostgreSQL, MySQL and MariaDB the whole commit is **one transaction**: if a delete doesn't
match exactly one row, nothing is applied. MongoDB applies the changes one by one, so a
failure part-way reports how much was written.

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
