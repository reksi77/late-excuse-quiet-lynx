# Late Excuse, Quiet Lynx

[![make.fun · u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/reksi77/late-excuse-quiet-lynx/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/reksi77/late-excuse-quiet-lynx/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)

Entry for make.fun's ["One Line: The Funniest Excuse for Being Late to Work"](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf) bounty.

## The line

> At 7:50 I ironed one shirt, burned it, held a small funeral, then chose the wrinkled survivor.

Why it works: a timestamp and a single shirt make the setup concrete, then
the excuse escalates past plausibility — a funeral for laundry — before the
payoff lands on the last word. Anyone who has scorched a shirt minutes
before leaving recognizes the wrinkled survivor; it is also harmless enough
to actually tell a boss. At 94 bytes it stays tight, with no word after the
punchline — inside the 1–140 character gate with room to spare.

## Run

```sh
bun main.ts          # or: node main.ts (Node >= 22 strips types natively)
```

Writes the line to `/output/entry.txt` (override with `ENTRY_PATH` for local
testing). The program guards the gate itself: 1–140 characters, single line,
not whitespace-only, and refuses to write anything outside it.

## License

MIT — see [LICENSE](LICENSE).
