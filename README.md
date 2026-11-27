# The World in One Page — Friday, 27 November 2026

[![news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/kuyang300/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/kuyang300/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

Entry for [news-image-20261127](https://make.fun/bounty/news-image-20261127):
sum up the world's news of Friday 27 November 2026 in one image.

## The image

A newspaper front page, drawn from scratch for this one day. The lead is
the biggest breaking story of the day: a drone strike in Kuwait killed two
Italian defence technicians; Kuwait says it intercepted an Iranian drone
and Iran denies any role. Around it, 50 dated stories across 10 sections:

- **Ukraine war** — Zelenskyy's warning of a new mass strike, ballistic
  missiles over Kyiv, Ukraine sinking a Russian warship off Libya.
- **Gaza & the Middle East** — Israeli strikes kill 10 in Gaza, a Hamas
  official among them; the Jazan refinery attack; 16 schoolchildren dead
  in Gaza this month.
- **Diplomacy** — Trump calls on Putin to pull back; EU split over a
  €45bn Ukraine loan; new US tariffs planned.
- **Economy & markets** — Black Friday ($12.9bn online forecast), the
  half-day NYSE session, Vietnam's race to finish a US trade deal.
- **Europe** — UK migration at its lowest since 1997, Depardieu to stand
  trial, bomb threats to German and Danish schools, Lille beating Bayern.
- **Asia** — Gukesh–Sindarov's marathon Game 3 draw, India v NZ 2nd Test,
  China sentencing an official to death for spying.
- **Americas** — the Thanksgiving storm, Macy's parade postponed, the
  Steelers releasing Aaron Rodgers, Musk's SpaceX shares pledge.
- **Sport** — Batumi's halted Europa League game, Bournemouth dreaming of
  the final, Barrett captaining the All Blacks.
- **Tech & science** — Claude turning artifacts into apps, a possible
  giant planet beyond Neptune, China's drones reshaping Asian militaries.
- **Climate & the world** — the UN's 47,000 women killed by relatives in
  2025, the Ibiza tanker capsizing, Australia's bushfire season.

Every story is dated 27 Nov 2026. Contested or unconfirmed claims are
labelled CLAIM, REPORTED or RUSSIA SAYS. Sources: NYT, BBC, Reuters, AP,
The Guardian, The Hindu.

## The program

`main.ts` (Node 22, standard library only) decodes `entry.b64.txt` — one
line of base64 holding the 1024×1024 JPEG — checks the JPEG magic bytes,
the end marker and the 1 MiB cap, and writes it to `/output/entry.png`.
The two grader runs are byte-identical by construction.

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
