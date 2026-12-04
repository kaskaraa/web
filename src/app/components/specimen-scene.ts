// The hero scene: a paraffin wax block on its cassette, the stained tissue showing on the cut
// face, and a ribbon of 4 µm sections coming off that face. Drawn with three.js, loaded only
// after the page is up. Every number here is for the picture, not a machine specification.

import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { buildTissue, drawDots, tissueOutline } from "./tissue";

const PAPER = "#f7f6f2";
const TINT = "#e9e3f2";
const TINT_2 = "#d6cbe8";
const EOSIN = "#c984aa";

// Block face, in scene units. One unit is 10 mm: the face is 30 by 24 mm.
const W = 3.0;
const D = 2.4;
const WAX = 0.7;
const UM_PER_UNIT = 10000;
const RIBBON_MAX = 8.5;
const BASE_YAW = -0.32;

export const MAGNIFICATIONS = [1, 10, 40] as const;
export type Mag = (typeof MAGNIFICATIONS)[number];
const ZOOM: Record<Mag, number> = { 1: 1, 10: 3.4, 40: 8.5 };

export type Readout = { x: number; y: number } | null;
export type ScaleBar = { px: number; label: string };

type Options = {
  still: boolean;
  small: boolean;
  onPointer: (r: Readout) => void;
  onScale: (s: ScaleBar) => void;
};

const smooth = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// A critically damped spring, stepped per frame.
class Spring {
  x: number;
  v = 0;
  target: number;
  constructor(x: number, private k = 70) {
    this.x = x;
    this.target = x;
  }
  step(dt: number) {
    const c = 2 * Math.sqrt(this.k);
    this.v += (this.k * (this.target - this.x) - c * this.v) * dt;
    this.x += this.v * dt;
    return Math.abs(this.target - this.x) > 1e-4 || Math.abs(this.v) > 1e-4;
  }
  snap() {
    this.x = this.target;
    this.v = 0;
  }
}

