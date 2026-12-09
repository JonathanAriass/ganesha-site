---
title: Getting Started
description: Install Ganesha and make your first database connection.
---

Ganesha is a desktop database client for **PostgreSQL, MySQL, MariaDB and MongoDB** — one
window with Monaco query tabs, a virtualized results grid, in-place editing, and an
on-device AI assistant. This page gets you installed and connected.

## Install

### Homebrew (macOS, Apple Silicon)

```sh
brew tap jonathanariass/tap
brew install --cask ganesha
```

The macOS build is **signed and notarized by Apple**, so it opens with no security
warnings. Update later with:

```sh
brew upgrade --cask ganesha
```

When a new version is out, Ganesha shows a banner inside the app; the
[Changelog](/changelog/) lists what each one brings. The cask also puts a `ganesha` command
on your PATH that opens the app from a terminal.

:::note[Homebrew 6.0+]
On Homebrew 6.0 and newer you'll be asked to confirm the third-party tap once:
`brew tap jonathanariass/tap` then `brew trust jonathanariass/tap`. On older Homebrew that
step doesn't exist and `brew install --cask jonathanariass/tap/ganesha` works on its own.
:::

### Direct download

Prefer not to use a package manager? Download the latest build from the
[**Releases**](https://github.com/JonathanAriass/Ganesha/releases/latest) page:

| Platform | Artifact |
|---|---|
| macOS (Apple Silicon) | `.zip` — unzip and drag `Ganesha.app` to Applications |
| Windows | `.exe` (NSIS installer) |
| Linux | `.AppImage` / `.deb` |

:::caution[Platform support]
The macOS build is the one exercised on every release. The Windows and Linux targets are
configured but largely untested — if you hit trouble,
[build from source](https://github.com/JonathanAriass/Ganesha#build-from-source), and
reports and PRs are very welcome.
:::

## Your first connection

1. Launch Ganesha and click **New connection** (the **+** at the top of the sidebar).
2. Choose the engine — PostgreSQL, MySQL, MariaDB or MongoDB.
3. Fill in host, port, user, password and database. Optionally give the connection a
   **color** and an **environment** label (PROD, STG, DEV…) so you can tell environments
   apart at a glance.
4. Click **Test** to verify, then **Save**.
5. In the sidebar's explorer, **double-click a table or collection** — Ganesha opens a query
   tab that runs itself and shows the first 100 rows in the grid.

Already have connections in **DBeaver** or **MongoDB Compass**? Skip the form and
[import them](/connecting/#import-from-dbeaver-and-mongodb-compass).

That's it. From here the [Querying](/querying/) and [Results & Editing](/results-editing/)
pages cover the editor and grid in depth.

:::tip[Point it at production, safely]
Mark a connection **read-only** and every query path is guarded twice — a statement guard
plus a server-side read-only transaction. See [Connecting](/connecting/#read-only-mode).
:::

## Settings

**⌘,** opens the settings:

- **Theme** — Midnight, Light and eight more built-in themes.
- **Density** — Comfortable (the default) or Compact.
- **Default row limit** — the limit written into the query when you open a table or
  collection (100 by default): `LIMIT` in SQL, `.limit()` in MongoDB.
- **Data directory** — move where Ganesha keeps its data; it is copied, never lost.

## Where to next

- [Connecting](/connecting/) — engines, import, groups, SSH and SSM tunnels, read-only mode
- [Querying](/querying/) — the editor, autocomplete and run modes
- [Results & Editing](/results-editing/) — the grid, filtering, editing and adding rows
- [AI Assistant](/ai-assistant/) — the on-device, schema-grounded chat
