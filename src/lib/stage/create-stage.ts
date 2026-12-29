import * as THREE from "three";

import { prefersReducedMotion } from "@/lib/motion";

import { FloatingObject } from "./floating-object";
import type { Target, View } from "./floating-object";
import { heroPlacements, placements } from "./placements";
import type { HeroPlacement, PropKind } from "./placements";
import { createStudio, sharpness } from "./studio";

const NARROW = 820;
const INTERACTIVE = "a, button, input, dialog, [data-solid], p, h2, h3";
const LEAD_TURN: Partial<Record<PropKind, number>> = {
  car: -0.75,
  laptop: -0.4,
};
/** How much of the gap under the word an object may fill on a phone. */
const LEAD_FILL: Partial<Record<PropKind, number>> = {
  phone: 0.8,
  television: 0.85,
};

interface Area {
  top: number;
  height: number;
}

export interface Stage {
  /** Brings one of the header's objects to the front, in the order of the words. */
  focus: (index: number) => void;
  setRunning: (running: boolean) => void;
  destroy: () => void;
}

function pageArea(selector: string): Area {
  const box = document.querySelector(selector)?.getBoundingClientRect();
  return { top: (box?.top ?? 0) + scrollY, height: box?.height ?? 0 };
}

/** The space between the big word and the text below it, where phones show the header's objects. */
function headerGap(): Area {
  const word = pageArea("[data-stage=role]");
  const intro = pageArea("[data-stage=intro]");
  const top = word.top + word.height;
  return { top, height: Math.max(60, intro.top - top) };
}

/**
 * Draws the objects that float behind the page. Each one is tied to a section and scrolls with it.
 *
 * On a computer the canvas is fixed to the window. On a phone it is part of the page and taller
 * than the screen, so the browser itself scrolls the objects and they never trail behind.
 */
