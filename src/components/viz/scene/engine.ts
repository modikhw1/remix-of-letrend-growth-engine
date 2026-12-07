/**
 * Lågpoly-scenen (PS2-looken). Ren three.js, ingen React.
 *
 * Två personer vid en disk och en rekvisita, i fyra slag. Samma regi spelas i olika
 * lokaler ("source" är referensklippets lokal). Läget "read" visar scenen som trådmodell:
 * det som läses ut ur referensen.
 *
 * Bilden renderas i låg upplösning till en yta, kvantiseras och rastreras i ett sista pass
 * och skalas upp utan utjämning.
 */
import * as THREE from "three";

export type VenueId = "kafe" | "bar" | "grill";
export type StageMode = "render" | "read";

export interface StageState {
  venue: VenueId;
  beat: number;
  mode: StageMode;
}

export interface StageController {
  set(next: Partial<StageState>): void;
  setRunning(running: boolean): void;
  dispose(): void;
}

const W = 216;
const H = 384;

// ─── Texturer ────────────────────────────────────────────────────────────────

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

const makeTexture = (w: number, h: number, draw: Draw, repeat?: [number, number]) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  return t;
};

/** Slumptal med frö, så att texturerna blir likadana varje gång. */
const rng = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

const speckle = (ctx: CanvasRenderingContext2D, w: number, h: number, amount: number, seed: number) => {
  const r = rng(seed);
  for (let i = 0; i < w * h * amount; i++) {
    ctx.fillStyle = r() > 0.5 ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.09)";
    ctx.fillRect(Math.floor(r() * w), Math.floor(r() * h), 1, 1);
  }
};

const planks = (base: string, line: string, seed: number): Draw => (ctx, w, h) => {
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  const r = rng(seed);
  const rows = 4;
  for (let y = 0; y < rows; y++) {
    ctx.fillStyle = `rgba(0,0,0,${0.03 + r() * 0.1})`;
    ctx.fillRect(0, (y * h) / rows, w, h / rows);
    ctx.fillStyle = line;
    ctx.fillRect(0, (y * h) / rows, w, 1);
    ctx.fillRect(Math.floor(r() * w), (y * h) / rows, 1, h / rows);
  }
  speckle(ctx, w, h, 0.25, seed + 1);
};

const tiles = (a: string, b: string, grout: string, n: number): Draw => (ctx, w, h) => {
  const s = w / n;
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      ctx.fillStyle = (x + y) % 2 ? a : b;
      ctx.fillRect(x * s, y * s, s, s);
    }
  ctx.fillStyle = grout;
  for (let i = 0; i <= n; i++) {
    ctx.fillRect(i * s, 0, 1, h);
    ctx.fillRect(0, i * s, w, 1);
  }
  speckle(ctx, w, h, 0.15, 7);
};

const plaster = (base: string, seed: number): Draw => (ctx, w, h) => {
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  speckle(ctx, w, h, 0.35, seed);
};

const brick = (base: string, mortar: string): Draw => (ctx, w, h) => {
  ctx.fillStyle = mortar;
  ctx.fillRect(0, 0, w, h);
  const bh = h / 8;
  const bw = w / 4;
  const r = rng(11);
  for (let y = 0; y < 8; y++)
    for (let x = -1; x < 5; x++) {
      ctx.fillStyle = base;
      ctx.globalAlpha = 0.8 + r() * 0.2;
      ctx.fillRect(x * bw + (y % 2 ? bw / 2 : 0) + 1, y * bh + 1, bw - 1, bh - 1);
    }
  ctx.globalAlpha = 1;
  speckle(ctx, w, h, 0.2, 5);
};

