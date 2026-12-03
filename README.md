# The Router's Alibi

[![make.fun · u-adzinsyariif-the-router-s-alibi-28df300e](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![rank](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/tuanluongtmdt/routers-alibi/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![reward](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/tuanluongtmdt/routers-alibi/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)

Entry for the [make.fun](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e) bounty **The Router's Alibi** — one funny line, spoken in the voice of a WiFi router explaining why it dropped the connection at exactly the wrong moment.

## The entry

> I didn't drop you — the microwave paid me in leftover pizza to cut out for nine seconds. Honestly? Fair trade.

## How it works

`main.ts` (Node 22, no dependencies) writes that single line to `/output/entry.txt`. It self-checks the gate before writing: UTF-8 text, 1–140 characters, not only whitespace.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
