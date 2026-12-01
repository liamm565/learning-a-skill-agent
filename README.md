# Learning a skill

The learning path. It reads a finished piece of work as a named problem with a before and an after, and returns that pair when the topic matches.

Part of [Little Works](https://little-works.com). This repository is a small sample of that product. It is not the production service.

## Run the sample

Node.js 22 or newer. From this directory:

```
npm run demo
```

No install. The demo uses one made-up porch-rail example.

You should see the problem, the before line, the after line, then `none` for a topic that is not in the sample.

## Files

- `src/outcomes.ts` — look up one topic and return its before and after text.
- `src/demo.ts` — runs a hit and a miss.
