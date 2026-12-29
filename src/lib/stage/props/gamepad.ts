import * as THREE from "three";

import { box, cylinder, group, mesh, shiny } from "../primitives";
import type { Prop } from "../primitives";

function bodyShape() {
  const shape = new THREE.Shape();
  shape.moveTo(-1, 0.55);
  shape.quadraticCurveTo(0, 0.72, 1, 0.55);
  shape.bezierCurveTo(1.6, 0.5, 1.75, -0.9, 1.35, -1);
  shape.bezierCurveTo(1, -1.05, 0.8, -0.4, 0.45, -0.38);
  shape.lineTo(-0.45, -0.38);
  shape.bezierCurveTo(-0.8, -0.4, -1, -1.05, -1.35, -1);
  shape.bezierCurveTo(-1.75, -0.9, -1.6, 0.5, -1, 0.55);
  return shape;
}

/** A round button that faces the visitor. */
function knob(
  radius: number,
  height: number,
  paint: THREE.Material,
  [x, y, z]: [number, number, number],
) {
  const button = cylinder([radius, radius, height, 28], paint, x, y, z);
  button.rotation.x = Math.PI / 2;
  return button;
}

const faceButtons: [color: string, x: number, y: number][] = [
  ["#ff4d5e", 0.17, 0],
  ["#2f6bff", -0.17, 0],
  ["#ffc933", 0, 0.17],
  ["#0fb07f", 0, -0.17],
];

export function createGamepad(): Prop {
  const geometry = new THREE.ExtrudeGeometry(bodyShape(), {
    depth: 0.26,
    bevelSize: 0.14,
    bevelThickness: 0.14,
    bevelSegments: 7,
    curveSegments: 24,
  });
  geometry.translate(0, 0, -0.13);
  const dark = shiny({ color: "#22222c" });
  const rim = shiny({ color: "#dcdde6", roughness: 0.75, clearcoat: 0 });
  const pad = group(mesh(geometry, shiny({ color: "#f8f8fb" })));

  const sticks = [-0.52, 0.52].map((x) => {
    const stick = group(
      knob(0.12, 0.2, dark, [0, 0, 0.1]),
      knob(0.23, 0.08, dark, [0, 0, 0.22]),
    );
    stick.position.set(x, -0.1, 0.24);
    pad.add(knob(0.29, 0.04, rim, [x, -0.1, 0.27]), stick);
    return stick;
  });

  pad.add(
    box([0.42, 0.13, 0.1], dark, -1.02, 0.24, 0.3),
    box([0.13, 0.42, 0.1], dark, -1.02, 0.24, 0.3),
    ...faceButtons.map(([color, x, y]) =>
      knob(0.085, 0.12, shiny({ color }), [1.02 + x, 0.24 + y, 0.3]),
    ),
  );

  return {
    object: group(pad),
    tick({ now }) {
      sticks.forEach((stick, i) => {
        stick.rotation.x = Math.sin(now / 420 + i * 2) * 0.3;
        stick.rotation.y = Math.cos(now / 510 + i) * 0.3;
      });
    },
  };
}