export function createStage(canvas: HTMLCanvasElement): Stage {
  const { renderer, scene, camera, resize, dispose } = createStudio(canvas);
  const calm = prefersReducedMotion();
  const listeners = new AbortController();
  const { signal } = listeners;
  const heroes = new Map<FloatingObject, HeroPlacement>();
  const objects = [...heroPlacements, ...placements].map(
    (placement, index) => new FloatingObject(placement, index * 1.7),
  );
  heroPlacements.forEach((placement, i) => heroes.set(objects[i], placement));
  const owners = new Map<THREE.Object3D, FloatingObject>();

  const { most, least } = sharpness();
  let ratio = most;
  let width = 1;
  let height = 1;
  let wide = true;
  let pageHeight = 0;
  let canvasTop = 0;
  let lastScroll = 0;
  let areas = new Map<string, Area>();
  let gap: Area = { top: 0, height: 60 };
  let focused = 0;
  let running = true;

  function moveCanvas(down: boolean) {
    const spare = height - innerHeight;
    const top = scrollY - spare * (down ? 0.25 : 0.75);
    canvasTop = Math.round(
      THREE.MathUtils.clamp(top, 0, Math.max(0, pageHeight - height)),
    );
    canvas.style.transform = `translateY(${canvasTop}px)`;
  }

  function followScroll() {
    if (wide) {
      canvasTop = scrollY;
      return;
    }
    const margin = (height - innerHeight) * 0.12;
    const nearTop = canvasTop > 0 && scrollY < canvasTop + margin;
    const nearBottom =
      canvasTop + height < pageHeight - 1 &&
      scrollY + innerHeight > canvasTop + height - margin;
    if (nearTop || nearBottom) moveCanvas(scrollY >= lastScroll);
    lastScroll = scrollY;
  }

  function layout() {
    width = document.documentElement.clientWidth;
    height = canvas.clientHeight;
    wide = width > NARROW;
    const page = pageArea("main");
    pageHeight = page.top + page.height;
    resize(width, height, wide ? 24 : 7, ratio);
    if (wide) {
      canvas.style.transform = "";
      canvasTop = scrollY;
    } else {
      moveCanvas(true);
    }
    gap = headerGap();
    areas = new Map(
      objects.map(({ placement: { anchor } }) => [anchor, pageArea(anchor)]),
    );
  }

  function leadTarget({ kind, leadSize }: HeroPlacement, area: Area): Target {
    const turn = LEAD_TURN[kind] ?? -0.3;
    if (wide) {
      return {
        x: width * 0.77,
        y: area.top + area.height * 0.66,
        size: Math.min(
          (leadSize * width) / 1280,
          leadSize * 1.25,
          height * 0.46,
        ),
        turn,
        depth: 0,
        leads: true,
      };
    }
    return {
      x: width * 0.5,
      y: gap.top + gap.height * 0.52,
      size: Math.min(
        leadSize * 0.7,
        innerHeight * 0.3,
        gap.height * (LEAD_FILL[kind] ?? 1.15),
      ),
      turn,
      depth: 0,
      leads: true,
    };
  }

  function targetOf(item: FloatingObject): Target | null {
    const { placement } = item;
    const area = areas.get(placement.anchor);
    const spot = wide ? placement.wide : placement.narrow;
    if (!area || !spot) return null;
    const hero = heroes.get(item);
    if (hero && hero === heroPlacements[focused]) return leadTarget(hero, area);
    const box = hero && !wide && !hero.narrowInSection ? gap : area;
    let depth = 0;
    if (wide) depth = hero ? 0.12 : 0.16;
    return {
      x: spot.x * width,
      y: box.top + spot.y * box.height,
      size: spot.size,
      turn: spot.turn,
      depth,
      leads: false,
    };
  }

  const raycaster = new THREE.Raycaster();
  let mouse: { x: number; y: number } | null = null;
  let dragged: { item: FloatingObject; moved: number } | null = null;
  let tapped: { item: FloatingObject; x: number; y: number } | null = null;

  const isFree = ({ target }: PointerEvent) =>
    target instanceof Element && !target.closest(INTERACTIVE);

  function objectAt({ clientX, clientY }: PointerEvent) {
    const y = clientY + scrollY - canvasTop;
    raycaster.setFromCamera(
      new THREE.Vector2((clientX / width) * 2 - 1, 1 - (y / height) * 2),
      camera,
    );
    const visible = objects.flatMap(({ object }) =>
      object?.visible ? [object] : [],
    );
    let node: THREE.Object3D | null =
      raycaster.intersectObjects(visible, true)[0]?.object ?? null;
    while (node && !owners.has(node)) node = node.parent;
    return node ? owners.get(node) : undefined;
  }

  function onPointerMove(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    const { clientX: x, clientY: y } = event;
    if (dragged && mouse) {
      dragged.item.drag(x - mouse.x, y - mouse.y);
      dragged.moved += Math.abs(x - mouse.x) + Math.abs(y - mouse.y);
    }
    mouse = { x, y };
    if (dragged) return;
    const canGrab = running && isFree(event) && objectAt(event);
    document.documentElement.style.cursor = canGrab ? "grab" : "";
  }

  function onPointerDown(event: PointerEvent) {
    if (!running || event.button || !isFree(event)) return;
    const item = objectAt(event);
    if (!item) return;
    if (event.pointerType === "touch") {
      tapped = { item, x: event.clientX, y: event.clientY };
      return;
    }
    event.preventDefault();
    item.held = true;
    dragged = { item, moved: 0 };
    mouse = { x: event.clientX, y: event.clientY };
  }

  function release() {
    if (dragged) dragged.item.held = false;
    dragged = null;
    tapped = null;
  }

  function onPointerUp({ clientX, clientY }: PointerEvent) {
    const now = performance.now();
    if (dragged && dragged.moved < 6) dragged.item.poke(now, calm);
    if (tapped && Math.hypot(clientX - tapped.x, clientY - tapped.y) < 10) {
      tapped.item.poke(now, calm);
    }
    release();
  }

  let windowSize = [innerWidth, innerHeight];
  function onResize() {
    const [oldWidth, oldHeight] = windowSize;
    const onlyToolbar =
      innerWidth === oldWidth && Math.abs(innerHeight - oldHeight) < 140;
    // Phone browsers resize the window whenever their toolbar hides.
    if (onlyToolbar && !wide) return;
    windowSize = [innerWidth, innerHeight];
    layout();
  }

  let last = 0;
  let hadVisible = true;
  let pace = 16;
  let measured = 0;

  /** Draws fewer pixels when a device can't keep up. */
  function easeOff(elapsed: number) {
    if (elapsed > 200 || ratio <= least) return;
    pace += (elapsed - pace) * 0.04;
    measured += 1;
    if (measured < 60 || pace < 21) return;
    ratio = Math.max(least, ratio - 0.25);
    measured = 0;
    pace = 16;
    layout();
  }

  const failed = new Set<FloatingObject>();
  let building = false;

  /** Builds one object at a time, close to when it is needed, so that no frame has to wait for it. */
  async function build(item: FloatingObject) {
    building = true;
    try {
      const prop = await item.placement.create();
      await renderer.compileAsync(prop.object, camera, scene);
      if (signal.aborted) return;
      item.attach(prop);
      owners.set(prop.object, item);
      scene.add(prop.object);
    } catch (error) {
      failed.add(item);
      console.warn(`The ${item.placement.kind} can't be shown.`, error);
    } finally {
      building = false;
    }
  }

  function buildNext(view: View) {
    if (building) return;
    const isWaiting = (item: FloatingObject) =>
      !item.object && !failed.has(item) && item.isNear(view);
    const lead = objects[focused];
    const next = isWaiting(lead)
      ? lead
      : (objects.find((item) => item.inView && isWaiting(item)) ??
        objects.find(isWaiting));
    if (next) void build(next);
  }

  function frame(now: number) {
    const elapsed = now - last;
    last = now;
    if (!running || document.hidden) return;
    followScroll();
    const view: View = {
      width,
      height,
      top: canvasTop,
      mouse: mouse && { x: mouse.x, y: mouse.y + scrollY - canvasTop },
      calm,
    };
    for (const item of objects) {
      const target = targetOf(item);
      if (target)
        item.update(now, Math.min(0.05, elapsed / 1000), target, view);
      else item.hide();
    }
    buildNext(view);
    const hasVisible = objects.some(({ object }) => object?.visible);
    if (hasVisible || hadVisible) renderer.render(scene, camera);
    if (hasVisible) easeOff(elapsed);
    hadVisible = hasVisible;
  }

  const pageObserver = new ResizeObserver(layout);
  const main = document.querySelector("main");
  if (main) pageObserver.observe(main);
  addEventListener("resize", onResize, { signal });
  addEventListener("pointermove", onPointerMove, { signal });
  addEventListener("pointerdown", onPointerDown, { signal });
  addEventListener("pointerup", onPointerUp, { signal });
  addEventListener("pointercancel", release, { signal });
  layout();
  renderer.setAnimationLoop(frame);

  return {
    focus(index) {
      focused = index;
      gap = headerGap();
    },
    setRunning(next) {
      running = next;
      if (!next) document.documentElement.style.cursor = "";
    },
    destroy() {
      listeners.abort();
      pageObserver.disconnect();
      document.documentElement.style.cursor = "";
      dispose();
    },
  };
}
