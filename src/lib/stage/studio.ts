import * as THREE from "three";

import { isTouch } from "./primitives";

/** Light panels that only exist as reflections: [x, y, z], [width, height, depth], brightness. */
const panels: [
  position: [number, number, number],
  size: [number, number, number],
  brightness: number,
][] = [
  [[0, 9, 0], [14, 0.2, 9], 5],
  [[-9, 2, 4], [0.2, 8, 5], 4],
  [[9, 0, 3], [0.2, 5, 7], 2],
  [[0, 1, 9.5], [5, 5, 0.2], 2],
];

function createReflections(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  room.add(
    new THREE.Mesh(
      new THREE.BoxGeometry(20, 20, 20),
      new THREE.MeshBasicMaterial({ color: "#8f93a5", side: THREE.BackSide }),
    ),
  );
  for (const [position, size, brightness] of panels) {
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(...size),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(brightness, brightness, brightness),
      }),
    );
    panel.position.set(...position);
    room.add(panel);
  }
  const generator = new THREE.PMREMGenerator(renderer);
  const { texture } = generator.fromScene(room, 0.03);
  generator.dispose();
  disposeScene(room);
  return texture;
}

export function disposeScene(scene: THREE.Scene) {
  scene.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    node.geometry.dispose();
    for (const material of [node.material].flat()) {
      material.map?.dispose();
      material.dispose();
    }
  });
}

export function createStudio(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  // Asking for shader errors makes the page wait for the graphics card.
  renderer.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
  const scene = new THREE.Scene();
  const reflections = createReflections(renderer);
  scene.environment = reflections;
  scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight("#ffffff", 2.1);
  key.position.set(-4, 7, 8);
  scene.add(key, new THREE.HemisphereLight("#ffffff", "#d8c8ff", 0.8));
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 200);

  return {
    renderer,
    scene,
    camera,
    /** One unit of the scene is always 100 pixels of the page. */
    resize(width: number, height: number, fieldOfView: number, ratio: number) {
      const distance =
        height / 200 / Math.tan(THREE.MathUtils.degToRad(fieldOfView / 2));
      renderer.setPixelRatio(ratio);
      renderer.setSize(width, height, false);
      camera.fov = fieldOfView;
      camera.aspect = width / height;
      camera.position.z = distance;
      camera.near = Math.max(0.1, distance - 8);
      camera.far = distance + 8;
      camera.updateProjectionMatrix();
    },
    dispose() {
      renderer.setAnimationLoop(null);
      disposeScene(scene);
      reflections.dispose();
      renderer.dispose();
    },
  };
}

export const sharpness = () => ({
  most: Math.min(devicePixelRatio, isTouch() ? 1.75 : 2),
  least: Math.min(devicePixelRatio, isTouch() ? 1.25 : 1),
});
