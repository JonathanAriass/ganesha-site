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

1. Launch Ganesha and click **New connection**.
2. Choose the engine — PostgreSQL, MySQL, MariaDB or MongoDB.
3. Fill in host, port, user, password and database. Optionally give the connection a
   **color** so you can tell environments apart at a glance.
4. Click **Test** to verify, then **Save**.
5. In the sidebar, **double-click a table or collection** — Ganesha opens a query tab that
   runs itself and shows the rows in the grid.

That's it. From here the [Querying](/querying/) and [Results & Editing](/results-editing/)
pages cover the editor and grid in depth.

:::tip[Point it at production, safely]
Mark a connection **read-only** and every query path is guarded twice — a statement guard
plus a server-side read-only transaction. See [Connecting](/connecting/#read-only-mode).
:::

## Where to next

- [Connecting](/connecting/) — engines, SSH tunnels, read-only mode
- [Querying](/querying/) — the editor, autocomplete and run modes
- [Results & Editing](/results-editing/) — the grid, the row inspector, editing in place
- [AI Assistant](/ai-assistant/) — the on-device, schema-grounded chat
