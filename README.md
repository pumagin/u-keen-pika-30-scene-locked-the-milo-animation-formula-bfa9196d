# Scene-Locked: The Milo Animation Formula

[![make.fun](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/competitions/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/pumagin/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/rank.svg)](https://make.fun/competitions/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/pumagin/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/reward.svg)](https://make.fun/competitions/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

A prompt formula that makes AI animation video of **Milo the Orange Cat and the Rain Lantern** hold character, sound and visual quality scene after scene — from the first rainy street to the lantern's glow.

## What it does

`main.ts` writes the formula to `entry.txt` (978 characters, inside the 1–1000 gate):

- **LOCK block** — a verbatim character/design/look token set repeated in every prompt: Milo's exact markings (orange tabby, cream chest, green eyes, pink nose, white left ear-tip, tail = 1/2 body, 3 forehead stripes), the lantern (round paper, amber `#FFB347`, star cutout, hum C4), and the look (16:9, 24fps, rain-blue palette, teal shadows, amber key light, film grain, shallow depth of field).
- **Prompt template** — `{LOCK} | Scene {n}: {action} | Cam: {shot} | SFX: {rain+paw+chime}`.
- **Scene-by-scene application** — 5 scenes: rainy street → alley puddle → lantern found → carry home → window glow.
- **Sound lock** — rain bed at −18 dB always, soft paw foley, chime motif C4–E4–G4 only when the lantern moves; no dialogue, no music swell.
- **Workflow + settings** — Runway Gen-4 / Kling 2.1, seed 42 locked, Milo reference sheet (front/side/3-4), cfg 6, 5 s clips, negative prompt, and a per-scene consistency checklist (coat, ear-tip, tail, lantern colour, rain level) with the fix rule: re-generate with the same seed + reference, never by editing text alone.

## Run

```sh
node main.ts
# writes out/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

Requires Node 22.18+ (runs TypeScript natively). No dependencies, no network.

## License

MIT — see [LICENSE](LICENSE).

---

Referral code: `z9221bm1`
