import * as THREE from "three";

import {
  box,
  group,
  matte,
  mesh,
  roundedScreen,
  roundedShape,
} from "../primitives";
import type { Prop } from "../primitives";

const WIDTH = 1.56;
const HEIGHT = 3.3;

function screenshot(name: string) {
  const texture = new THREE.TextureLoader().load(
    `/projects/sealed-market/${name}.jpg`,
  );
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

export function createPhone(): Prop {
  const screens = ["all", "item", "insights"].map(screenshot);
  const body = new THREE.ExtrudeGeometry(
    roundedShape(WIDTH - 0.06, HEIGHT - 0.06, 0.21),
    {
      depth: 0.1,
      bevelSize: 0.03,
      bevelThickness: 0.03,
      bevelSegments: 4,
      curveSegments: 16,
    },
  );
  body.translate(0, 0, -0.13);
  const screen = roundedScreen(1.46, 3.165, 0.19, screens[0]);
  screen.position.z = 0.003;
  const steel = matte("#8b8f9c", { metalness: 0.55, roughness: 0.35 });
  const edge = WIDTH / 2 + 0.005;
  const phone = group(
    mesh(body, matte("#0c0c10", { roughness: 0.3 })),
    screen,
    box([0.03, 0.34, 0.06], steel, edge, 0.5, -0.07),
    box([0.03, 0.22, 0.06], steel, -edge, 0.75, -0.07),
    box([0.03, 0.22, 0.06], steel, -edge, 0.45, -0.07),
  );
  phone.scale.setScalar(0.95);
  let shown = 0;

  return {
    object: group(phone),
    poke() {
      shown = (shown + 1) % screens.length;
      screen.material.map = screens[shown];
    },
  };
}
