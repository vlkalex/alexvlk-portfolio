import * as THREE from "three";

import type { HeroPlacement, Placement } from "./placements";
import type { Prop } from "./primitives";

const { clamp, damp } = THREE.MathUtils;

const FULL_TURN = Math.PI * 2;
const DRIVE_SPEED = 0.62;
/** These look better seen slightly from above. */
const SEEN_FROM_ABOVE = new Set(["car", "laptop", "popcorn"]);

export interface Target {
  x: number;
  y: number;
  size: number;
  turn: number;
  /** How far the object moves against the page while scrolling, 0 for not at all. */
  depth: number;
  leads: boolean;
}

export interface View {
  width: number;
  height: number;
  /** The page position at the top of the canvas. */
  top: number;
  /** The mouse in canvas pixels, or null when there isn't one. */
  mouse: { x: number; y: number } | null;
  /** Reduced motion: objects stay still. */
  calm: boolean;
}

/** An object's place on the page and everything that pushes it around. Units are pixels and seconds. */
export class FloatingObject {
  held = false;
  /** Inside the canvas, whether or not the object is built yet. */
  inView = false;

  private prop: Prop | null = null;
  /** Grows from 0 to 1 once the object is built. */
  private presence = 0;
  private settled = false;
  private seenTop = 0;
  private x = 0;
  private y = 0;
  private size = 0;
  private turn = 0;
  private offset = new THREE.Vector2();
  private velocity = new THREE.Vector2();
  private spin = 0;
  private spinSpeed = 0;
  /** 0 when parked, and up to 1 while the car drives off and comes back. */
  private drive = 0;

  constructor(
    readonly placement: Placement | HeroPlacement,
    private readonly seed: number,
  ) {}

  get object() {
    return this.prop?.object;
  }

  attach(prop: Prop) {
    this.prop = prop;
    prop.object.rotation.order = "YXZ";
    prop.object.visible = false;
  }

  /** Close enough to the canvas to be worth building. */
  isNear(view: View) {
    const reach = view.height * 0.5;
    return this.settled && this.y > -reach && this.y < view.height + reach;
  }

  poke(now: number, calm: boolean) {
    this.spinSpeed += 9;
    this.velocity.y -= 260;
    void this.prop?.poke?.(now);
    if (this.prop?.drives && !calm && !this.drive) this.drive = 0.001;
  }

  drag(x: number, y: number) {
    this.offset.x += x;
    this.offset.y += y;
    this.velocity.set(x * 26, y * 26);
  }

  hide() {
    if (this.object) this.object.visible = false;
    this.inView = false;
    this.settled = false;
  }

  update(now: number, delta: number, target: Target, view: View) {
    this.follow(target, view, delta);
    const reach = this.size * 1.4;
    this.inView = this.y > -reach && this.y < view.height + reach;
    const { prop } = this;
    if (!prop) return;
    prop.object.visible = this.inView;
    if (!this.inView) return;
    this.presence = view.calm ? 1 : damp(this.presence, 1, 7, delta);

    if (!this.held) this.float(delta, target, view);
    this.settleSpin(delta);
    const driven = this.driveBy(delta, view.width);
    this.pose(prop, now, driven, target.leads, view);

    const speed = Math.min(
      1,
      Math.abs(this.spinSpeed) / 9 + (this.drive ? 1 : 0),
    );
    prop.tick?.({
      now: view.calm ? 9000 : now,
      delta: view.calm ? 0 : delta,
      speed,
      size: this.size,
    });
  }

  private follow(
    { x, y, size, turn, depth, leads }: Target,
    view: View,
    delta: number,
  ) {
    const drift = leads ? 0 : depth;
    const fromTop = y - view.top;
    const goalY = fromTop + (fromTop - view.height / 2) * drift;
    const ease = this.settled && !view.calm ? 1 - Math.exp(-5.5 * delta) : 1;
    // Scrolling moves an object at once, and only a change of place is eased.
    if (this.settled) this.y += (this.seenTop - view.top) * (1 + drift);
    this.x += (x - this.x) * ease;
    this.y += (goalY - this.y) * ease;
    this.size += (size - this.size) * ease;
    this.turn += (turn - this.turn) * ease;
    this.seenTop = view.top;
    this.settled = true;
  }

  /** The mouse pushes the object away and a spring brings it back. */
  private float(delta: number, { leads }: Target, { mouse, calm }: View) {
    if (mouse && !calm && !leads) {
      const awayX = this.x + this.offset.x - mouse.x;
      const awayY = this.y + this.offset.y - mouse.y;
      const distance = Math.hypot(awayX, awayY);
      const radius = this.size * 0.75;
      if (distance < radius) {
        const push = ((radius - distance) * 9 * delta) / (distance + 1);
        this.velocity.x += awayX * push;
        this.velocity.y += awayY * push;
      }
    }
    this.velocity.addScaledVector(this.offset, -34 * delta);
    this.velocity.multiplyScalar(Math.exp(-4.2 * delta));
    this.offset.addScaledVector(this.velocity, delta);
  }

  private settleSpin(delta: number) {
    this.spinSpeed -= this.spinSpeed * 1.6 * delta;
    this.spin += this.spinSpeed * delta;
    if (Math.abs(this.spinSpeed) < 2.2) {
      const rest = Math.round(this.spin / FULL_TURN) * FULL_TURN;
      this.spin = damp(this.spin, rest, 3, delta);
    }
  }

  /** Off one side of the screen, then back in from the other. */
  private driveBy(delta: number, width: number) {
    if (!this.drive) return 0;
    this.drive += delta * DRIVE_SPEED;
    if (this.drive >= 1) {
      this.drive = 0;
      return 0;
    }
    const far = width + this.size * 3;
    return this.drive < 0.5
      ? far * (this.drive * 2) ** 3
      : -far * (2 - this.drive * 2) ** 3;
  }

  private pose(
    prop: Prop,
    now: number,
    driven: number,
    leads: boolean,
    view: View,
  ) {
    const { width, height, mouse } = view;
    const clock = view.calm ? 0 : now;
    const { kind } = this.placement;
    const direction = Math.sign(-this.turn) || 1;
    const x = this.x + this.offset.x + driven * direction;
    const y = this.y + this.offset.y + Math.sin(clock / 1100 + this.seed) * 7;
    const lookX = mouse ? clamp((mouse.x - x) / width, -0.5, 0.5) : 0;
    const lookY = mouse ? clamp((mouse.y - y) / height, -0.5, 0.5) : 0;
    const fromAbove = SEEN_FROM_ABOVE.has(kind);

    let heading = kind === "car" ? -this.turn * 1.5 : this.turn;
    if (this.drive) heading = direction * (Math.PI / 2);
    if (!prop.drives) heading += this.spin;

    prop.object.position.set(
      (x - width / 2) / 100,
      (height / 2 - y) / 100,
      leads ? 1 : 0,
    );
    prop.object.scale.setScalar((this.size / 260) * this.presence);
    prop.object.rotation.set(
      (fromAbove ? 0.3 : 0.08) +
        lookY * 0.5 +
        Math.sin(clock / 1700 + this.seed) * 0.06,
      heading + lookX * 0.6,
      Math.sin(clock / 1500 + this.seed) * 0.07 +
        (fromAbove ? 0 : this.turn * 0.35) +
        clamp(this.velocity.x / 2500, -0.4, 0.4),
    );
  }
}
