[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![make.fun bounty](https://img.shields.io/badge/make.fun-news--image--20261128-blue)](https://make.fun/bounty/news-image-20261128)

# WORLD NEWS — Saturday, 28 November 2026

A newspaper front page summing up the world news of **Saturday, 28 November
2026** in one image. The program (`main.ts`, Node 22, standard library only)
copies `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`) and
checks the copy is a whole PNG/JPEG within the gate limits (1024×1024,
≤ 1 MiB). It runs twice and writes identical bytes.

## What the image shows

Four illustrated panels, each a story verified for 28 November 2026 (see
`../RESEARCH.md` for sources):

1. **School blast in Afghanistan** — An explosion at a mining-explosives depot
   beside a school in Asadabad, Kunar province, killed 10 people — most of
   them students — and hurt about 110.
2. **Taiwan votes** — In local elections across 22 cities and counties, the
   opposition Kuomintang held Taipei and New Taipei while the ruling party
   gained seats, its best result in a decade.
3. **Victoria turns** — Labor lost the Victorian state election after 12 years
   in power; Liberal leader Jess Wilson will become the state's first woman to
   win the premiership at an election.
4. **Drone war record** — Russia says its air defences downed 1,246 Ukrainian
   drones overnight, a record claim; Kyiv proposed a Black Sea ceasefire to let
   food exports flow.

The drone figure is attributed to Russia ("Russia says…") and the ceasefire is
labelled as Kyiv's proposal — claims, not settled fact.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
