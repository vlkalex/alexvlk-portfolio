import * as THREE from "three";

/** What an object's own animation can depend on. */
export interface Motion {
  now: number;
  delta: number;
  /** From 0 at rest to 1 while it spins or drives. */
  speed: number;
  /** Its height on the page in pixels. */
  size: number;
}

/** One floating object. `poke` runs when a visitor clicks or taps it. */
export interface Prop {
  object: THREE.Group;
  drives?: boolean;
  tick?: (motion: Motion) => void;
  poke?: (now: number) => void | Promise<void>;
}

type Paint = THREE.ColorRepresentation | THREE.Material | THREE.Material[];
type Point = [number, number];

const isMaterial = (paint: Paint): paint is THREE.Material | THREE.Material[] =>
  Array.isArray(paint) || paint instanceof THREE.Material;

export const isTouch = () => matchMedia("(pointer: coarse)").matches;

export const matte = (
  color: THREE.ColorRepresentation,
  options: THREE.MeshStandardMaterialParameters = {},
) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, ...options });

/** Phones get a simpler shine, which is much cheaper to draw. */
export function shiny({
  clearcoat = 0.5,
  clearcoatRoughness = 0.3,
  ...options
}: THREE.MeshPhysicalMaterialParameters) {
  if (isTouch()) {
    return new THREE.MeshStandardMaterial({ roughness: 0.3, ...options });
  }
  return new THREE.MeshPhysicalMaterial({
    roughness: 0.38,
    clearcoat,
    clearcoatRoughness,
    ...options,
  });
}

export function mesh(
  geometry: THREE.BufferGeometry,
  paint: Paint,
  x = 0,
  y = 0,
  z = 0,
) {
  const result = new THREE.Mesh(
    geometry,
    isMaterial(paint) ? paint : matte(paint),
  );
  result.position.set(x, y, z);
  return result;
}

export const box = (
  [width, height, depth]: [number, number, number],
  paint: Paint,
  x = 0,
  y = 0,
  z = 0,
) => mesh(new THREE.BoxGeometry(width, height, depth), paint, x, y, z);

export const cylinder = (
  [top, bottom, height, sides = 32]: [number, number, number, number?],
  paint: Paint,
  x = 0,
  y = 0,
  z = 0,
) =>
  mesh(new THREE.CylinderGeometry(top, bottom, height, sides), paint, x, y, z);

export function group(...children: THREE.Object3D[]) {
  const result = new THREE.Group();
  if (children.length > 0) result.add(...children);
  return result;
}

export function roundedShape(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.absarc(x + width - radius, y + radius, radius, -Math.PI / 2, 0);
  shape.absarc(x + width - radius, y + height - radius, radius, 0, Math.PI / 2);
  shape.absarc(x + radius, y + height - radius, radius, Math.PI / 2, Math.PI);
  shape.absarc(x + radius, y + radius, radius, Math.PI, Math.PI * 1.5);
  return shape;
}

export function slab(
  [width, height, depth]: [number, number, number],
  radius: number,
  paint: Paint,
) {
  const geometry = new THREE.ExtrudeGeometry(
    roundedShape(width - 0.08, height - 0.08, radius),
    {
      depth,
      bevelSize: 0.04,
      bevelThickness: 0.04,
      bevelSegments: 4,
      curveSegments: 14,
    },
  );
  geometry.translate(0, 0, -depth / 2);
  return mesh(geometry, paint);
}

/** A flat rounded screen with its picture stretched from edge to edge. */
export function roundedScreen(
  width: number,
  height: number,
  radius: number,
  map: THREE.Texture,
) {
  const geometry = new THREE.ShapeGeometry(
    roundedShape(width, height, radius),
    16,
  );
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    uv.setXY(
      i,
      position.getX(i) / width + 0.5,
      position.getY(i) / height + 0.5,
    );
  }
  return new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ map }));
}

/** A shape cut from points and given a width, lying along the z axis. */
export function profile(
  points: Point[],
  width: number,
  paint: Paint,
  bevel = 0.05,
) {
  const shape = new THREE.Shape(
    points.map(([x, y]) => new THREE.Vector2(x, y)),
  );
  const depth = width - bevel * 2;
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 2,
  });
  geometry.translate(0, 0, -depth / 2);
  geometry.rotateY(-Math.PI / 2);
  return mesh(geometry, paint);
}

/** Draw in `width` by `height` units. Phones get a canvas with half as many pixels each way. */
export function canvasTexture(width: number, height: number) {
  const scale = isTouch() ? 0.5 : 1;
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("This browser can't draw 2D canvases.");
  context.scale(scale, scale);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return { context, texture };
}

/** Redrawing a screen and sending it to the graphics card is slow, so small screens do it rarely. */
export const screenFrameTime = (size: number, frameTime: number) => {
  if (size < 130) return 1000;
  return isTouch() ? frameTime * 2 : frameTime;
};

export const fontFamily = (variable: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(variable) ||
  "sans-serif";
