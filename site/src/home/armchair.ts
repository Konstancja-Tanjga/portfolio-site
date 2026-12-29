import {
  AmbientLight, BoxGeometry, CanvasTexture, CylinderGeometry, DirectionalLight, Group, HemisphereLight,
  MathUtils, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, MirroredRepeatWrapping,
  NeutralToneMapping, PCFSoftShadowMap, PerspectiveCamera, PlaneGeometry, RepeatWrapping, SRGBColorSpace,
  Scene, ShadowMaterial, TextureLoader, Vector3, WebGLRenderer,
} from "three";
import type { BufferGeometry, Material, Texture } from "three";

/**
 * The armchair from studiobukle.pl, ported from the client's site: boxes
 * softened in code, with the fabric mapped in metres, so a pattern keeps one
 * scale over the whole chair. Units are metres.
 *
 * Loaded on demand (Upholstery.tsx), so the page does not carry three.js.
 * It draws only when something changes, never in an idle loop.
 */
export type Fabric = { src: string; kind: "boucle" | "velour" | "print" };
export type Armchair = {
  /**
   * Resolves to true once the fabric is on the chair, to false when a later
   * call replaced it; rejects when its image does not load. `before` runs with the old fabric freshly drawn, the only moment
   * a WebGL canvas can be copied.
   */
  dress(fabric: Fabric, before?: () => void): Promise<boolean>;
  /** Radians. */
  turn(angle: number): void;
  resize(): void;
  dispose(): void;
};

/** A box with rounded edges and faces that may swell by `bulge`, with its UVs in metres. */
function softBox(w: number, h: number, d: number, r: number, bulge = 0, seg = 22): BufferGeometry {
  const g = new BoxGeometry(w, h, d, seg, seg, seg);
  const { position: P, normal: N, uv: UV } = g.attributes;
  const half = new Vector3(w / 2, h / 2, d / 2);
  const p0 = new Vector3(), n = new Vector3(), t1 = new Vector3(), t2 = new Vector3();
  const a = new Vector3(), b = new Vector3(), c = new Vector3();
  // From a point on the box to the point on the soft body. The swelling is
  // measured on the face's own axes, so it is gone at the edges.
  const soften = (p: Vector3, out: Vector3) => {
    const inner = new Vector3(
      MathUtils.clamp(p.x, -half.x + r, half.x - r),
      MathUtils.clamp(p.y, -half.y + r, half.y - r),
      MathUtils.clamp(p.z, -half.z + r, half.z - r),
    );
    const dir = p.clone().sub(inner).normalize();
    out.copy(inner).addScaledVector(dir, r);
    if (bulge) {
      const u = p.dot(t1) / Math.abs(half.dot(t1)), v = p.dot(t2) / Math.abs(half.dot(t2));
      out.addScaledVector(dir, bulge * Math.max(0, 1 - u * u) * Math.max(0, 1 - v * v));
    }
    return out;
  };
  const e = 0.002;
  for (let i = 0; i < P.count; i++) {
    p0.fromBufferAttribute(P, i);
    n.fromBufferAttribute(N, i);
    if (Math.abs(n.y) > 0.5) { t1.set(1, 0, 0); t2.crossVectors(n, t1); }
    else { t2.set(0, 1, 0); t1.crossVectors(t2, n); }
    UV.setXY(i, p0.dot(t1), p0.dot(t2));
    soften(p0, a);
    soften(b.copy(p0).addScaledVector(t1, e), b);
    soften(c.copy(p0).addScaledVector(t2, e), c);
    P.setXYZ(i, a.x, a.y, a.z);
    const normal = b.sub(a).cross(c.sub(a)).normalize();
    N.setXYZ(i, normal.x, normal.y, normal.z);
  }
  return g;
}