const sign = (text: string, bg: string, fg: string, border?: string): Draw => (ctx, w, h) => {
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = 2;
    ctx.strokeRect(2, 2, w - 4, h - 4);
  }
  ctx.fillStyle = fg;
  ctx.font = `bold ${Math.floor(h * 0.58)}px monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, w / 2, h / 2 + 1);
};

const menuBoard = (bg: string, fg: string, accent: string): Draw => (ctx, w, h) => {
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = accent;
  ctx.fillRect(3, 3, w - 6, 5);
  const r = rng(3);
  for (let y = 12; y < h - 4; y += 5) {
    ctx.fillStyle = fg;
    ctx.fillRect(4, y, 10 + Math.floor(r() * 22), 2);
    ctx.fillStyle = accent;
    ctx.fillRect(w - 12, y, 8, 2);
  }
};

/** Hud med ansikte. Ansiktet ligger kring u = 0,25, som är framåt (+z) på en SphereGeometry. */
const faceTexture = (skin: string, brow: string, mood: number) =>
  makeTexture(64, 32, (ctx, w, h) => {
    ctx.fillStyle = skin;
    ctx.fillRect(0, 0, w, h);
    const cx = 16;
    // skugga under hårfästet och kinder
    ctx.fillStyle = "rgba(0,0,0,0.10)";
    ctx.fillRect(0, 0, w, 6);
    ctx.fillStyle = "rgba(255,120,90,0.16)";
    ctx.fillRect(cx - 7, 18, 3, 2);
    ctx.fillRect(cx + 4, 18, 3, 2);
    // ögon
    ctx.fillStyle = "#fff";
    ctx.fillRect(cx - 6, 13, 4, 3);
    ctx.fillRect(cx + 2, 13, 4, 3);
    ctx.fillStyle = "#1c1410";
    ctx.fillRect(cx - 5, 13, 2, 3);
    ctx.fillRect(cx + 3, 13, 2, 3);
    // ögonbryn
    ctx.fillStyle = brow;
    ctx.fillRect(cx - 7, 11 - mood, 5, 1);
    ctx.fillRect(cx + 2, 11 + mood - (mood ? 1 : 0), 5, 1);
    // näsa
    ctx.fillStyle = "rgba(0,0,0,0.16)";
    ctx.fillRect(cx, 16, 1, 4);
    // mun
    ctx.fillStyle = "#7a3b34";
    if (mood) {
      // brett leende med tänder
      ctx.fillRect(cx - 3, 23, 7, 1);
      ctx.fillRect(cx - 4, 22, 1, 1);
      ctx.fillRect(cx + 4, 22, 1, 1);
      ctx.fillStyle = "#f6efe6";
      ctx.fillRect(cx - 2, 22, 5, 1);
    } else {
      ctx.fillRect(cx - 2, 23, 5, 1);
    }
  });

// ─── Geometri ────────────────────────────────────────────────────────────────

type Kind = "env" | "person" | "prop";

const tag = <T extends THREE.Object3D>(o: T, kind: Kind) => {
  o.userData.kind = kind;
  return o;
};

const lambert = (color: string | number, map?: THREE.Texture, extra?: THREE.MeshLambertMaterialParameters) =>
  new THREE.MeshLambertMaterial({ color: map ? 0xffffff : color, ...(map ? { map } : {}), flatShading: true, ...extra });

const box = (w: number, h: number, d: number, mat: THREE.Material, kind: Kind = "env") =>
  tag(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat), kind);

const cyl = (rt: number, rb: number, h: number, seg: number, mat: THREE.Material, kind: Kind = "env") =>
  tag(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat), kind);

const at = <T extends THREE.Object3D>(o: T, x: number, y: number, z: number) => {
  o.position.set(x, y, z);
  return o;
};

// ─── Personer ────────────────────────────────────────────────────────────────

interface Look {
  skin: string;
  hair: string;
  hairLong?: boolean;
  /** Håret uppsatt i knut. */
  bun?: boolean;
  shirt: string;
  sleeves?: boolean;
  pants: string;
  apron?: string;
  cap?: string;
  mood?: number;
}

interface Arm {
  shoulder: THREE.Group;
  elbow: THREE.Group;
}

interface Person {
  root: THREE.Group;
  torso: THREE.Group;
  head: THREE.Group;
  armL: Arm;
  armR: Arm;
  shirtMat: THREE.MeshLambertMaterial;
  apronMat: THREE.MeshLambertMaterial;
  capMat: THREE.MeshLambertMaterial;
  apron: THREE.Mesh;
  cap: THREE.Object3D;
  phase: number;
}

const makeArm = (side: 1 | -1, shirt: THREE.Material, skin: THREE.Material, sleeves: boolean): Arm => {
  const shoulder = new THREE.Group();
  shoulder.position.set(side * 0.235, 0.5, 0);
  shoulder.add(at(cyl(0.058, 0.052, 0.3, 6, shirt, "person"), 0, -0.15, 0));
  const elbow = new THREE.Group();
  elbow.position.set(0, -0.3, 0);
  elbow.add(at(cyl(0.05, 0.042, 0.27, 6, sleeves ? shirt : skin, "person"), 0, -0.135, 0));
  elbow.add(at(box(0.075, 0.09, 0.06, skin, "person"), 0, -0.31, 0));
  shoulder.add(elbow);
  return { shoulder, elbow };
};

const makePerson = (look: Look): Person => {
  const skin = lambert(look.skin);
  const shirtMat = lambert(look.shirt);
  const pants = lambert(look.pants);
  const hair = lambert(look.hair);
  const apronMat = lambert(look.apron ?? "#ffffff");
  const capMat = lambert(look.cap ?? "#ffffff");

  const root = new THREE.Group();
  for (const s of [-1, 1]) {
    root.add(at(cyl(0.09, 0.07, 0.82, 6, pants, "person"), s * 0.1, 0.43, 0));
    root.add(at(box(0.11, 0.07, 0.24, lambert("#1b1512"), "person"), s * 0.1, 0.035, 0.04));
  }

  const torso = new THREE.Group();
  torso.position.y = 0.84;
  const chest = cyl(0.21, 0.165, 0.58, 8, shirtMat, "person");
  chest.scale.z = 0.62;
  torso.add(at(chest, 0, 0.29, 0));
  torso.add(at(cyl(0.05, 0.055, 0.08, 6, skin, "person"), 0, 0.61, 0));

  const apron = box(0.3, 0.52, 0.02, apronMat, "person");
  torso.add(at(apron, 0, 0.2, 0.125));
  apron.visible = !!look.apron;

  const head = new THREE.Group();
  head.position.y = 0.66;
  const skull = tag(
    new THREE.Mesh(
      new THREE.SphereGeometry(0.125, 10, 7),
      new THREE.MeshLambertMaterial({ map: faceTexture(look.skin, look.hair, look.mood ?? 0), flatShading: true }),
    ),
    "person",
  );
  skull.scale.set(0.92, 1.14, 1);
  head.add(at(skull, 0, 0.13, 0));
  const top = tag(new THREE.Mesh(new THREE.SphereGeometry(0.135, 10, 5, 0, Math.PI * 2, 0, Math.PI * 0.46), hair), "person");
  top.scale.set(0.95, 1.12, 1.03);
  top.rotation.x = -0.28;
  head.add(at(top, 0, 0.145, -0.012));
  if (look.hairLong) head.add(at(box(0.23, 0.3, 0.09, hair, "person"), 0, 0.04, -0.09));
  if (look.bun) head.add(at(tag(new THREE.Mesh(new THREE.IcosahedronGeometry(0.07, 0), hair), "person"), 0, 0.3, -0.07));

  const cap = new THREE.Group();
  cap.add(at(cyl(0.128, 0.132, 0.07, 10, capMat, "person"), 0, 0.235, 0));
  cap.add(at(box(0.17, 0.015, 0.1, capMat, "person"), 0, 0.205, 0.14));
  cap.visible = !!look.cap;
  head.add(cap);
  torso.add(head);

  const armL = makeArm(1, shirtMat, skin, !!look.sleeves);
  const armR = makeArm(-1, shirtMat, skin, !!look.sleeves);
  torso.add(armL.shoulder, armR.shoulder);
  root.add(torso);

  // rund skugga under fötterna
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.32, 12),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.012;
  shadow.userData.kind = "shadow";
  root.add(shadow);

  return { root, torso, head, armL, armR, shirtMat, apronMat, capMat, apron, cap, phase: Math.random() * 6 };
};

/** [axel fram/bak, axel ut, armbåge] för vänster och höger, plus bål och huvud. */
interface Pose {
  l: [number, number, number];
  r: [number, number, number];
  lean: number;
  twist: number;
  head: [number, number, number];
  talk: number;
  /** Vinkar med vänster (1) eller höger (-1) arm. */
  wave?: 1 | -1;
}

const REST: Pose = { l: [0.05, 0.08, -0.15], r: [0.05, -0.08, -0.15], lean: 0, twist: 0, head: [0, 0, 0], talk: 0 };

// Koreografin följer referensklippet: två i personalen skvallrar bakom disken, en gäst
// kliver in, och båda byter till serviceleende. Fyra slag: skvallret, händerna, gästen, leendet.

// Vänster bakom disken (ser mot +z, kollegan står till höger).
const STAFF_A: Pose[] = [
  { l: [-0.5, 0.1, -1.0], r: [-1.05, -0.25, -1.3], lean: 0.12, twist: 0.7, head: [0.04, 0.45, 0.06], talk: 1 },
  { l: [-0.5, 0.1, -1.0], r: [-0.9, -0.2, -1.5], lean: 0.16, twist: 0.75, head: [0.06, 0.5, 0.08], talk: 1 },
  { ...REST, l: [-0.25, 0.1, -0.6], r: [-0.25, -0.1, -0.6], twist: 0.05, head: [-0.04, -0.12, 0] },
  { l: [-0.3, 0.12, -0.5], r: [-2.55, -0.4, -0.55], lean: -0.04, twist: -0.05, head: [-0.05, 0.05, -0.12], talk: 0.2, wave: -1 },
];

// Höger bakom disken, med något i händerna.
const STAFF_B: Pose[] = [
  { l: [-0.75, -0.3, -1.45], r: [-0.75, 0.3, -1.45], lean: 0.06, twist: -0.55, head: [0.02, -0.5, -0.05], talk: 0.5 },
  { l: [-1.35, -0.3, -1.55], r: [-1.35, 0.3, -1.55], lean: 0.02, twist: -0.25, head: [0.08, -0.55, 0], talk: 2.2 },
  { l: [-0.7, -0.3, -1.4], r: [-0.7, 0.3, -1.4], lean: 0, twist: 0, head: [-0.04, 0.1, 0], talk: 0 },
  { l: [-2.55, 0.4, -0.55], r: [-0.6, 0.25, -1.3], lean: -0.04, twist: 0.05, head: [-0.05, -0.05, 0.12], talk: 0.2, wave: 1 },
];

// I dörren (vänd mot disken).
const GUEST: Pose[] = [
  { ...REST },
  { ...REST },
  { l: [0.05, 0.1, -0.2], r: [-0.25, -0.1, -0.5], lean: 0.02, twist: 0, head: [0.04, 0, 0.1], talk: 0 },
  { l: [0.05, 0.1, -0.2], r: [-1.6, -0.3, -1.3], lean: 0.04, twist: 0, head: [0, 0, 0.06], talk: 0.3 },
];

const damp = (cur: number, target: number, k: number) => cur + (target - cur) * k;

const applyPose = (p: Person, pose: Pose, t: number, k: number) => {
  const breathe = Math.sin(t * 1.7 + p.phase) * 0.012;
  const talk = pose.talk * Math.sin(t * 9 + p.phase) * 0.05;
  const set = (arm: Arm, v: [number, number, number], jitter: number) => {
    arm.shoulder.rotation.x = damp(arm.shoulder.rotation.x, v[0] + talk * jitter, k);
    arm.shoulder.rotation.z = damp(arm.shoulder.rotation.z, v[1], k);
    arm.elbow.rotation.x = damp(arm.elbow.rotation.x, v[2] + talk * jitter * 1.5, k);
  };
  set(p.armL, pose.l, 1);
  set(p.armR, pose.r, -1);
  if (pose.wave) {
    const arm = pose.wave === 1 ? p.armL : p.armR;
    arm.shoulder.rotation.z += Math.sin(t * 9 + p.phase) * 0.28 * k * 4;
    arm.elbow.rotation.x += Math.sin(t * 9 + p.phase + 1) * 0.2 * k * 4;
  }
  p.torso.rotation.x = damp(p.torso.rotation.x, pose.lean + breathe, k);
  p.torso.rotation.y = damp(p.torso.rotation.y, pose.twist, k);
  p.torso.position.y = 0.84 + breathe * 0.6;
  p.head.rotation.x = damp(p.head.rotation.x, pose.head[0] + talk * 0.9, k);
  p.head.rotation.y = damp(p.head.rotation.y, pose.head[1] + Math.sin(t * 0.6 + p.phase) * 0.05, k);
  p.head.rotation.z = damp(p.head.rotation.z, pose.head[2], k);
};

// ─── Lokaler ─────────────────────────────────────────────────────────────────

interface VenueSpec {
  bg: number;
  hemi: [number, number, number];
  sun: [number, number];
  staff: Pick<Look, "shirt" | "apron" | "cap">;
  guestShirt: string;
  build(g: THREE.Group): THREE.Object3D;
}

const room = (g: THREE.Group, floor: THREE.Texture, wall: THREE.Texture, lower?: THREE.Texture) => {
  const f = tag(new THREE.Mesh(new THREE.PlaneGeometry(9, 9), lambert(0, floor)), "env");
  f.rotation.x = -Math.PI / 2;
  g.add(f);
  g.add(at(box(9, 3.2, 0.1, lambert(0, wall)), 0, 1.6, -2.3));
  const side = box(0.1, 3.2, 9, lambert(0, wall));
  g.add(at(side, -2.6, 1.6, 0));
  g.add(at(box(0.1, 3.2, 9, lambert(0, wall)), 3.4, 1.6, 0));
  g.add(at(box(9, 3.2, 0.1, lambert(0, wall)), 0, 1.6, 4.4));
  if (lower) g.add(at(box(9, 1.0, 0.04, lambert(0, lower)), 0, 0.5, -2.23));
  // dörren gästen kommer in genom: ljus utifrån och en mörk karm
  const daylight = new THREE.MeshBasicMaterial({ color: 0xfff1d0 });
  g.add(at(tag(new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.25, 0.04), daylight), "env"), 0.9, 1.12, 4.33));
  const frame = lambert("#2a211c");
  g.add(at(box(0.09, 2.35, 0.1, frame), 0.28, 1.17, 4.3));
  g.add(at(box(0.09, 2.35, 0.1, frame), 1.52, 1.17, 4.3));
  g.add(at(box(1.33, 0.1, 0.1, frame), 0.9, 2.3, 4.3));
};

const counter = (g: THREE.Group, front: THREE.Material, top: THREE.Material) => {
  g.add(at(box(3.0, 0.98, 0.66, front), -0.2, 0.49, -0.3));
  g.add(at(box(3.12, 0.06, 0.78, top), -0.2, 1.01, -0.3));
};

const shelf = (g: THREE.Group, y: number, mat: THREE.Material, w = 2.6) => g.add(at(box(w, 0.05, 0.3, mat), -0.3, y, -2.1));

const plate = (g: THREE.Group) => g.add(at(cyl(0.13, 0.1, 0.02, 10, lambert("#f4efe6"), "prop"), 0, 0.01, 0));

const VENUES: Record<VenueId, VenueSpec> = {
  kafe: {
    bg: 0xe6d6bd,
    hemi: [0xfff1dc, 0x6b4e36, 1.25],
    sun: [0xffe6c2, 1.6],
    staff: { shirt: "#f3ede2", apron: "#5c7c68" },
    guestShirt: "#c9662f",
    build(g) {
      room(
        g,
        makeTexture(32, 32, planks("#b98a5a", "#8a6238", 2), [5, 9]),
        makeTexture(32, 32, plaster("#eadcc4", 4), [6, 3]),
        makeTexture(32, 32, planks("#7c9a86", "#5c7c68", 9), [8, 1]),
      );
      counter(g, lambert(0, makeTexture(32, 32, planks("#c79a64", "#96703f", 3), [3, 1])), lambert("#f6eedf"));
      // espressomaskin
      g.add(at(box(0.62, 0.42, 0.4, lambert("#c9ced1")), -1.15, 1.25, -0.36));
      g.add(at(box(0.5, 0.06, 0.3, lambert("#2a2420")), -1.15, 1.08, -0.2));
      g.add(at(cyl(0.05, 0.05, 0.12, 6, lambert("#2a2420")), -1.15, 1.52, -0.36));
      // hyllor med koppar
      const wood = lambert("#a67c4e");
      for (const y of [1.45, 1.95]) {
        shelf(g, y, wood, 2.2);
        for (let i = 0; i < 7; i++) g.add(at(cyl(0.05, 0.04, 0.08, 6, lambert(i % 2 ? "#f3ede2" : "#d8a15d")), -1.2 + i * 0.3, y + 0.065, -2.1));
      }
      // lampor
      for (const x of [-0.9, 0.3]) {
        g.add(at(cyl(0.006, 0.006, 0.7, 4, lambert("#2a2420")), x, 2.75, -0.3));
        g.add(at(cyl(0.05, 0.16, 0.14, 8, lambert("#f6c453", undefined, { emissive: 0xf6a23a, emissiveIntensity: 0.9 })), x, 2.35, -0.3));
      }
      // växt
      g.add(at(cyl(0.12, 0.09, 0.2, 7, lambert("#b0623a")), 1.7, 0.1, -1.9));
      g.add(at(new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 0), lambert("#5c7c68")), 1.7, 0.55, -1.9));
      g.add(at(box(1.0, 0.3, 0.03, lambert(0, makeTexture(64, 16, sign("KAFE", "#f6eedf", "#5c3a1e", "#5c3a1e")))), 1.75, 2.35, -2.22));
      const prop = new THREE.Group();
      plate(prop);
      const bun = cyl(0.075, 0.09, 0.07, 8, lambert("#b06a2c"), "prop");
      prop.add(at(bun, 0, 0.055, 0));
      prop.add(at(cyl(0.04, 0.05, 0.02, 6, lambert("#f3e3c2"), "prop"), 0, 0.095, 0));
      return prop;
    },
  },

  bar: {
    bg: 0x1a1016,
    hemi: [0xc48aa0, 0x2a171c, 1.25],
    sun: [0xffc08a, 1.7],
    staff: { shirt: "#2a262e", apron: "#5a3040" },
    guestShirt: "#d8cfc0",
    build(g) {
      room(
        g,
        makeTexture(32, 32, planks("#3a2a22", "#241812", 6), [5, 9]),
        makeTexture(32, 32, brick("#5a2c33", "#2b171b"), [7, 3]),
      );
      counter(g, lambert(0, makeTexture(32, 32, planks("#2e201c", "#1a1210", 8), [3, 1])), lambert("#c59a45"));
      const dark = lambert("#1f1614");
      const cols = ["#e25a3a", "#e0b040", "#4fa07a", "#d8d2c0", "#8a5ad0", "#3a8ac0"];
      for (const y of [1.3, 1.8, 2.3]) {
        shelf(g, y, dark, 2.4);
        for (let i = 0; i < 8; i++) {
          const m = lambert(cols[(i + Math.round(y * 2)) % cols.length], undefined, { emissive: cols[(i + Math.round(y * 2)) % cols.length], emissiveIntensity: 0.35 });
          g.add(at(cyl(0.035, 0.045, 0.22, 6, m), -1.35 + i * 0.3, y + 0.135, -2.1));
          g.add(at(cyl(0.015, 0.02, 0.08, 5, m), -1.35 + i * 0.3, y + 0.285, -2.1));
        }
      }
      const neon = new THREE.MeshBasicMaterial({ map: makeTexture(64, 16, sign("BAR", "#1a1016", "#ff5fa2", "#ff5fa2")) });
      g.add(at(tag(new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.3, 0.03), neon), "env"), 1.8, 2.3, -2.22));
      for (const x of [-1.0, 0.2]) g.add(at(cyl(0.05, 0.13, 0.12, 8, lambert("#ffb070", undefined, { emissive: 0xff7a30, emissiveIntensity: 1 })), x, 2.3, -0.3));
      const prop = new THREE.Group();
      prop.add(at(cyl(0.12, 0.07, 0.07, 9, lambert("#d8d2c0"), "prop"), 0, 0.035, 0));
      const nut = lambert("#c9954f", undefined, { emissive: 0x5a3a12, emissiveIntensity: 0.4 });
      prop.add(at(cyl(0.105, 0.105, 0.02, 9, nut, "prop"), 0, 0.07, 0));
      for (let n = 0; n < 6; n++) prop.add(at(box(0.035, 0.03, 0.025, nut, "prop"), Math.cos(n * 1.1) * 0.055, 0.09, Math.sin(n * 1.1) * 0.055));
      return prop;
    },
  },

  grill: {
    bg: 0xdfe3e2,
    hemi: [0xffffff, 0x6f6a66, 1.3],
    sun: [0xfff4e0, 1.5],
    staff: { shirt: "#f0f0ee", apron: "#c8322b", cap: "#c8322b" },
    guestShirt: "#2f4a78",
    build(g) {
      room(
        g,
        makeTexture(32, 32, tiles("#9aa0a2", "#8b9193", "#6d7375", 4), [6, 6]),
        makeTexture(32, 32, tiles("#f4f4f0", "#ecece8", "#c9c9c4", 4), [9, 4]),
        makeTexture(8, 8, (ctx) => {
          ctx.fillStyle = "#c8322b";
          ctx.fillRect(0, 0, 8, 8);
        }),
      );
      counter(g, lambert("#c8322b"), lambert("#c3c9cc"));
      // fläktkåpa och stekbord
      g.add(at(box(1.5, 0.4, 0.6, lambert("#aeb5b8")), -0.9, 2.5, -1.9));
      g.add(at(box(1.5, 0.9, 0.6, lambert("#8f979a")), -0.9, 0.45, -1.95));
      g.add(at(box(1.4, 0.03, 0.5, lambert("#2a2a2a")), -0.9, 0.92, -1.95));
      // meny
      g.add(at(box(1.5, 0.75, 0.03, lambert(0, makeTexture(48, 32, menuBoard("#1f1d1b", "#f4f4f0", "#f6c12d")))), 1.0, 2.2, -2.22));
      g.add(at(box(0.9, 0.3, 0.03, lambert(0, makeTexture(64, 16, sign("GRILL", "#f6c12d", "#1f1d1b")))), -1.6, 1.75, -2.2));
      // kassaapparat
      g.add(at(box(0.3, 0.22, 0.26, lambert("#2a2a2a")), -1.2, 1.15, -0.3));
      const prop = new THREE.Group();
      prop.add(at(box(0.3, 0.012, 0.22, lambert("#f1e3c8"), "prop"), 0.02, 0.006, 0));
      prop.add(at(cyl(0.075, 0.055, 0.07, 9, lambert("#f4f4f0"), "prop"), -0.04, 0.047, 0));
      prop.add(at(cyl(0.066, 0.066, 0.012, 9, lambert("#f0d268"), "prop"), -0.04, 0.085, 0));
      prop.add(at(box(0.012, 0.012, 0.012, lambert("#5c7c2a"), "prop"), -0.05, 0.094, 0.01));
      prop.add(at(box(0.07, 0.1, 0.05, lambert("#c8322b"), "prop"), 0.11, 0.05, 0.02));
      for (let n = 0; n < 4; n++) prop.add(at(box(0.012, 0.07, 0.012, lambert("#f6c12d"), "prop"), 0.09 + n * 0.014, 0.115, 0.02));
      return prop;
    },
  },
};

// ─── Kamera per slag ─────────────────────────────────────────────────────────

const CAMS: { pos: [number, number, number]; look: [number, number, number]; fov: number }[] = [
  // Skvallret: tvåbild snett framifrån, båda bakom disken
  { pos: [1.05, 1.52, 1.45], look: [-0.5, 1.3, -1.0], fov: 37 },
  // Händerna: nära på den som jobbar, sedd längs disken
  { pos: [0.8, 1.5, 0.7], look: [-0.02, 1.34, -1.0], fov: 33 },
  // Gästen: över disken mot dörren
  { pos: [-0.45, 1.34, -0.7], look: [0.9, 1.18, 3.5], fov: 40 },
  // Leendet: rakt framifrån, båda vinkar
  { pos: [-0.4, 1.5, 3.0], look: [-0.4, 1.42, -1.0], fov: 44 },
];

// ─── Slutpass: kvantisering och raster ───────────────────────────────────────

const postMaterial = (tex: THREE.Texture) =>
  new THREE.ShaderMaterial({
    uniforms: { tDiffuse: { value: tex }, uLevels: { value: 22 }, uRead: { value: 0 } },
    depthTest: false,
    depthWrite: false,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `
      uniform sampler2D tDiffuse; uniform float uLevels; uniform float uRead; varying vec2 vUv;
      float b2(vec2 a){ a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
      float b4(vec2 a){ return b2(0.5 * a) * 0.25 + b2(a); }
      void main(){
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        c = pow(max(c, 0.0), vec3(1.0 / 2.2));
        float d = b4(gl_FragCoord.xy) - 0.5;
        c = floor(c * uLevels + 0.5 + d * (1.0 - uRead * 0.6)) / uLevels;
        gl_FragColor = vec4(c, 1.0);
      }`,
  });

// ─── Scenen ──────────────────────────────────────────────────────────────────

export const createStage = (canvas: HTMLCanvasElement, initial: StageState): StageController => {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "low-power" });
  renderer.setPixelRatio(1);
  renderer.setSize(W, H, false);

  const target = new THREE.WebGLRenderTarget(W, H, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: true });
  const post = postMaterial(target.texture);
  const postScene = new THREE.Scene();
  const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, W / H, 0.05, 40);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
  const sun = new THREE.DirectionalLight(0xffffff, 1);
  sun.position.set(2.2, 4, 3);
  scene.add(hemi, sun);

  const staff = makePerson({ skin: "#e8b796", hair: "#c9a25e", bun: true, shirt: "#ffffff", pants: "#2a2622", apron: "#ffffff", cap: "#ffffff", mood: 1 });
  staff.root.position.set(-0.78, 0, -1.0);
  const staff2 = makePerson({ skin: "#c99873", hair: "#1c1410", shirt: "#ffffff", pants: "#2a2622", apron: "#ffffff", cap: "#1c1a1c", mood: 1 });
  staff2.root.position.set(-0.02, 0, -1.0);
  const guest = makePerson({ skin: "#e3b08c", hair: "#7a4a2a", hairLong: true, shirt: "#c9662f", sleeves: true, pants: "#3b4252" });
  guest.root.position.set(0.9, 0, 3.55);
  guest.root.rotation.y = Math.PI;
  scene.add(staff.root, staff2.root, guest.root);

  let venueGroup: THREE.Group | null = null;
  let prop: THREE.Object3D | null = null;
  const propAnchor = new THREE.Group();
  propAnchor.position.set(0.42, 1.04, -0.18);
  scene.add(propAnchor);

  const state: StageState = { ...initial };
  let beatAt = 0;
  let running = true;
  let raf = 0;
  let disposed = false;
  const startedAt = performance.now();
  const now = () => (performance.now() - startedAt) / 1000;
  const look = new THREE.Vector3();

  const wireEnv = new THREE.MeshBasicMaterial({ color: 0x8a7a66, wireframe: true });
  const wirePerson = new THREE.MeshBasicMaterial({ color: 0xff5a24, wireframe: true });
  const wireProp = new THREE.MeshBasicMaterial({ color: 0xfbc43f, wireframe: true });

  const disposeTree = (o: THREE.Object3D) =>
    o.traverse((n) => {
      const m = n as THREE.Mesh;
      if (!m.isMesh) return;
      m.geometry.dispose();
      const mat = (m.userData.orig ?? m.material) as THREE.Material & { map?: THREE.Texture | null };
      mat.map?.dispose();
      mat.dispose();
    });

  const applyMode = () => {
    const read = state.mode === "read";
    scene.traverse((n) => {
      const m = n as THREE.Mesh;
      if (!m.isMesh) return;
      const kind = m.userData.kind as Kind | "shadow" | undefined;
      if (kind === "shadow") {
        m.visible = !read;
        return;
      }
      if (!m.userData.orig) m.userData.orig = m.material;
      m.material = read ? (kind === "person" ? wirePerson : kind === "prop" ? wireProp : wireEnv) : m.userData.orig;
    });
    scene.background = new THREE.Color(read ? 0x17110d : VENUES[state.venue].bg);
    post.uniforms.uRead.value = read ? 1 : 0;
  };

  const applyVenue = () => {
    const spec = VENUES[state.venue];
    if (venueGroup) {
      scene.remove(venueGroup);
      disposeTree(venueGroup);
    }
    if (prop) {
      propAnchor.remove(prop);
      disposeTree(prop);
    }
    venueGroup = new THREE.Group();
    prop = spec.build(venueGroup);
    scene.add(venueGroup);
    propAnchor.add(prop);

    hemi.color.setHex(spec.hemi[0]);
    hemi.groundColor.setHex(spec.hemi[1]);
    hemi.intensity = spec.hemi[2];
    sun.color.setHex(spec.sun[0]);
    sun.intensity = spec.sun[1];

    staff.shirtMat.color.set(spec.staff.shirt);
    staff.apron.visible = !!spec.staff.apron;
    if (spec.staff.apron) staff.apronMat.color.set(spec.staff.apron);
    staff.cap.visible = false;
    staff2.shirtMat.color.set(spec.staff.shirt);
    staff2.apron.visible = !!spec.staff.apron;
    if (spec.staff.apron) staff2.apronMat.color.set(spec.staff.apron);
    staff2.capMat.color.set(spec.staff.cap ?? "#1c1a1c");
    guest.shirtMat.color.set(spec.guestShirt);
    applyMode();
  };

  const frame = () => {
    if (disposed) return;
    raf = requestAnimationFrame(frame);
    if (!running) return;
    const t = now();
    const beat = ((state.beat % 4) + 4) % 4;
    const read = state.mode === "read";

    applyPose(staff, STAFF_A[beat], t, 0.16);
    applyPose(staff2, STAFF_B[beat], t, 0.16);
    applyPose(guest, GUEST[beat], t, 0.16);

    // rekvisitan står på disken hela tiden, som i referensen
    const since = t - beatAt;
    propAnchor.scale.setScalar(read ? 1.5 : 1.3);
    propAnchor.rotation.y = read ? t * 0.4 : 0.3;

    // kamera: hårda klipp mellan slagen, lätt handhållen rörelse
    const cam = read ? { pos: [2.3, 2.5, 3.3] as const, look: [-0.1, 0.95, -0.5] as const, fov: 40 } : CAMS[beat];
    const sway = read ? 0 : 1;
    const orbit = read ? Math.sin(t * 0.35) * 0.5 : 0;
    camera.position.set(
      cam.pos[0] + Math.sin(t * 0.9) * 0.025 * sway + orbit,
      cam.pos[1] + Math.sin(t * 1.3 + 1) * 0.018 * sway,
      cam.pos[2] + Math.cos(t * 0.7) * 0.02 * sway - Math.min(since, 2.6) * 0.03 * sway * (beat === 2 ? -1 : 1),
    );
    look.set(cam.look[0], cam.look[1], cam.look[2]);
    camera.lookAt(look);
    if (camera.fov !== cam.fov) {
      camera.fov = cam.fov;
      camera.updateProjectionMatrix();
    }

    renderer.setRenderTarget(target);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    renderer.render(postScene, postCam);
  };

  applyVenue();
  frame();

  return {
    set(next) {
      const venueChanged = next.venue !== undefined && next.venue !== state.venue;
      const modeChanged = next.mode !== undefined && next.mode !== state.mode;
      const beatChanged = next.beat !== undefined && next.beat !== state.beat;
      Object.assign(state, next);
      if (venueChanged) applyVenue();
      else if (modeChanged) applyMode();
      if (beatChanged || venueChanged) beatAt = now();
    },
    setRunning(r) {
      running = r;
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      disposeTree(scene);
      wireEnv.dispose();
      wirePerson.dispose();
      wireProp.dispose();
      target.dispose();
      post.dispose();
      renderer.dispose();
    },
  };
};
