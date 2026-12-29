import * as THREE from "three";

import {
  box,
  canvasTexture,
  cylinder,
  fontFamily,
  group,
  screenFrameTime,
  matte,
  mesh,
  roundedScreen,
  shiny,
  slab,
} from "../primitives";
import type { Prop } from "../primitives";

type Channel = (context: CanvasRenderingContext2D, now: number) => void;

const WIDTH = 512;
const HEIGHT = 384;
const FRAME_TIME = 90;

const nextEpisode: Channel = (context, now) => {
  const font = fontFamily("--font-bowlby");
  const seconds = 5 - (Math.floor(now / 1000) % 6);
  context.fillStyle = "#1b1b2c";
  context.fillRect(0, 0, WIDTH, HEIGHT);
  context.strokeStyle = "#ffffff";
  context.lineWidth = 12;
  context.beginPath();
  context.arc(WIDTH / 2, 226, 82, -1.57, -1.57 + ((now / 1000) % 1) * 6.283);
  context.stroke();
  context.fillStyle = "#ffffff";
  context.font = `34px ${font}`;
  context.fillText("Next episode in", WIDTH / 2, 88);
  context.font = `88px ${font}`;
  context.fillText(String(seconds), WIDTH / 2, 258);
};

const testCard: Channel = (context) => {
  [
    "#fff",
    "#ffe14d",
    "#4de1ff",
    "#57e08a",
    "#ff63c1",
    "#ff4d4d",
    "#4d6bff",
  ].forEach((color, i) => {
    context.fillStyle = color;
    context.fillRect(i * 74, 0, 74, HEIGHT);
  });
};

const noSignal: Channel = (context) => {
  context.fillStyle = "#111111";
  context.fillRect(0, 0, WIDTH, HEIGHT);
  for (let i = 0; i < 500; i++) {
    context.fillStyle = `hsl(0 0% ${Math.random() * 100}%)`;
    context.fillRect(Math.random() * WIDTH, Math.random() * HEIGHT, 14, 5);
  }
};

const channels = [nextEpisode, testCard, noSignal];

function createAntenna(side: number) {
  const rod = cylinder(
    [0.03, 0.03, 1.1, 10],
    matte("#c9ccd8", { metalness: 0.6 }),
    side * 0.36,
    1.42,
  );
  rod.rotation.z = -side * 0.6;
  const tip = mesh(
    new THREE.SphereGeometry(0.08, 16, 12),
    shiny({ color: "#ffffff" }),
    side * 0.67,
    1.87,
  );
  return [rod, tip];
}

export function createTelevision(): Prop {
  const { context, texture } = canvasTexture(WIDTH, HEIGHT);
  context.textAlign = "center";
  let channel = 0;
  let drawnFrame = -1;

  const bezel = slab([1.9, 1.55, 0.1], 0.26, "#1a1a24");
  bezel.position.set(-0.28, 0, 0.6);
  const screen = roundedScreen(1.72, 1.36, 0.22, texture);
  screen.position.set(-0.28, 0, 0.72);
  const dials = [0.52, 0.08].map((y) => {
    const dial = cylinder(
      [0.15, 0.15, 0.16, 24],
      shiny({ color: "#fff2df" }),
      0.98,
      y,
      0.62,
    );
    dial.rotation.x = Math.PI / 2;
    return dial;
  });

  const television = group(
    slab([2.7, 2, 1.1], 0.3, shiny({ color: "#ff6b3d" })),
    bezel,
    screen,
    ...dials,
    ...[0, 1, 2, 3].map((i) =>
      box([0.34, 0.045, 0.05], "#8a3017", 0.98, -0.3 - i * 0.13, 0.6),
    ),
    ...[-1, 1].flatMap((side) => [
      ...createAntenna(side),
      cylinder([0.09, 0.06, 0.4, 12], "#6b3a22", side * 0.8, -1.18),
    ]),
  );

  return {
    object: group(television),
    tick({ now, size }) {
      const frame = Math.floor(now / screenFrameTime(size, FRAME_TIME));
      if (frame === drawnFrame) return;
      drawnFrame = frame;
      channels[channel](context, now);
      texture.needsUpdate = true;
    },
    poke() {
      channel = (channel + 1) % channels.length;
      drawnFrame = -1;
    },
  };
}
