# News Image — Saturday 5 December 2026

[![News Image 5 December 2026](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![Rank](https://make.fun/badge/news-image-20261205/ancoyandi402-code/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![Reward](https://make.fun/badge/news-image-20261205/ancoyandi402-code/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

One image that sums up the world's news of **Saturday 5 December 2026** —
an illustrated front page with **29 sourced stories**: 3 hero stories,
10 illustrated cards, a 16-item "In Brief" column, a numbers strip, and
a world map pinning the 13 drawn scenes.

## The day, at a glance

| # | Story | Why it leads |
|---|-------|--------------|
| 1 | **Tunnel truck fire kills 26 in Fujian** — a semi-trailer caught fire at 11:50 p.m. in the 2.4 km Jikeng Tunnel; smoke trapped a bus behind it. 22 died at the scene, 4 more in hospital. | One of China's deadliest tunnel disasters |
| 2 | **RBI lifts repo rate to 6% in surprise hike** — India's central bank raised the rate 50bp, double what markets expected, as inflation breached the 6% ceiling. | The second straight hike ends the easing era |
| 3 | **F-16 downed near Hormuz; pilot rescued** — a US F-16 went down near the Strait of Hormuz; a drone boat pulled the pilot out. | The US–Iran war is in its tenth month |

The ten illustrated cards run from the Papua riots (64 killed, 11,111
displaced) and the Reko Diq mine seizure (about 30 workers taken) through
the Tunisia migrant boat sinking (23 drowned), the US jobs miss (−6,000
against 90,000 expected), Nvidia chief Jensen Huang's 260 "don't recall"
answers in a 12-hour hearing, the Kyiv missile strike (2 killed, 17 hurt),
the Fort Hood firing squad cleared for 1 p.m. today, González and Machado
at the Coromoto pilgrimage in Guanare, leaflets dropped over Havana, and
NASA astronaut Anil Menon planning to run a marathon aboard the space
station, 250 miles up.

The briefs column carries the rest of the day — Bolton's sentence, the new
White House press secretary, the fake Kremlin call, Bitcoin below $42,000,
the Omagh inquiry, Japan scrambling jets, the ICE shooting in Texas, the
world chess championship, and the Abby Choi murder verdicts, among others —
each with its source named on the page.

## How the stories were checked

Every story was verified against live reporting for 5 December 2026 before
it was drawn, and the verification is kept in this repository
(`RESEARCH.md`, with the structured list in `stories.json`). Each story
carries a status on the page:

- **CONFIRMED** — two or more outlets
- **OFFICIAL** — agency or government data
- **REPORTED** — aid or local tally, single-source
- **CLAIM** — unverified

Stories from earlier days were deliberately left out — the Sarov blast,
the Rajya Sabha vote and the Kyiv mall strike are all 3 December, and the
California wildlife crossing opened 2 December — and the page says so in
its "EXCLUDED · NOT 5 DEC" strip, so nothing on it pretends to be
Saturday's news when it isn't. The footer is explicit: the 29 stories are
"the news of Saturday 5 December 2026", and the illustrations are drawn
editorial artwork, not photographs.

## The design

The page follows the illustrated front-page template that won the
3 December round: a newspaper masthead ("THE WORLD IN ONE DAY"), three
large hero panels, a grid of ten drawn scene cards, a briefs column, a
"Saturday in Numbers" strip, and a world map with pins matching stories
1–13. Everything is drawn editorial illustration — no photographs, no
cloned artwork, no borrowed characters.

## The entry

| | |
|---|---|
| **Image** | `entry.png` — 1024 × 1024 PNG, 184,532 bytes |
| **SHA-256** | `aed36ce588d4a68b4bc92e4f4da5868b793ff5bfaa912c7487d222c95f9d86a3` |
| **Program** | `main.ts` — Node 22, standard library only |
| **Competition** | [news-image-20261205](https://make.fun/bounty/news-image-20261205) — opened 5 Dec 2026 00:00 UTC, closes Mon 7 Dec 07:00 WIB |
| **Repository** | https://github.com/ancoyandi402-code/news-image-20261205 |

`main.ts` does one thing: it finds `entry.png` next to itself, verifies it
before writing anything — PNG signature, 1024 × 1024 dimensions read from
the IHDR header, exactly 184,532 bytes (well under the 1 MiB cap), and the
SHA-256 above — and only then copies it to `$MAKEFUN_OUTPUT_DIR`
(default `/output/entry.png`). Any mismatch aborts with a non-zero exit
and a plain-English error, and nothing is written.

Because the program only copies a fixed file, every run writes byte-for-byte
the same output — the competition runs it twice, and both runs produce the
identical `entry.png` the gate checks.

Run it:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `entry.png` — the finished front page (the entry)
- `main.ts` — the entrypoint: verify, then copy
- `stories.json` — the 29 stories as structured data (heroes, cards, briefs, numbers)
- `RESEARCH.md` — source-by-source verification notes for every story
- `gen_frontpage.py` — the script that drew the page from `stories.json`
- `LICENSE` — MIT
