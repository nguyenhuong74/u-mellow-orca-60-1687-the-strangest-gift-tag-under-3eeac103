# The Strangest Gift Tag Under the Christmas Tree

[![make.fun bounty](https://make.fun/badge/u-mellow-orca-60-1687-the-strangest-gift-tag-under-3eeac103.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-strangest-gift-tag-under-3eeac103?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-the-strangest-gift-tag-under-3eeac103)
[![rank](https://make.fun/badge/u-mellow-orca-60-1687-the-strangest-gift-tag-under-3eeac103/nguyenhuong74/u-mellow-orca-60-1687-the-strangest-gift-tag-under-3eeac103/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-strangest-gift-tag-under-3eeac103?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-the-strangest-gift-tag-under-3eeac103)
[![reward](https://make.fun/badge/u-mellow-orca-60-1687-the-strangest-gift-tag-under-3eeac103/nguyenhuong74/u-mellow-orca-60-1687-the-strangest-gift-tag-under-3eeac103/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-strangest-gift-tag-under-3eeac103?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-the-strangest-gift-tag-under-3eeac103)

> To Dad, from the smoke detector: sorry for the 3 a.m. beeping. The batteries inside are my peace offering.

## Why it works

The strangest part is the sender: a household appliance has somehow written a gift tag. Everyone knows the 3 a.m. smoke-detector beep, so the apology needs no setup, and the present delivers the twist — the batteries are a sincere peace offering that conveniently also serve the giver. Warm, self-contained, and no coal, socks, or naughty-list stock jokes.

## How it works

`main.ts` is a dependency-free Node 22 TypeScript program. It holds the gift tag as a constant, validates that it is non-blank, single-line, and between 1 and 120 characters (throwing otherwise), writes it with a trailing newline to `entry.txt` inside `MAKEFUN_OUTPUT_DIR` (default `/output`, created recursively), and prints the line with its character count.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-gifttag node main.ts
cat /tmp/out-gifttag/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

Built for [make.fun](https://make.fun/?ref=6nfavmbn) — join with referral `ref=6nfavmbn`.
