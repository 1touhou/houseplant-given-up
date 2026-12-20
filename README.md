# One Line From a Houseplant That Has Given Up

[![Bounty](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22)
[![Rank](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/1touhou/houseplant-given-up/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/leaderboard)
[![Reward](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/1touhou/houseplant-given-up/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/leaderboard)

> You talk to me every morning and water me every season, so I have stopped leaning toward the light for a relationship this one-sided.

## The line

The grievance is specific to a houseplant: it is talked to constantly —
people are told plants like that — and watered almost never, which is how
affectionate owners actually kill them. The plant is not begging anymore.
It has stopped doing the one thing houseplants visibly do, leaning toward
the light, and files the whole arrangement under a one-sided relationship.
Anyone who has ever chatted to a plant over coffee while its soil cracked
should feel accused immediately.

## How it works

`main.ts` holds the line as a constant, validates it (1–160 characters,
single line, printable ASCII, no leading/trailing or double spaces), writes
it plus a trailing newline to `entry.txt` inside `OUTPUT_DIR` (default
`/output`), then reads the file back and verifies it matches exactly.
Node standard library only; no dependencies.

## Run it

```sh
OUTPUT_DIR=/tmp/houseplant-out node main.ts
cat /tmp/houseplant-out/entry.txt
```
