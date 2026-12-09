---
title: Connecting
description: Connect to PostgreSQL, MySQL, MariaDB and MongoDB — import from DBeaver and Compass, groups, SSH and SSM tunnels, and read-only mode.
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

## Environment label

Give a connection an optional **environment** — free text up to 12 characters, with PROD,
STG, DEV and LOCAL suggested. It shows as a tag in the sidebar, in the environment bar above
the editor and on the dashboard, always as text rather than color alone.

## The sidebar and the dashboard

- The **sidebar's top zone** lists every connection, one click away. Click selects one,
  double-click opens a query tab, right-click edits, duplicates or deletes it. **⌘B**
  collapses the sidebar to one badge per open connection.
- The **dashboard** (the Home button) shows every connection as a card, with a filter by
  name, host or engine.
- Organise connections into **groups and subgroups** by dragging cards on the dashboard; the
  sidebar follows the same grouping, and groups collapse.

## Import from DBeaver and MongoDB Compass

**Import…** (in the sidebar's **⋯** menu, or on the dashboard) reads:

- a **MongoDB Compass** connections export, with its passwords whether they are in the clear
  or protected by the export passphrase;
- **DBeaver's** `data-sources.json`, with user names, passwords and SSH tunnels taken from
  the `credentials-config.json` next to it. DBeaver folders become groups.

When DBeaver or Compass is installed on the machine, Import lists them and reads their saved
connections directly, with no file to look for. You choose whether passwords come along; they
go into the encrypted store. Entries Ganesha can't open — other engines, `mongodb+srv`
addresses — are listed and left out.

## Export and import your own connections

**Export…** writes the connections you pick, with their groups, to a `.ganesha-connections`
file; **Import…** adds them to another install. Passwords and SSH secrets stay out of the
file unless you opt in, in which case they are encrypted with a passphrase you choose
(AES-256-GCM). Importing never changes what you already have: connections you already have
are skipped and groups are matched by name.

## SSH tunnels & jump hosts

Reach a database that isn't directly exposed by tunneling through one or more SSH hops — a
jump-server chain such as **bastion → private host** — configured per connection.

- Each hop authenticates with a **private key** (plus optional passphrase) or a **password**.
- Those secrets are keychain-encrypted and write-only, just like database passwords.
- The tunnel is opened in the **main process**, and the database drivers connect through it
  unchanged — they never know a tunnel is there.

If a tunnel drops, Ganesha detects it, tears down the stale connection pool, and rebuilds it
on the next query.

## AWS SSM tunnels

For databases reached through **AWS Systems Manager** port forwarding, the **Tunnels** tab of
the right dock manages the sessions for you, using the AWS CLI installed on your machine.

- Pick the **profile**, sign in, and choose the **instance** from a searchable list.
- Set the remote port and the local port the tunnel listens on, then **Start** and **Stop**
  it from the list.
- Link a tunnel to a connection: if the tunnel is down when you connect, Ganesha offers to
  start it, and refreshes the schema once it is ready.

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
- The sidebar's explorer shows the active connection's schema as a tree, with a
  **Schema / Saved / History** switch; filter the tree with the substring search box (it
  matches object *or* schema names and highlights the hit).
- Sort the table list by number, name, or full text from the sort dropdown.
- **Duplicate** a connection from its right-click menu to start a new one from its settings.

Next: [Querying](/querying/) covers the editor and how queries run.
