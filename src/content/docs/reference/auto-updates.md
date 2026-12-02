---
title: Auto-updates
description: How Lopload checks for, verifies, and installs updates.
---

Lopload checks GitHub Releases for a new version:

- on startup, and
- at most every 24 hours while the app stays open.

When an update is available, a non-intrusive banner appears at the top of
the app. It's a two-step flow, and you're always in control:

1. **Update** — downloads and stages the new version in the background,
   with a progress bar. It won't interrupt anything you're doing.
2. **Restart now** — relaunches into the staged version when you choose.

It's never a forced or silent update. If you have transfers in flight, the
banner warns you that restarting will interrupt them.

## Portable builds

The Windows portable `.exe` does not use the bundled updater. When running the
portable build, Lopload skips periodic update checks and hides the auto-update
settings toggle. Download a newer portable release manually from the
[releases page](https://github.com/baronunread/lopload/releases/latest) when you
want to update.

## Signature verification

Updates are signed with a [minisign](https://jedisct1.github.io/minisign/)
keypair and verified before install. The public key ships in the app's
`src-tauri/tauri.conf.json`; there is no paid code-signing certificate
involved.

## Running a fork?

Tagged release builds sign updater artifacts with a private key held in the
main repo's CI secrets, so a fork needs its own keypair. The one-time setup
(generating a keypair, updating the updater config, adding CI secrets) is
documented in the
[README](https://github.com/baronunread/lopload#auto-updates).
