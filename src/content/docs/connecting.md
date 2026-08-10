---
title: Connecting
description: Connect to PostgreSQL, MySQL, MariaDB and MongoDB — including SSH tunnels and read-only mode.
---

Ganesha connects to the four databases people actually reach for, and treats your
credentials as secrets from the moment you type them.

## Four engines, one app

Create, test, edit and **color-code** connections for:

- **PostgreSQL**
- **MySQL**
- **MariaDB**
- **MongoDB**

Passwords are encrypted with the OS keychain (Electron `safeStorage`) and are
**write-only**: no IPC channel can read a stored password back into the UI. The color you
assign a connection follows it through the sidebar and tabs, so production and staging never
blur together.

## SSH tunnels & jump hosts

Reach a database that isn't directly exposed by tunneling through one or more SSH hops — a
jump-server chain such as **bastion → private host** — configured per connection.

- Each hop authenticates with a **private key** (plus optional passphrase) or a **password**.
- Those secrets are keychain-encrypted and write-only, just like database passwords.
- The tunnel is opened in the **main process**, and the database drivers connect through it
  unchanged — they never know a tunnel is there.

If a tunnel drops, Ganesha detects it, tears down the stale connection pool, and rebuilds it
on the next query.

## Read-only mode

Mark a connection **read-only** and every write path is blocked — twice:

- **SQL** is statement-guarded (writes and DDL are rejected, including `SELECT … INTO`) and
  runs inside a server-side `READ ONLY` transaction.
- **MongoDB** commands pass an allow-list that also blocks `$out` and `$merge` aggregations.

This double guard is why you can point Ganesha at a production database and explore freely.

## MongoDB tips

- Leave a Mongo connection's **database blank** to browse *all* databases, Compass-style.
- Query with either raw EJSON commands (`{ "find": "users", … }`) or mongosh shell syntax
  (`db.users.find({…}).sort({…}).limit(5)`) — see [Querying](/querying/#mongodb-input-modes).

## Managing connections

- Everything is reachable from the **⌘K palette** — jump straight to a connection by name.
- The sidebar shows each connection's schema as a tree; filter it with the substring search
  box (it matches object *or* schema names and highlights the hit).
- Sort the table list by number, name, or full text from the sort dropdown.

Next: [Querying](/querying/) covers the editor and how queries run.
