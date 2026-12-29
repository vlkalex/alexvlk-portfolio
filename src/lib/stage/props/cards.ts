import * as THREE from "three";

import { canvasTexture, group, matte, mesh, shiny } from "../primitives";
import type { Prop } from "../primitives";

const WIDTH = 360;
const HEIGHT = 500;

function createCardBack() {
  const { context, texture } = canvasTexture(WIDTH, HEIGHT);
  context.fillStyle = "#2742d9";
  context.fillRect(0, 0, WIDTH, HEIGHT);
  context.strokeStyle = "#ffd23f";
  context.lineWidth = 18;
  context.strokeRect(22, 22, WIDTH - 44, HEIGHT - 44);
  context.fillStyle = "#ffd23f";
  context.beginPath();
  for (let i = 0; i < 20; i++) {
    const angle = (i / 20) * Math.PI * 2;
    const radius = i % 2 ? 62 : 120;
    context.lineTo(
      WIDTH / 2 + Math.cos(angle) * radius,
      HEIGHT / 2 + Math.sin(angle) * radius,
    );
  }
  context.fill();
  context.fillStyle = "#ff4d5e";
  context.beginPath();
  context.arc(WIDTH / 2, HEIGHT / 2, 46, 0, Math.PI * 2);
  context.fill();
  return shiny({ color: "#ffffff", map: texture });
}

export function createCards(): Prop {
  const back = createCardBack();
  const edge = matte("#ffffff");
  const cards = [-1, 0, 1].map((position) => {
    const card = group(
      mesh(
        new THREE.BoxGeometry(1.26, 1.76, 0.035),
        [edge, edge, edge, edge, back, edge],
        0,
        0.9,
      ),
    );
    card.position.set(position * 0.12, -0.95, position * -0.07);
    return { card, angle: position * -0.3 };
  });
  let fan = 1;
  let target = 1;

  return {
    object: group(...cards.map(({ card }) => card)),
    tick(_now, delta) {
      fan += (target - fan) * Math.min(1, delta * 6);
      for (const { card, angle } of cards) card.rotation.z = angle * fan;
    },
    poke() {
      target = target === 1 ? 1.9 : 1;
    },
  };
}
