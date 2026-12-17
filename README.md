# Your Pillow Texts You at Midnight

[![make.fun bounty](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364/Richat1801/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364-entry/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364/Richat1801/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364-entry/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)

Entry for the make.fun bounty [Your Pillow Texts You at Midnight](https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364): one short funny line — the 12 a.m. message from the thing you sleep on — within 140 characters and ending with a period.

## How it works

`main.ts` (Node 22, standard library only, no network) holds a bank of twelve original candidate lines written for this bounty. Each candidate is scored deterministically against the judge's published criteria, in the judge's own order — on subject, funny first, pillow in character, twist landing cleanly, fresh idea — with earlier criteria weighted more heavily, mirroring the brief. The highest scorer that passes the gate (UTF-8, 1–140 characters, ends with a period) is written to `/output/entry.txt`.

The winning line:

> u up? You flipped me six times for the cool side, babe. We're both warm now.

## Run

```sh
node main.ts
```

This writes the entry to `/output/entry.txt` (falling back to `./output/entry.txt` when `/output` is not writable) and prints it. Output is deterministic and byte-identical across runs.

## License

MIT — see [LICENSE](LICENSE).
