import * as THREE from "three";

import { canvasTexture, cylinder, group, matte, mesh } from "../primitives";
import type { Prop } from "../primitives";

interface Kernel {
  x: number;
  z: number;
  restY: number;
  y: number;
  speed: number;
  lumps: number[];
}

const KERNELS = 46;
const LUMPS = 3;
const GRAVITY = 9;

function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

function createKernels(): Kernel[] {
  const random = seededRandom(3);
  return Array.from({ length: KERNELS }, () => {
    const angle = random() * Math.PI * 2;
    const radius = Math.sqrt(random()) * 0.82;
    const restY = 0.55 + (1 - radius) * 0.5 * random();
    return {
      x: Math.cos(angle) * radius,
      z: Math.sin(angle) * radius,
      restY,
      y: restY,
      speed: 0,
      lumps: Array.from({ length: LUMPS }, () => 0.82 + random() * 0.36),
    };
  });
}

function createTub() {
  const { context, texture } = canvasTexture(1024, 256);
  for (let i = 0; i < 16; i++) {
    context.fillStyle = i % 2 ? "#fff6ea" : "#e8332e";
    context.fillRect(i * 64, 0, 65, 256);
  }
  return mesh(
    new THREE.CylinderGeometry(0.95, 0.68, 1.7, 40, 1, true),
    matte("#ffffff", { side: THREE.DoubleSide, map: texture }),
    0,
    -0.35,
  );
}

export function createPopcorn(): Prop {
  const kernels = createKernels();
  const corn = new THREE.InstancedMesh(
    new THREE.IcosahedronGeometry(0.16, 1),
    matte("#fff0b8", { roughness: 0.8 }),
    KERNELS * LUMPS,
  );
  corn.frustumCulled = false;
  const spot = new THREE.Matrix4();
  let popping = false;

  const place = () => {
    kernels.forEach((kernel, i) => {
      kernel.lumps.forEach((size, j) => {
        const angle = j * 2.1;
        spot
          .makeScale(size, size, size)
          .setPosition(
            kernel.x + Math.cos(angle) * 0.1,
            kernel.y + Math.sin(angle) * 0.1,
            kernel.z + size * 0.05,
          );
        corn.setMatrixAt(i * LUMPS + j, spot);
      });
    });
    corn.instanceMatrix.needsUpdate = true;
    corn.boundingSphere = null;
  };
  place();

  return {
    object: group(
      group(
        createTub(),
        cylinder([0.68, 0.68, 0.05], "#fff6ea", 0, -1.2),
        corn,
      ),
    ),
    tick(_now, delta) {
      if (!popping) return;
      popping = false;
      for (const kernel of kernels) {
        kernel.y += kernel.speed * delta;
        kernel.speed -= GRAVITY * delta;
        if (kernel.y > kernel.restY) {
          popping = true;
        } else {
          kernel.y = kernel.restY;
          kernel.speed = 0;
        }
      }
      place();
    },
    poke() {
      popping = true;
      kernels.forEach((kernel, i) => {
        if (i % 2) kernel.speed = 2 + Math.random() * 2.6;
      });
    },
  };
}