/** The mean colour of a plain swatch, 0 to 255 per channel. */
function meanColour(image: CanvasImageSource): [number, number, number] {
  const c = document.createElement("canvas");
  c.width = c.height = 32;
  const x = c.getContext("2d")!;
  x.drawImage(image, 0, 0, 32, 32);
  const d = x.getImageData(0, 0, 32, 32).data;
  const sum = [0, 0, 0];
  for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) sum[k] += d[i + k];
  return sum.map((v) => v / (d.length / 4)) as [number, number, number];
}

/** A plain fabric: the swatch's colour with a random grain, rough for bouclé and fine for velour. */
function plain([r, g, b]: [number, number, number], grain: number): CanvasTexture {
  const size = 256, c = document.createElement("canvas");
  c.width = c.height = size;
  const x = c.getContext("2d")!, im = x.createImageData(size, size);
  for (let i = 0; i < im.data.length; i += 4) {
    const s = 1 + (Math.random() - 0.5) * grain;
    im.data[i] = r * s; im.data[i + 1] = g * s; im.data[i + 2] = b * s; im.data[i + 3] = 255;
  }
  x.putImageData(im, 0, 0);
  return new CanvasTexture(c);
}

/** Throws when the browser has no WebGL. `onLost` runs when the graphics context is lost and does not come back. */
export function createArmchair(canvas: HTMLCanvasElement, onLost: () => void): Armchair {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 20);
  const sun = new DirectionalLight(0xfff4e2, 3);
  sun.position.set(-2.4, 3.2, 2.6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 8;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.012;
  Object.assign(sun.shadow.camera, { left: -1.4, right: 1.4, top: 1.6, bottom: -1.2, near: 0.5, far: 9 });
  scene.add(sun, new HemisphereLight(0xffffff, 0xcfc4ae, 1.5), new AmbientLight(0xffffff, 0.15));

  const fabric = new MeshPhysicalMaterial({ color: 0xffffff, roughness: 1 });
  const wood = new MeshStandardMaterial({ color: 0x5e412a, roughness: 0.5 });
  const chair = new Group();
  const part = (geo: BufferGeometry, x: number, y: number, z: number, rx = 0, mat: Material = fabric) => {
    const m = new Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.x = rx;
    m.castShadow = m.receiveShadow = true;
    chair.add(m);
    return m;
  };
  const LEG = 0.17;
  part(softBox(0.86, 0.2, 0.8, 0.05), 0, LEG + 0.1, 0); // the seat's frame
  part(softBox(0.6, 0.13, 0.66, 0.05, 0.022), 0, LEG + 0.26, 0.055); // the seat cushion
  const arm = softBox(0.13, 0.42, 0.8, 0.06, 0.008);
  part(arm, -0.365, LEG + 0.21, 0);
  part(arm, 0.365, LEG + 0.21, 0);
  part(softBox(0.86, 0.66, 0.15, 0.065), 0, LEG + 0.33, -0.335, -0.09); // the back
  part(softBox(0.6, 0.42, 0.13, 0.06, 0.03), 0, LEG + 0.5, -0.225, -0.16); // the back cushion
  const leg = new CylinderGeometry(0.02, 0.013, LEG, 20);
  for (const [x, z] of [[-0.37, 0.33], [0.37, 0.33], [-0.37, -0.33], [0.37, -0.33]]) {
    part(leg, x, LEG / 2, z, 0, wood).rotation.set(z > 0 ? 0.09 : -0.09, 0, x > 0 ? -0.09 : 0.09);
  }
  scene.add(chair);

  const floor = new Mesh(new PlaneGeometry(6, 6), new ShadowMaterial({ opacity: 0.22 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  // the soft dark patch where the chair stands
  const patch = document.createElement("canvas");
  patch.width = patch.height = 128;
  const px = patch.getContext("2d")!, gr = px.createRadialGradient(64, 64, 8, 64, 64, 62);
  gr.addColorStop(0, "rgba(40,30,15,0.45)");
  gr.addColorStop(1, "rgba(40,30,15,0)");
  px.fillStyle = gr;
  px.fillRect(0, 0, 128, 128);
  const contact = new Mesh(new PlaneGeometry(1.35, 1.25), new MeshBasicMaterial({ map: new CanvasTexture(patch), transparent: true, depthWrite: false, toneMapped: false }));
  contact.rotation.x = -Math.PI / 2;
  contact.position.y = 0.002;
  chair.add(contact);

  let frame = 0, gone = false, job = 0;
  const render = () => {
    if (!frame && !gone) frame = requestAnimationFrame(() => { frame = 0; renderer.render(scene, camera); });
  };

  // A phone may take the context from a page in the background. three rebuilds
  // its state when it returns, but this viewer has no loop, so it draws here.
  let wait = 0;
  const lost = () => { clearTimeout(wait); wait = window.setTimeout(onLost, 4000); };
  const restored = () => { clearTimeout(wait); render(); };
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", restored);

  type Dressed = { map: Texture; rgb?: [number, number, number] };
  const wardrobe = new Map<string, Promise<Dressed>>();
  const loader = new TextureLoader();
  const fetchFabric = ({ src, kind }: Fabric): Promise<Dressed> => {
    const kept = wardrobe.get(src);
    if (kept) return kept;
    const made = loader.loadAsync(src).then((swatch) => {
      const rgb = kind === "print" ? undefined : meanColour(swatch.image as CanvasImageSource);
      const map = rgb ? plain(rgb, kind === "boucle" ? 0.42 : 0.1) : swatch;
      map.colorSpace = SRGBColorSpace;
      map.wrapS = map.wrapT = rgb ? MirroredRepeatWrapping : RepeatWrapping;
      map.anisotropy = 8;
      // how many metres of furniture one image covers; a print repeats at 55 cm
      const tile = kind === "print" ? 0.55 : kind === "boucle" ? 0.5 : 0.3;
      map.repeat.set(1 / tile, 1 / tile);
      return { map, rgb };
    });
    wardrobe.set(src, made);
    made.catch(() => wardrobe.delete(src)); // a failed load may be tried again
    return made;
  };

  return {
    async dress(f, before) {
      const mine = ++job;
      const { map, rgb } = await fetchFabric(f);
      if (gone || mine !== job) return false; // a later swatch was chosen meanwhile
      if (before) { renderer.render(scene, camera); before(); }
      const velour = f.kind === "velour", boucle = f.kind === "boucle";
      fabric.map = map;
      fabric.bumpMap = boucle ? map : null;
      fabric.bumpScale = boucle ? 2.5 : 0;
      // velour: the pile shines in the fabric's own colour, without a highlight
      fabric.sheen = velour ? 0.9 : 0.2;
      fabric.sheenRoughness = velour ? 0.45 : 0.6;
      const [r, g, b] = (rgb ?? [110, 105, 95]).map((c) => Math.min(1, (c / 255) * 1.8));
      fabric.sheenColor.setRGB(r, g, b, SRGBColorSpace);
      fabric.specularIntensity = velour ? 0.15 : 0.3;
      fabric.needsUpdate = true;
      renderer.render(scene, camera); // now, so a wipe over it can start at once
      return true;
    },
    turn(angle) {
      chair.rotation.y = angle;
      render();
    },
    resize() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const view = 2 * Math.tan(MathUtils.degToRad(camera.fov / 2));
      const away = Math.max(1.3 / view, 1.45 / (view * camera.aspect));
      camera.position.set(0, 0.95, away + 0.3);
      camera.lookAt(0, 0.47, 0);
      camera.updateProjectionMatrix();
      render();
    },
    dispose() {
      gone = true;
      cancelAnimationFrame(frame);
      clearTimeout(wait);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      scene.traverse((o) => {
        if (o instanceof Mesh) { o.geometry.dispose(); (o.material as Material).dispose(); }
      });
      for (const d of wardrobe.values()) d.then(({ map }) => map.dispose(), () => {});
      renderer.dispose();
    },
  };
}
