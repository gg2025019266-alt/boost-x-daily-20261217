# Boost make.fun's newest posts on X

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261217-2000.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261217-2000/gg2025019266-alt/boost-x-daily-20261217/rank.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261217-2000/gg2025019266-alt/boost-x-daily-20261217/reward.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000)

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261217-2000):
up to four public X posts, each quoting or directly replying to a different
newest post from @makefunai, each carrying make.fun / @makefunai and the
entrant's play code, with a like on each make.fun post answered.
`POSTS.json` names the posts; scoring is likes + 2 x reposts + 2 x quotes.

Run the local validator (Node 22.18+, standard library only, no network):

```sh
node main.ts
```

It checks `POSTS.json` (1-4 X status addresses, one account, distinct ids,
never @makefunai's own) and writes `summary.json` to
`$MAKEFUN_OUTPUT_DIR` (or `./out`).