function faceCanvas(size: number, ribbon: boolean) {
  const cw = size;
  const ch = Math.round((size * D) / W);
  const c = document.createElement("canvas");
  c.width = cw;
  c.height = ch;
  const ctx = c.getContext("2d")!;
  if (ribbon) {
    // A section: thin wax, nearly clear, with a faint line where it joins the next one.
    ctx.fillStyle = "rgba(247,246,242,0.62)";
    ctx.fillRect(0, 0, cw, ch);
    ctx.fillStyle = "rgba(74,45,122,0.16)";
    ctx.fillRect(0, 0, Math.max(2, size / 512), ch);
  } else {
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, cw, ch);
    // A faint grain in the wax, from the knife.
    ctx.fillStyle = "rgba(92,90,99,0.035)";
    for (let y = 0; y < ch; y += Math.max(3, size / 340)) ctx.fillRect(0, y, cw, 1);
  }
  drawDots(ctx, buildTissue(cw, ch, size / 900, 20261202, 0.5));
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function shadowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 128);
  g.addColorStop(0, "rgba(27,20,38,0.34)");
  g.addColorStop(0.55, "rgba(27,20,38,0.12)");
  g.addColorStop(1, "rgba(27,20,38,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSpecimen(canvas: HTMLCanvasElement, opts: Options) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(24, 3, 0.1, 100);

  scene.add(new THREE.HemisphereLight(0xffffff, new THREE.Color(TINT_2), 2.1));
  const key = new THREE.DirectionalLight(0xffffff, 1.7);
  key.position.set(-3, 7, 5);
  scene.add(key);

  // The stage moves the specimen within the frame; the block group tilts about the block.
  const stage = new THREE.Group();
  const block = new THREE.Group();
  stage.add(block);
  scene.add(stage);

  const texSize = opts.small ? 1024 : 2048;
  const faceTex = faceCanvas(texSize, false);
  const ribbonTex = faceCanvas(texSize, true);
  ribbonTex.wrapS = THREE.RepeatWrapping;

  // The cut face, where the tissue shows.
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(W - 0.03, D - 0.03),
    new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.45, metalness: 0 }),
  );
  face.rotation.x = -Math.PI / 2;
  face.position.y = 0.002;
  block.add(face);

  // The tissue inside the wax, seen faintly through the sides.
  const outline = tissueOutline();
  const shape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x * W * 0.4, -y * D * 0.36)));
  const core = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shape, { depth: 0.42, bevelEnabled: false, curveSegments: 4 }),
    new THREE.MeshStandardMaterial({ color: EOSIN, roughness: 0.8 }),
  );
  core.rotation.x = Math.PI / 2;
  core.position.y = -0.006;
  block.add(core);

  // The wax: pale, matte, a little translucent.
  const wax = new THREE.Mesh(
    new RoundedBoxGeometry(W, WAX, D, 4, 0.05),
    new THREE.MeshStandardMaterial({
      color: PAPER,
      emissive: new THREE.Color(TINT),
      emissiveIntensity: 0.35,
      roughness: 0.92,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    }),
  );
  wax.position.y = -WAX / 2;
  block.add(wax);

  // The plastic cassette the block sits in.
  const cassette = new THREE.Mesh(
    new RoundedBoxGeometry(W + 0.7, 0.55, D + 0.7, 3, 0.06),
    new THREE.MeshStandardMaterial({ color: TINT_2, roughness: 0.6 }),
  );
  cassette.position.y = -WAX - 0.275;
  block.add(cassette);

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(W * 2.6, D * 2.6),
    new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -WAX - 0.56;
  block.add(shadow);

  // The ribbon: a strip of sections, rebuilt whenever its length changes.
  const SEG = 160;
  const ribbonGeo = new THREE.BufferGeometry();
  const pos = new Float32Array((SEG + 1) * 2 * 3);
  const uv = new Float32Array((SEG + 1) * 2 * 2);
  const index: number[] = [];
  for (let i = 0; i < SEG; i++) {
    const a = i * 2;
    index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  ribbonGeo.setIndex(index);
  ribbonGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  ribbonGeo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  const ribbon = new THREE.Mesh(
    ribbonGeo,
    new THREE.MeshStandardMaterial({
      map: ribbonTex,
      transparent: true,
      side: THREE.DoubleSide,
      roughness: 0.35,
      depthWrite: false,
    }),
  );
  ribbon.renderOrder = 2;
  block.add(ribbon);

  // The path the ribbon follows, sampled once: it lifts off the right edge of the face,
  // arches a little and runs across the frame. Its width spans the face's depth.
  const STEPS = 600;
  const path: { p: THREE.Vector3; side: THREE.Vector3 }[] = [];
  {
    const p = new THREE.Vector3(W / 2 - 0.015, 0.004, 0);
    const ds = RIBBON_MAX / STEPS;
    for (let i = 0; i <= STEPS; i++) {
      const s = i * ds;
      const pitch = 0.42 * Math.exp(-(((s - 0.75) / 0.7) ** 2)) - 0.13 * smooth(1.4, 4.2, s) + 0.07 * Math.sin(s * 1.7) * smooth(1.5, 3, s);
      const yaw = -0.22 * smooth(0.5, 5, s);
      const side = new THREE.Vector3(-Math.sin(yaw), 0, Math.cos(yaw));
      path.push({ p: p.clone(), side });
      p.x += Math.cos(yaw) * Math.cos(pitch) * ds;
      p.y += Math.sin(pitch) * ds;
      p.z += Math.sin(yaw) * Math.cos(pitch) * ds;
      p.y = Math.max(p.y, -WAX - 0.5);
    }
  }

  const setRibbon = (length: number) => {
    const L = Math.max(0.0001, Math.min(RIBBON_MAX, length));
    for (let i = 0; i <= SEG; i++) {
      const s = (i / SEG) * L;
      const f = (s / RIBBON_MAX) * STEPS;
      const k = Math.min(STEPS - 1, Math.floor(f));
      const t = f - k;
      const a = path[k];
      const b = path[k + 1];
      const cx = a.p.x + (b.p.x - a.p.x) * t;
      const cy = a.p.y + (b.p.y - a.p.y) * t;
      const cz = a.p.z + (b.p.z - a.p.z) * t;
      const sx = a.side.x + (b.side.x - a.side.x) * t;
      const sz = a.side.z + (b.side.z - a.side.z) * t;
      const hw = (D - 0.03) / 2;
      const o = i * 6;
      pos[o] = cx - sx * hw;
      pos[o + 1] = cy;
      pos[o + 2] = cz - sz * hw;
      pos[o + 3] = cx + sx * hw;
      pos[o + 4] = cy;
      pos[o + 5] = cz + sz * hw;
      // The newest section is at the face; the sections move out along the ribbon as it grows.
      const along = 1 - (L - s) / (W - 0.03);
      const u = i * 4;
      uv[u] = along;
      uv[u + 1] = 1;
      uv[u + 2] = along;
      uv[u + 3] = 0;
    }
    ribbonGeo.attributes.position.needsUpdate = true;
    ribbonGeo.attributes.uv.needsUpdate = true;
    ribbonGeo.computeVertexNormals();
    ribbonGeo.computeBoundingSphere();
    ribbon.visible = length > 0.01;
  };

  // State, all on springs.
  const tiltX = new Spring(0, 40);
  const tiltY = new Spring(0, 40);
  const zoom = new Spring(1, 55);
  const progress = new Spring(opts.still ? 0.55 : 0, 18);
  if (!opts.still) progress.target = 0.3;

  const focusWide = new THREE.Vector3();
  const focusFace = new THREE.Vector3();
  const look = new THREE.Vector3();
  let aspect = 3;

  const layout = () => {
    // Wide frames put the block to the left and let the ribbon run right; narrow ones centre it.
    const wide = aspect > 2;
    stage.position.set(wide ? -2.7 : -0.9, wide ? -0.15 : 0, wide ? -0.2 : -0.6);
    block.rotation.set(0, BASE_YAW, 0);
    camera.fov = wide ? 22 : 34;
    camera.position.set(wide ? 0.4 : 0.3, wide ? 7.2 : 7.4, wide ? 10.6 : 8.6);
    focusWide.set(wide ? 0.4 : 0.4, -0.35, 0.2);
    camera.updateProjectionMatrix();
  };

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.small ? 1.75 : 2));
    renderer.setSize(w, h, false);
    aspect = w / h;
    camera.aspect = aspect;
    layout();
    dirty = true;
    scaleDirty = true;
  };

  const project = (v: THREE.Vector3) => {
    const p = v.clone().project(camera);
    return new THREE.Vector2(((p.x + 1) / 2) * canvas.clientWidth, ((1 - p.y) / 2) * canvas.clientHeight);
  };

  const NICE = [10000, 5000, 2000, 1000, 500, 200, 100];
  const updateScale = () => {
    face.getWorldPosition(focusFace);
    const a = project(focusFace);
    const b = project(focusFace.clone().add(new THREE.Vector3(0.1, 0, 0).applyQuaternion(block.getWorldQuaternion(new THREE.Quaternion()))));
    const pxPerUm = a.distanceTo(b) / (0.1 * UM_PER_UNIT);
    if (!isFinite(pxPerUm) || pxPerUm <= 0) return;
    const um = NICE.find((n) => n * pxPerUm <= 130) ?? 100;
    opts.onScale({ px: um * pxPerUm, label: um >= 1000 ? `${um / 1000} mm` : `${um} µm` });
  };

  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let pointerIn = false;
  const readPointer = () => {
    if (!pointerIn) return;
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObject(face, false)[0];
    if (!hit || !hit.uv) {
      opts.onPointer(null);
      return;
    }
    opts.onPointer({
      x: Math.round((hit.uv.x - 0.5) * (W - 0.03) * UM_PER_UNIT),
      y: Math.round((hit.uv.y - 0.5) * (D - 0.03) * UM_PER_UNIT),
    });
  };

  let dirty = true;
  let scaleDirty = true;
  let raf = 0;
  let running = false;
  let last = 0;

  const frame = (now: number) => {
    raf = 0;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
    last = now;
    let moving = false;
    for (const s of [tiltX, tiltY, zoom, progress]) {
      if (opts.still) s.snap();
      else if (s.step(dt)) moving = true;
    }
    if (moving || dirty) {
      block.rotation.y = BASE_YAW + tiltX.x * 0.32;
      block.rotation.x = tiltY.x * 0.1;
      setRibbon(progress.x * RIBBON_MAX);
      // Magnifying moves the view onto the middle of the cut face.
      const zt = (zoom.x - 1) / (ZOOM[40] - 1);
      face.getWorldPosition(focusFace);
      look.copy(focusWide).lerp(focusFace, Math.min(1, zt * 3));
      camera.zoom = zoom.x;
      camera.updateProjectionMatrix();
      camera.lookAt(look);
      renderer.render(scene, camera);
      readPointer();
      if (scaleDirty || Math.abs(zoom.v) > 1e-3 || zoom.x !== zoom.target) updateScale();
      scaleDirty = false;
      dirty = false;
    }
    if (running && (moving || dirty)) raf = requestAnimationFrame(frame);
    else last = 0;
  };

  const kick = () => {
    if (running && !raf) raf = requestAnimationFrame(frame);
  };

  resize();

  return {
    setPointer(nx: number, ny: number, inside: boolean) {
      pointerIn = inside;
      if (!inside) opts.onPointer(null);
      ndc.set(nx, -ny);
      if (!opts.still) {
        tiltX.target = inside ? nx : 0;
        tiltY.target = inside ? ny : 0;
      }
      dirty = true;
      kick();
    },
    setProgress(p: number) {
      if (opts.still) return;
      progress.target = Math.max(0.3, Math.min(1, p));
      kick();
    },
    setMag(m: Mag) {
      zoom.target = ZOOM[m];
      scaleDirty = true;
      dirty = true;
      kick();
    },
    resize() {
      resize();
      kick();
    },
    start() {
      running = true;
      dirty = true;
      kick();
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
      raf = 0;
    },
    dispose() {
      running = false;
      cancelAnimationFrame(raf);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mat = m.material as THREE.MeshStandardMaterial | undefined;
        if (mat) {
          mat.map?.dispose();
          mat.dispose();
        }
      });
      renderer.dispose();
    },
  };
}

export type Specimen = ReturnType<typeof createSpecimen>;
