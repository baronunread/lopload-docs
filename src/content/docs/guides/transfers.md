---
title: Transfers & verification
description: How Lopload verifies every upload and surfaces failures.
---

## Verified uploads

Every file is checked after transfer: Lopload compares the local MD5 hash
against the server's ETag. A network hiccup that truncates a transfer can
never produce a false "done" — if the check fails, the transfer is marked
failed.

## Sticky failures

Failed transfers stay visible until you act on them. There is no
auto-dismiss and no silent retry: you decide whether to retry or discard,
and nothing disappears behind your back.

## Progress

Transfers show live progress in the file list, and Lopload can notify you
via system notifications when long transfers finish.
