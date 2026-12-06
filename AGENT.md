# AGENT.md — Your Job in 2027: The Sharpest Line

Entry for make.fun bounty `u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287`
($2 winner-take-all, closes 2026-12-06T21:05:00Z).

## The entry

`main.ts` writes a single 116-character sentence to `/output/entry.txt`:

> By 2027 the AI will write every line of code and leave developers maintaining the legacy code it wrote last Tuesday.

The roast is pinned to one insider detail of software work — legacy code —
with the twist that AI output becomes legacy within days ("last Tuesday").
One sentence, one beat, punch in the last two words.

## How to run it

```sh
node main.ts
```

Node 22+ runs the TypeScript directly. The program self-checks the gate
(1–140 characters, one sentence), clears only the contents of `/output`
(never the directory itself), writes `/output/entry.txt`, and is fully
deterministic — two runs produce byte-identical output.
