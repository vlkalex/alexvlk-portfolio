import * as THREE from "three";

import { records } from "@/content/records";
import type { RecordArt } from "@/content/records";

import { canvasTexture, group, matte, mesh, shiny } from "../primitives";
import type { Prop } from "../primitives";

const SLEEVE_SIZE = 768;
const DISC_SIZE = 1024;

function drawSleeve(context: CanvasRenderingContext2D, record: RecordArt) {
  context.scale(SLEEVE_SIZE / 300, SLEEVE_SIZE / 300);
  context.fillStyle = record.ground;
  context.fillRect(0, 0, 300, 300);
  context.fillStyle = record.first;
  context.fill(new Path2D(record.shape), "evenodd");
  context.fillStyle = record.second;
  context.fill(new Path2D(record.overlay));
}

function drawDisc(context: CanvasRenderingContext2D, record: RecordArt) {
  const disc = (radius: number, color: string) => {
    context.beginPath();
    context.arc(0, 0, radius, 0, Math.PI * 2);
    context.fillStyle = color;
    context.fill();
  };
  const ring = (radius: number, from: number, to: number) => {
    context.beginPath();
    context.arc(0, 0, radius, from, to);
    context.stroke();
  };
  context.translate(DISC_SIZE / 2, DISC_SIZE / 2);
  context.scale(DISC_SIZE / 286, DISC_SIZE / 286);
  disc(150, "#17141f");
  context.strokeStyle = "#3a3645";
  context.lineWidth = 2;
  for (const radius of [126, 108, 90, 72]) ring(radius, 0, Math.PI * 2);
  context.strokeStyle = "#7a7488";
  context.lineWidth = 3;
  for (const angle of [-1.57, 1.57]) ring(126, angle, angle + 0.8);
  disc(50, record.first);
  disc(8, "#ffffff");
}

export function createVinyl(record: RecordArt = records[0]): Prop {
  const sleeveArt = canvasTexture(SLEEVE_SIZE, SLEEVE_SIZE);
  drawSleeve(sleeveArt.context, record);
  const discArt = canvasTexture(DISC_SIZE, DISC_SIZE);
  drawDisc(discArt.context, record);

  const face = shiny({
    map: discArt.texture,
    roughness: 0.28,
    clearcoat: 0.7,
  });
  const discGeometry = new THREE.CylinderGeometry(1.25, 1.25, 0.05, 72);
  discGeometry.rotateX(Math.PI / 2);
  const disc = mesh(
    discGeometry,
    [matte("#17141f"), face, face],
    0.62,
    0,
    -0.04,
  );

  const edge = matte(record.ground);
  const cover = matte("#ffffff", { map: sleeveArt.texture, roughness: 0.55 });
  const sleeve = mesh(
    new THREE.BoxGeometry(2.6, 2.6, 0.07),
    [edge, edge, edge, edge, cover, edge],
    -0.4,
    0,
    0.06,
  );

  return {
    object: group(disc, sleeve),
    tick(_now, delta, speed) {
      disc.rotation.z -= delta * (1.2 + speed * 14);
    },
  };
}
