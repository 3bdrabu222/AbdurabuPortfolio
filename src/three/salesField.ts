import {
  BoxGeometry, BufferAttribute, Color, DirectionalLight, DynamicDrawUsage, Fog, HemisphereLight, InstancedMesh, Matrix4, MeshStandardMaterial,
  PerspectiveCamera, PointLight, Raycaster, Scene, Vector2, WebGLRenderer,
} from 'three';

export interface SalesField {
  /** Pointer position inside the canvas, 0 to 1 on both axes. Returns the day under it. */
  point: (x: number, y: number) => number | null;
  leave: () => void;
  dispose: () => void;
}

const DAY = 86_400_000;
const GAP = 1;
// A long lens keeps the outer columns upright.
const FOV = 9;
const LOW = new Color('#8a5a10');
const HIGH = new Color('#ffd21f');
const PICKED = new Color('#ffffff');

/**
 * One column per trading day: weeks run left to right, weekdays front to back, height is that day's revenue.
 * Throws when the browser has no usable GPU. `onFail` is called if it proves too slow or the context is lost.
 */
export function createSalesField(canvas: HTMLCanvasElement, days: [string, number][], onFail: () => void): SalesField {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const scene = new Scene();
  scene.fog = new Fog('#0b0a09', 1, 100);
  scene.add(new HemisphereLight('#fff6dd', '#2a1c06', 1.5));
  const sun = new DirectionalLight('#ffffff', 3.4);
  sun.position.set(-22, 20, 26);
  scene.add(sun);
  const lamp = new PointLight('#fff0b8', 0, 16, 1.2);
  scene.add(lamp);
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 300);

  const time = days.map(([d]) => Date.parse(`${d}T00:00Z`));
  const monday = (t: number) => t - ((new Date(t).getUTCDay() + 6) % 7) * DAY;
  const first = monday(time[0]);
  const weeks = Math.round((monday(time[time.length - 1]) - first) / (7 * DAY)) + 1;
  const max = Math.max(...days.map((d) => d[1]));
  // The shop closed on Saturdays, so Sunday takes the sixth row.
  const cells = days.map(([, v], i) => ({
    week: Math.round((monday(time[i]) - first) / (7 * DAY)),
    row: Math.min(5, (new Date(time[i]).getUTCDay() + 6) % 7),
    share: v / max,
  }));

  const box = new BoxGeometry(0.66, 1, 0.66).translate(0, 0.5, 0);
  // Dark at the foot, full colour at the top, so the field seems to rise out of the page.
  const height = box.attributes.position;
  const shade = new Float32Array(height.count * 3);
  for (let i = 0; i < height.count; i++) shade.fill(height.getY(i) > 0.5 ? 1 : 0.07, i * 3, i * 3 + 3);
  box.setAttribute('color', new BufferAttribute(shade, 3));
  const material = new MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.1 });
  const columns = new InstancedMesh(box, material, cells.length);
  columns.instanceMatrix.setUsage(DynamicDrawUsage);
  const tint = new Color();
  const paint = (i: number, picked = false) => columns.setColorAt(i, picked ? PICKED : tint.lerpColors(LOW, HIGH, Math.min(1, cells[i].share * 1.7)));
  cells.forEach((_, i) => paint(i));
  scene.add(columns);

  let tall = 8;
  let grown = 0;
  const matrix = new Matrix4();
  const place = () => {
    cells.forEach((c, i) => {
      const t = Math.min(1, Math.max(0, grown * 1.9 - (c.week / weeks) * 0.9));
      const h = Math.max(0.04, c.share * tall * (1 - (1 - t) ** 3));
      matrix.makeScale(1, h, 1).setPosition((c.week - (weeks - 1) / 2) * GAP, 0, (2.5 - c.row) * GAP);
      columns.setMatrixAt(i, matrix);
    });
    columns.instanceMatrix.needsUpdate = true;
    columns.computeBoundingSphere();
  };

  let distance = 30;
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const slope = 2 * Math.tan((FOV * Math.PI) / 360);
    distance = (weeks * GAP * 0.95) / (slope * camera.aspect) + 3;
    // Narrow screens see the field from further away, so the columns are stretched to stay readable.
    tall = Math.min(26, distance * slope * 0.66);
    const fog = scene.fog as Fog;
    fog.near = distance; fog.far = distance + 14;
    place();
    wake();
  };

  const target = { x: 0, y: 0, scroll: 0, lamp: 0 };
  const now = { x: 0, y: 0, scroll: 0, lamp: 0 };
  let frame = 0, last = 0, visible = true, slow = 0, painted = 0;

  const draw = (at: number) => {
    frame = 0;
    const gap = last ? at - last : 16;
    last = at;
    // Several long frames in a row mean the device cannot keep up.
    slow = gap > 70 && gap < 1000 ? slow + 1 : 0;
    if (slow > 12) { onFail(); return; }
    const step = Math.min(gap, 50) / 1000;
    if (grown < 1) { grown = Math.min(1, grown + step / 1.9); place(); }
    let rest = 0;
    for (const k of ['x', 'y', 'scroll', 'lamp'] as const) {
      const d = target[k] - now[k];
      now[k] += d * (1 - Math.exp(-step * 5));
      rest = Math.max(rest, Math.abs(d));
    }
    // Scrolling lifts the camera until the field reads as a calendar seen from above.
    const pitch = 0.3 + now.scroll * 0.75 + now.y * 0.07;
    const yaw = now.x * 0.13;
    camera.position.set(Math.sin(yaw) * Math.cos(pitch) * distance, Math.sin(pitch) * distance, Math.cos(yaw) * Math.cos(pitch) * distance);
    camera.lookAt(0, distance * Math.tan((FOV * Math.PI) / 360) * 0.8 * (1 - now.scroll), 0);
    lamp.intensity = now.lamp * 26;
    lamp.position.set(now.x * weeks * 0.5, tall * 0.7, 6);
    renderer.render(scene, camera);
    painted += 1;
    if (painted === 1) canvas.dataset.ready = 'true';
    if (visible && (grown < 1 || rest > 0.0015)) wake(); else last = 0;
  };
  function wake() { if (!frame && visible) frame = requestAnimationFrame(draw); }

  const onScroll = () => { target.scroll = Math.min(1, scrollY / innerHeight); wake(); };
  const lost = (e: Event) => { e.preventDefault(); onFail(); };
  const sizes = new ResizeObserver(resize);
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); });
  sizes.observe(canvas);
  seen.observe(canvas);
  addEventListener('scroll', onScroll, { passive: true });
  canvas.addEventListener('webglcontextlost', lost);

  const ray = new Raycaster();
  const spot = new Vector2();
  let picked: number | null = null;
  const pick = (i: number | null) => {
    if (i === picked) return;
    if (picked !== null) paint(picked);
    if (i !== null) paint(i, true);
    picked = i;
    columns.instanceColor!.needsUpdate = true;
  };

  resize();
  onScroll();
  return {
    point(x, y) {
      Object.assign(target, { x: x * 2 - 1, y: y * 2 - 1, lamp: 1 });
      ray.setFromCamera(spot.set(x * 2 - 1, 1 - y * 2), camera);
      pick(ray.intersectObject(columns)[0]?.instanceId ?? null);
      wake();
      return picked;
    },
    leave() { Object.assign(target, { x: 0, y: 0, lamp: 0 }); pick(null); wake(); },
    dispose() {
      visible = false;
      cancelAnimationFrame(frame);
      sizes.disconnect(); seen.disconnect();
      removeEventListener('scroll', onScroll);
      canvas.removeEventListener('webglcontextlost', lost);
      columns.dispose(); box.dispose(); material.dispose(); renderer.dispose();
    },
  };
}
