import * as THREE from "three";

import { box, cylinder, group, matte, profile, shiny } from "../primitives";
import type { Prop } from "../primitives";

const colors = ["#e5322d", "#2f6bff", "#ffc933", "#15131f", "#ffffff"];

function createWheel(x: number, z: number, tyrePaint: THREE.Material) {
  const tyre = cylinder([0.36, 0.36, 0.26, 20], tyrePaint);
  const rim = cylinder(
    [0.21, 0.21, 0.28, 5],
    matte("#e8e9ee", { metalness: 0.4, roughness: 0.3 }),
  );
  tyre.rotation.z = Math.PI / 2;
  rim.rotation.z = Math.PI / 2;
  const wheel = group(tyre, rim);
  wheel.position.set(x, 0.36, z);
  return wheel;
}

/** About four units long, with its nose towards +z. */
export function createCar(): Prop {
  const paint = shiny({ color: colors[0], clearcoat: 1, roughness: 0.3 });
  const dark = matte("#15161c", { roughness: 0.5 });
  const glass = matte("#22303f", { roughness: 0.15, metalness: 0.3 });
  const headlight = new THREE.MeshBasicMaterial({ color: "#fff3c9" });
  const tailLight = new THREE.MeshBasicMaterial({ color: "#ff3b30" });

  const stripe = box([1.56, 0.03, 0.5], "#ffffff", 0, 0.885, 1);
  stripe.rotation.x = 0.16;
  stripe.scale.x = 0.22;

  const wheels = [
    [-0.84, 1.22],
    [0.84, 1.22],
    [-0.84, -1.22],
    [0.84, -1.22],
  ].map(([x, z]) => createWheel(x, z, dark));

  const car = group(
    profile(
      [
        [-1.98, 0.36],
        [-2.02, 0.84],
        [-1.86, 0.97],
        [0.62, 0.92],
        [1.86, 0.72],
        [2, 0.58],
        [1.98, 0.34],
      ],
      1.78,
      paint,
      0.07,
    ),
    profile(
      [
        [-1.98, 0.28],
        [-1.98, 0.4],
        [2.02, 0.4],
        [2.02, 0.28],
      ],
      1.72,
      dark,
    ),
    profile(
      [
        [-1.62, 0.95],
        [-1.08, 1.42],
        [0, 1.42],
        [0.72, 0.92],
      ],
      1.5,
      glass,
    ),
    profile(
      [
        [-1.14, 1.42],
        [-1.06, 1.48],
        [-0.04, 1.48],
        [0.03, 1.42],
      ],
      1.5,
      paint,
      0.03,
    ),
    box([1.54, 0.5, 0.07], paint, 0, 1.18, -0.8),
    box([1.54, 0.5, 0.07], paint, 0, 1.18, -0.25),
    box([1.6, 0.06, 0.34], paint, 0, 1.2, -1.95),
    box([0.08, 0.24, 0.16], dark, 0.6, 1.08, -1.9),
    box([0.08, 0.24, 0.16], dark, -0.6, 1.08, -1.9),
    stripe,
    ...[-0.62, 0.62].flatMap((x) => [
      box([0.36, 0.13, 0.06], headlight, x, 0.6, 2.03),
      box([0.44, 0.12, 0.06], tailLight, x, 0.74, -2.07),
    ]),
    ...wheels,
  );
  car.scale.setScalar(0.72);
  car.position.y = -0.5;
  let color = 0;

  return {
    object: group(car),
    drives: true,
    tick(_now, delta, speed) {
      for (const wheel of wheels) wheel.rotation.x += delta * (3 + speed * 30);
    },
    poke() {
      color = (color + 1) % colors.length;
      paint.color.set(colors[color]);
    },
  };
}
