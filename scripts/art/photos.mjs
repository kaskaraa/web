// Portraits and the lab photo: one crop rule and one grade, so the four read as one set (spec 4.6).
// Crop boxes are set by eye in source pixels: 4:5, head (hair to chin) about 45% of the frame height,
// eyes at about 33% from the top. 38% is out of reach: Domenico's source has 37px above his hair, so
// all four sit at the eye line his allows (his is 31%). Majed's runs to the bottom edge at 47%.
import path from "node:path";
import fs from "node:fs";
import sharp from "sharp";
import { fork } from "./rng.mjs";

const crops = {
  Nathan: { left: 100, top: 42, width: 117, height: 146 }, // 293x284 source, upscaled about 4x: soft, and the microphone stays in (open item: a frontal original)
  Domenico: { left: 163, top: 0, width: 574, height: 718 },
  Raphael: { left: 282, top: 52, width: 336, height: 420 },
  Majed: { left: 98, top: 20, width: 704, height: 880 },
};

// One grade: grey, stretched, black point at L*8 (sRGB 23) and white point at L*96 (243), a gentle
// S-curve, a light unsharp mask and one shared fine grain (so an upscale reads as film, not blur).
async function grade(img, name) {
  const { data, info } = await img.greyscale().normalise({ lower: 1, upper: 99 }).sharpen({ sigma: 0.7, m1: 0.4, m2: 1.2 }).raw().toBuffer({ resolveWithObject: true });
  const rand = fork(`grain-${name}`);
  const out = Buffer.alloc(info.width * info.height);
  for (let i = 0; i < out.length; i++) {
    const x = data[i * info.channels] / 255;
    const s = x - 0.07 * Math.sin(2 * Math.PI * x);
    const g = (rand() + rand() + rand() - 1.5) * 0.02 * 255; // about 1.5% rms
    out[i] = Math.max(0, Math.min(255, Math.round(23 + 220 * s + g)));
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 1 } });
}

export async function buildPhotos(root) {
  const src = path.join(root, "public/images");
  const mono = path.join(src, "team/mono");
  fs.mkdirSync(mono, { recursive: true });
  const out = [];
  for (const [name, box] of Object.entries(crops)) {
    const file = path.join(mono, `${name}.jpg`);
    const img = sharp(path.join(src, `team/${name}.png`)).extract(box).resize(480, 600, { kernel: "lanczos3" });
    await (await grade(img, name)).jpeg({ quality: 82, mozjpeg: true }).toFile(file);
    out.push(file);
  }
  // 16:10, faces to hands. Ends above the bench at the bottom left, so no water bath or bench equipment shows (stealth rule S2).
  const lab = path.join(src, "team-lab-wide.jpg");
  await (await grade(sharp(path.join(src, "team-lab.jpg")).extract({ left: 0, top: 500, width: 1500, height: 938 }), "lab"))
    .jpeg({ quality: 82, mozjpeg: true }).toFile(lab);
  out.push(lab);
  return out;
}
