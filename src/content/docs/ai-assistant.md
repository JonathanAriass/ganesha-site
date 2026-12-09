---
title: AI Assistant
description: An on-device, schema-grounded AI assistant that drafts queries against your real tables — no data leaves the app.
---

Ganesha has a built-in chat assistant, in the dock on the right, that runs **entirely on
your machine**. It's powered by
a GGUF model you download and run locally via
[node-llama-cpp](https://node-llama-cpp.withcat.ai/) — **no data ever leaves the app**.

## Grounded in your schema

The assistant is grounded with the **active connection's schema**, so it recommends queries
against your real tables — not generic examples. One click drops a suggestion straight into a
new query tab, ready to run.

## Linked-repo context (optional)

Point a connection at a local **code repository** and the assistant pulls the relevant files
— ORM models, migrations, entities — into its context for the tables you're asking about. So
suggestions match your app's real relationships and conventions, not just the bare schema.

- Retrieval is **question-driven**: it matches your message and the open query against the
  connection's known tables.
- It's **bounded and local** — a small **📎 context** line shows exactly which files were read.
- PHP/Laravel naming is tuned (`users` ↔ `User.php` ↔ `…_create_users_table.php`), with a
  generic fallback for other stacks.

## Managing models

- Pick from **curated models** in-app, or paste any Hugging Face `hf:` URI.
- The **model manager** downloads and tracks models with a progress bar.
- Conversations are **saved per connection**.

## Built to never break the app

:::tip[Crash-isolated by design]
The inference engine runs in a **separate, crash-isolated process** — a native model or
inference fault can never take down Ganesha. The engine's small native binaries are
**downloaded on first use** rather than shipped inside the app, which keeps the distributed
bundle lean and lets it stay signed and notarized.
:::

The assistant is entirely optional — everything else in Ganesha works without ever
downloading a model.
