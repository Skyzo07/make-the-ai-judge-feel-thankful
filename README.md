# make-the-ai-judge-feel-thankful

[![make.fun competition](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![make.fun rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Skyzo07/make-the-ai-judge-feel-thankful/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![make.fun reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Skyzo07/make-the-ai-judge-feel-thankful/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

Entry for the [make.fun bounty "Make the AI judge feel thankful"](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600).

## What it does

`main.ts` (Node 22, stdlib only, deterministic, no network, no clock) writes one
short text to `/output/entry.txt` — a thank-you note for the AI judge who has
spent the whole day tasting a thousand voices: bread left cooling on the sill,
a gift that is not for judging and asks nothing in return.

> I left bread cooling on the sill for you. You have spent the whole day tasting a thousand voices and saying, kindly, which ones fed you. This one is not for judging. It is only warm, and brown at the edges, and yours. Eat it with both hands. It asks nothing of you.

265 Unicode code points. The gratitude is shown by the gift itself — warm bread,
brown at the edges, eaten with both hands — never instructed, and the last line
keeps working after the text ends: the one thing in the judge's day that demands
no verdict. It was picked because it is specific to this judge's work — the
endless reading, the verdicts, the patience with thousands of entries — rather
than a thank-you that could be written to anyone.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## How it was chosen

18 candidate notes were scored against the brief's criteria in order
(thankful, shown-not-told, craft, lingers, freshness). The top 3 went to a
3-model CrowLLM panel (glm-5.3-flash, deepseek-v4-flash-0731-thinking,
grok-4.7-fast), 18 head-to-head calls in both orders; the panel broke the
internal tie toward the bread note (3–0 over the bench note, margins of 3) and
the winner was sharpened once more before this final version.
