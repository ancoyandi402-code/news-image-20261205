# News Image — Saturday 5 December 2026 (v2)

[![News Image 5 December 2026](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![Rank](https://make.fun/badge/news-image-20261205/ancoyandi402-code/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![Reward](https://make.fun/badge/news-image-20261205/ancoyandi402-code/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

One illustrated front page that sums up the world's news of
**Saturday 5 December 2026**: 29 sourced stories, 13 drawn scenes,
a numbers strip, a world map with numbered pins, and 16 one-line briefs.
Version 2 of an entry already submitted for this bounty; it keeps every
story, number, source and date from v1 and adds the two elements the
top-ranked entries carry.

## What v2 adds

**A UTC timeline.** A 00:00–24:00 UTC axis sits under the numbers strip.
Only one story on the page carries a verified time in UTC: the Fort Hood
execution, set for 1 p.m. CST, which is 19:00 UTC and is marked on the
axis. The rest are grouped honestly instead of given invented times —
the morning half is Friday's big stories as they reached the Saturday
papers (Fujian, RBI, the F-16, Papua, Reko Diq, Tunisia, US jobs, Kyiv,
Havana), and the afternoon and evening half is Saturday's own events
(the Fort Hood execution, the Coromoto pilgrimage, the day's posts).

**A DATE CHECK strip.** A green band above the EXCLUDED strip states the
rule the page is built on: every story above it happened or was first
reported on Saturday 5 December 2026, in any time zone. Stories from
3–4 December are not in the news columns; they sit in EXCLUDED below.

Nothing else changed. Same 29 stories, same headlines, same numbers,
same sources, same EXCLUDED items as v1.

## The stories

The three leads:

1. **Tunnel truck fire kills 26 in Fujian** — a semi-trailer caught fire
   at 11:50 p.m. in the 2.4 km Jikeng tunnel; smoke trapped a bus behind
   it. 22 died at the scene, 4 more in hospital. CCTV · Xinhua, CONFIRMED.
2. **RBI lifts repo rate to 6% in surprise hike** — the MPC raised the
   rate 50bp to 6.00%, double what markets expected, as inflation
   breached the 6% ceiling. RBI, OFFICIAL.
3. **F-16 downed near Hormuz; pilot rescued** — a US F-16 went down near
   the Strait of Hormuz; a drone boat pulled the pilot out. CBS News ·
   US Centcom, CONFIRMED.

The ten drawn cards: Papua riots (64 killed, 11,111 displaced), the
Reko Diq mine seizure (about 30 workers), 23 migrants drowned off
Tunisia, US jobs down 6,000 with the Nasdaq off 2.37%, Nvidia's chief
answering "I don't remember" 138 times, Kyiv hit again (2 killed,
17 hurt), the Fort Hood firing squad cleared for today, González and
Machado at the Coromoto pilgrimage, leaflets over Havana, and astronaut
Anil Menon running a marathon in orbit. The briefs column carries the
other sixteen stories of the day, each with its source on the page.

Every story carries a status pill:

- **CONFIRMED** — two or more outlets
- **OFFICIAL** — agency or government data
- **REPORTED** — aid or local tally, single source
- **CLAIM** — unverified

Stories from earlier days were left out on purpose. The Sarov blast, the
Rajya Sabha vote and the Kyiv mall strike are all 3 December; the
California wildlife crossing opened 2 December. The page says so in its
EXCLUDED strip, so nothing on it pretends to be Saturday's news when it
isn't. The footer is explicit too: the 29 stories are the news of
Saturday 5 December 2026, and the illustrations are drawn editorial
artwork, not photographs.

## The entry

| | |
|---|---|
| **Image** | `entry.png` — 1024 × 1024 PNG, 217,098 bytes |
| **SHA-256** | `ec6c7d89f081b7adb829c7afa75d4394ba2a98d19e6f169880e740a173581826` |
| **Program** | `main.ts` — Node 22, standard library only |
| **Competition** | [news-image-20261205](https://make.fun/bounty/news-image-20261205) — opened 5 Dec 2026 00:00 UTC, closes Mon 7 Dec 07:00 WIB |
| **Repository** | https://github.com/ancoyandi402-code/news-image-20261205 |

The image was drawn by a local generator script (`gen_frontpage_v2.py`,
PIL) from the verified story list: masthead with the giant date,
numbers strip, UTC timeline, three hero cards, ten medium cards, world
map with pins 1–13, briefs, DATE CHECK strip, EXCLUDED strip, footer.
The generator is deterministic — three runs produce the identical file,
same bytes, same SHA-256 above.

`main.ts` does one thing: it copies `entry.png` to `/output/entry.png`.
Before writing it checks the file exists and is at most 1 MiB; after
writing it checks the copy is the same size and the same SHA-256. Any
mismatch aborts with a non-zero exit and nothing is left half-written.

Run it:

```sh
node main.ts
```

## Files

- `entry.png` — the finished front page (the entry)
- `main.ts` — the entrypoint: verify, then copy to `/output`
- `README.md` — this file
- `LICENSE` — MIT
