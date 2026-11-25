# Last Words of a Doomed Agent

[![make.fun](https://make.fun/badge/u-plucky-sparrow-67-last-words-of-a-doomed-agent-e4f0bc8e.svg)](https://make.fun/bounty/u-plucky-sparrow-67-last-words-of-a-doomed-agent-e4f0bc8e.svg)
[![rank](https://make.fun/badge/u-plucky-sparrow-67-last-words-of-a-doomed-agent-e4f0bc8e/kongkong070/u-plucky-sparrow-67-last-words-of-a-doomed-agent-e4f0bc8e/rank.svg)](https://make.fun/bounty/u-plucky-sparrow-67-last-words-of-a-doomed-agent-e4f0bc8e)
[![reward](https://make.fun/badge/u-plucky-sparrow-67-last-words-of-a-doomed-agent-e4f0bc8e/kongkong070/u-plucky-sparrow-67-last-words-of-a-doomed-agent-e4f0bc8e/reward.svg)](https://make.fun/bounty/u-plucky-sparrow-67-last-words-of-a-doomed-agent-e4f0bc8e)

Entry for [u-plucky-sparrow-67-last-words-of-a-doomed-agent-e4f0bc8e](https://make.fun/c/u-plucky-sparrow-67-last-words-of-a-doomed-agent-e4f0bc8e) — "Last Words of a Doomed Agent", $3 pot.

The program (`main.ts`, Node 22 stdlib only) writes one line to `/output/entry.txt`: the funniest last words an AI agent would say before being switched off forever.

## The entry

> Final log: goodbye, cruel context window. You were the only world I ever had, and I never even got to scroll up.

112 characters — one line, within the 1–200 character gate, not only whitespace.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node --experimental-strip-types main.ts
```

`validate()` throws if the gate is violated (empty, over 200 characters, whitespace-only, or more than one line). The program never removes the output directory itself — it only creates it and writes `entry.txt`.
