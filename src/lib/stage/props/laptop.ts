import * as THREE from "three";

import {
  box,
  canvasTexture,
  fontFamily,
  group,
  screenFrameTime,
  matte,
  mesh,
  shiny,
  slab,
} from "../primitives";
import type { Prop } from "../primitives";

const PURPLE = "#c792ea";
const BLUE = "#82aaff";
const PLAIN = "#d6deeb";
const GREY = "#637777";

const code: [color: string, text: string][][] = [
  [
    [PURPLE, "const "],
    [BLUE, "app"],
    [PLAIN, " = await "],
  ],
  [
    [BLUE, "  design"],
    [PLAIN, "(idea)"],
  ],
  [
    [BLUE, "  .prototype"],
    [PLAIN, "()"],
  ],
  [
    [BLUE, "  .handTo"],
    [PLAIN, "(friends)"],
  ],
  [
    [BLUE, "  .listen"],
    [PLAIN, "()"],
  ],
  [
    [BLUE, "  .ship"],
    [PLAIN, "()"],
  ],
  [],
  [[GREY, "// repeat"]],
];

const LEFT = 44;
const TOP = 62;
const LINE_HEIGHT = 52;
const LETTERS_PER_LOOP = 170;
const LETTER_TIME = 55;

function drawCode(context: CanvasRenderingContext2D, letters: number) {
  let left = letters;
  let caret = [LEFT, TOP];
  context.font = `500 36px ${fontFamily("--font-geist-mono")}`;
  context.fillStyle = "#101423";
  context.fillRect(0, 0, 768, 480);
  code.forEach((line, row) => {
    let x = LEFT;
    const y = TOP + row * LINE_HEIGHT;
    for (const [color, text] of line) {
      if (left <= 0) return;
      const typed = text.slice(0, left);
      left -= typed.length;
      context.fillStyle = color;
      context.fillText(typed, x, y);
      x += context.measureText(typed).width;
      caret = [x, y];
    }
  });
  if (letters % 10 < 6) {
    context.fillStyle = "#ffc933";
    context.fillRect(caret[0] + 4, caret[1] - 30, 16, 38);
  }
}

export function createLaptop(): Prop {
  const { context, texture } = canvasTexture(768, 480);
  let drawnFrame = -1;
  let start = 0;

  const shell = shiny({ color: "#d9dce6", metalness: 0.5, roughness: 0.32 });
  const lid = group(
    slab([3, 1.95, 0.05], 0.12, shell),
    mesh(
      new THREE.PlaneGeometry(2.78, 1.74),
      new THREE.MeshBasicMaterial({ map: texture }),
      0,
      0,
      0.073,
    ),
  );
  lid.position.set(0, 0.99, -1.08);
  lid.rotation.x = -0.18;

  const base = slab([3, 1.95, 0.07], 0.12, shell);
  base.rotation.x = -Math.PI / 2;

  const keys = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.19, 0.03, 0.19),
    matte("#262a38"),
    44,
  );
  const spot = new THREE.Matrix4();
  for (let i = 0; i < 44; i++) {
    const row = Math.floor(i / 11);
    keys.setMatrixAt(
      i,
      spot.makeTranslation(-1.2 + (i % 11) * 0.24, 0.075, -0.62 + row * 0.24),
    );
  }

  const laptop = group(
    base,
    keys,
    box([0.9, 0.012, 0.5], "#c3c7d4", 0, 0.078, 0.58),
    lid,
  );
  laptop.position.y = -0.75;
  laptop.scale.setScalar(0.92);

  return {
    object: group(laptop),
    tick({ now, size }) {
      const frame = Math.floor(now / screenFrameTime(size, LETTER_TIME));
      if (frame === drawnFrame) return;
      drawnFrame = frame;
      const letters = Math.floor((now - start) / LETTER_TIME);
      drawCode(context, letters % LETTERS_PER_LOOP);
      texture.needsUpdate = true;
    },
    poke(now) {
      start = now;
    },
  };
}
