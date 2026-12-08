import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve, isAbsolute } from "node:path";

const ROOT = new URL(".", import.meta.url).pathname;
const env = process.env.MAKEFUN_OUTPUT_DIR;
const OUT_DIR = !env ? join(ROOT, "out") : isAbsolute(env) ? env : resolve(ROOT, env);

const ENTRY = `MILO FORMULA - SCENE-LOCKED
LOCK (repeat verbatim): [MILO: orange tabby, cream chest, green eyes, pink nose, white L ear-tip, tail=1/2 body, 3 forehead stripes] [LANTERN: round paper, amber #FFB347, star cutout, hum C4] [LOOK: 16:9, 24fps, rain-blue, teal shadows, amber key, grain, shallow DOF]
TEMPLATE: "{LOCK} | Scene {n}: {action} | Cam: {shot} | SFX: {rain+paw+chime}"
SCENES: 1 Rainy street: Milo shelters under awning, low wide. 2 Alley puddle: reflection, paw ripples. 3 Lantern found: close-up, glow warms face. 4 Carry home: tracking, lantern swings, chime. 5 Window glow: Milo curls up, lantern lit, rain on glass.
SOUND: rain -18dB always; paw foley soft taps; chime C4-E4-G4 only when lantern moves; no dialogue, no swell.
WORKFLOW: Runway Gen-4/Kling 2.1, seed 42, ref Milo sheet (front/side/3-4), cfg 6, 5s/clip, neg: "extra limbs, changed coat, text, watermark". CHECK per scene: coat, ear-tip, tail, lantern colour, rain; re-gen same seed+ref, never text-only.`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${OUT_DIR}`);
