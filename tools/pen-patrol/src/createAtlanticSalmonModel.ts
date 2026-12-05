import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { BokehPass } from 'three/examples/jsm/postprocessing/BokehPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export type ProceduralModelOptions = {
  wireframe?: boolean;
  castShadow?: boolean;
  receiveShadow?: boolean;
  textureSize?: number;
  textureAnisotropy?: number;
  qualityPriority?: 'reference-fidelity' | 'balanced';
};

export type ProceduralModelRuntime = {
  nodes: Record<string, THREE.Object3D>;
  meshes: Record<string, THREE.Mesh>;
  sockets: Record<string, THREE.Object3D>;
  colliders: Record<string, unknown>;
  destructionGroups: Record<string, THREE.Object3D[]>;
};

type SculptMaterialSpec = Record<string, any>;

// Paint declared colour regions into the vertex-colour attribute.
//
// WHY VERTEX COLOUR AND NOT A TEXTURE. A subject whose identity is a set of flat colour regions
// with hard boundaries -- a blaze, a bib, a sock, a livery stripe -- needs those boundaries placed
// to a measured position. This pipeline emits code and no image assets, so a texture is not
// available to place them with; a single root-to-tip ramp cannot express a shaped region. Per-
// vertex colour driven by a declared shape is the remaining honest representation, and it is the
// one the boundary gate can measure BEFORE a browser is involved.
//
// The maths here is a transcription of forge/_shared/vertex_paint.py, and
// forge/tests/test_vertex_paint.py holds the two to the same numbers on a fixture. Editing one
// side without the other turns a gated boundary into an ungated one, which is exactly the failure
// the shared implementation exists to prevent.
//
// Regions are evaluated in the component's own local space AFTER its real dimensions have been
// applied to the vertex data, so every coordinate below is in the same units as the component's
// measured dimensions rather than in a unit cube.
type VertexPaintRegion = {
  id: string;
  kind: 'axis-band' | 'ellipsoid' | 'tapered-capsule';
  color: string;
  softness: number;
  axis?: 'x' | 'y' | 'z';
  min?: number;
  max?: number;
  center?: [number, number, number];
  radii?: [number, number, number];
  start?: [number, number, number];
  end?: [number, number, number];
  startRadius?: number;
  endRadius?: number;
};

function vertexPaintSmoothstep(edge0: number, edge1: number, value: number): number {
  if (edge1 <= edge0) return value < edge1 ? 0 : 1;
  let t = (value - edge0) / (edge1 - edge0);
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  return t * t * (3 - 2 * t);
}

function vertexPaintSignedDistance(
  region: VertexPaintRegion,
  x: number,
  y: number,
  z: number,
): number {
  if (region.kind === 'axis-band') {
    const value = region.axis === 'x' ? x : region.axis === 'z' ? z : y;
    const low = region.min as number;
    const high = region.max as number;
    if (value < low) return low - value;
    if (value > high) return value - high;
    return -Math.min(value - low, high - value);
  }
  if (region.kind === 'ellipsoid') {
    const [cx, cy, cz] = region.center as [number, number, number];
    const [rx, ry, rz] = region.radii as [number, number, number];
    const q = Math.sqrt(
      ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + ((z - cz) / rz) ** 2,
    );
    return (q - 1) * Math.min(rx, ry, rz);
  }
  const [ax, ay, az] = region.start as [number, number, number];
  const [bx, by, bz] = region.end as [number, number, number];
  const abx = bx - ax;
  const aby = by - ay;
  const abz = bz - az;
  const denominator = abx * abx + aby * aby + abz * abz;
  let t = denominator > 0
    ? ((x - ax) * abx + (y - ay) * aby + (z - az) * abz) / denominator
    : 0;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  const distance = Math.sqrt(
    (x - (ax + abx * t)) ** 2 + (y - (ay + aby * t)) ** 2 + (z - (az + abz * t)) ** 2,
  );
  const startRadius = region.startRadius as number;
  const endRadius = region.endRadius as number;
  return distance - (startRadius + (endRadius - startRadius) * t);
}

function vertexPaintWeight(region: VertexPaintRegion, x: number, y: number, z: number): number {
  const distance = vertexPaintSignedDistance(region, x, y, z);
  if (region.softness <= 0) return distance <= 0 ? 1 : 0;
  return 1 - vertexPaintSmoothstep(-region.softness * 0.5, region.softness * 0.5, distance);
}

function applyVertexPaint(
  geometry: THREE.BufferGeometry,
  baseColor: string,
  regions: VertexPaintRegion[],
): void {
  const position = geometry.getAttribute('position') as THREE.BufferAttribute;
  const values = new Float32Array(position.count * 3);
  const base = new THREE.Color(baseColor);
  const target = new THREE.Color();
  const mixed = new THREE.Color();
  const regionColors = regions.map((region) => new THREE.Color(region.color));

  for (let i = 0; i < position.count; i += 1) {
    const x = position.getX(i);
    const y = position.getY(i);
    const z = position.getZ(i);
    mixed.copy(base);
    for (let r = 0; r < regions.length; r += 1) {
      const weight = vertexPaintWeight(regions[r], x, y, z);
      if (weight <= 0) continue;
      target.copy(regionColors[r]);
      mixed.lerp(target, weight);
    }
    values[i * 3] = mixed.r;
    values[i * 3 + 1] = mixed.g;
    values[i * 3 + 2] = mixed.b;
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(values, 3));
}

// bevelEnabled defaults to true on THREE.ExtrudeGeometry and rounds every
// corner — sharp/pointed profiles (blades, fork tines, spikes) need
// bevelEnabled: false plus lineTo()-only path segments near the tip, since a
// curve command cannot produce a true converging point.
function buildExtrudeShape(points: [number, number][], holes?: [number, number][][]): THREE.Shape {
  const shape = new THREE.Shape();
  if (points.length > 0) {
    shape.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i += 1) {
      shape.lineTo(points[i][0], points[i][1]);
    }
  }
  // Cutouts (e.g. an oval wire-cutter hole) as THREE.Path added to shape.holes —
  // dep-free boolean subtraction via the tessellator, no CSG library needed.
  for (const loop of holes ?? []) {
    if (loop.length < 3) continue;
    const path = new THREE.Path();
    path.moveTo(loop[0][0], loop[0][1]);
    for (let i = 1; i < loop.length; i += 1) path.lineTo(loop[i][0], loop[i][1]);
    path.closePath();
    shape.holes.push(path);
  }
  return shape;
}

// Build an N-gon oval loop (for hole authoring from a compact {cx,cy,rx,ry} descriptor).
function ovalLoop(cx: number, cy: number, rx: number, ry: number, seg = 24): [number, number][] {
  const loop: [number, number][] = [];
  for (let i = 0; i < seg; i += 1) {
    const a = (i / seg) * Math.PI * 2;
    loop.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
  }
  return loop;
}

function buildExtrudeGeometry(profile: { points: [number, number][]; depth: number; holes?: [number, number][][]; ovalHoles?: { cx: number; cy: number; rx: number; ry: number }[] }): THREE.ExtrudeGeometry {
  const holes = [...(profile.holes ?? []), ...((profile.ovalHoles ?? []).map((o) => ovalLoop(o.cx, o.cy, o.rx, o.ry)))];
  const shape = buildExtrudeShape(profile.points, holes);
  return new THREE.ExtrudeGeometry(shape, {
    depth: profile.depth,
    bevelEnabled: false,
    steps: 1,
  });
}

function buildLatheGeometry(profile: { points: [number, number][]; segments?: number }): THREE.LatheGeometry {
  const points = profile.points.map(([x, y]) => new THREE.Vector2(Math.max(0.0001, x), y));
  return new THREE.LatheGeometry(points, profile.segments ?? 24);
}

function hashString(value: string): number {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function readLayerNumber(value: unknown, keys: string[], fallback: number): number {
  if (typeof value === 'number') return value;
  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    for (const key of keys) {
      if (typeof record[key] === 'number') return record[key] as number;
    }
  }
  return fallback;
}

function hexToRgb(hex: string): [number, number, number] {
  const normalized = /^#[0-9a-f]{3}$/i.test(hex)
    ? '#' + hex.slice(1).split('').map((part) => part + part).join('')
    : hex;
  const value = /^#[0-9a-f]{6}$/i.test(normalized) ? Number.parseInt(normalized.slice(1), 16) : 0x8a7a5f;
  return [clampAlbedoChannel((value >> 16) & 255), clampAlbedoChannel((value >> 8) & 255), clampAlbedoChannel(value & 255)];
}

function materialPalette(spec: SculptMaterialSpec): string[] {
  const palette = spec.colorVariation?.palette;
  if (Array.isArray(palette) && palette.length > 0) return palette.filter((value) => typeof value === 'string');
  const secondary = spec.albedo?.secondary;
  const colors = [spec.baseColor ?? spec.color ?? spec.albedo?.dominant, ...(Array.isArray(secondary) ? secondary : [])];
  return colors.filter((value): value is string => typeof value === 'string' && value.startsWith('#'));
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function clampAlbedoChannel(value: number): number {
  return Math.max(30, Math.min(240, Math.round(value)));
}

function clampPbrF0(value: number): number {
  return Math.max(0.02, Math.min(1, value));
}

function clampPbrIor(value: number): number {
  return Math.max(1, Math.min(2.5, value));
}

function clampPbrMetalness(value: number): number {
  return value >= 0.5 ? 1 : 0;
}

function clampedAlbedoColor(spec: SculptMaterialSpec): THREE.Color {
  const source = typeof spec.baseColor === 'string' ? spec.baseColor : '#8A7A5F';
  // setStyle with an explicit SRGBColorSpace, NOT the numeric constructor.
  //
  // `new THREE.Color(r, g, b)` treats its arguments as LINEAR working-space components,
  // while an authored `baseColor` hex is sRGB. Feeding one to the other skipped the
  // transfer function and lifted every dark albedo: #2e2a28, authored as a near-black
  // vinyl, rendered at roughly sRGB 0.46 — a mid grey. The error is largest exactly where
  // it matters most, because the transfer curve is steepest near black.
  return new THREE.Color().setStyle(source, THREE.SRGBColorSpace);
}

function smoothCurve(value: number): number {
  return value * value * (3 - 2 * value);
}

function periodicHash(x: number, y: number, seed: number, periodX: number, periodY: number): number {
  const wrappedX = ((x % periodX) + periodX) % periodX;
  const wrappedY = ((y % periodY) + periodY) % periodY;
  let value = Math.imul(wrappedX + seed * 17, 374761393) ^ Math.imul(wrappedY + seed * 31, 668265263);
  value = Math.imul(value ^ (value >>> 13), 1274126177);
  return ((value ^ (value >>> 16)) >>> 0) / 4294967295;
}

function periodicValueNoise(u: number, v: number, seed: number, periodX: number, periodY: number): number {
  const x = u * periodX;
  const y = v * periodY;
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const tx = smoothCurve(x - x0);
  const ty = smoothCurve(y - y0);
  const a = periodicHash(x0, y0, seed, periodX, periodY);
  const b = periodicHash(x0 + 1, y0, seed, periodX, periodY);
  const c = periodicHash(x0, y0 + 1, seed, periodX, periodY);
  const d = periodicHash(x0 + 1, y0 + 1, seed, periodX, periodY);
  return THREE.MathUtils.lerp(THREE.MathUtils.lerp(a, b, tx), THREE.MathUtils.lerp(c, d, tx), ty);
}

type SurfaceBand = {
  frequency: number;
  amplitude: number;
  stretchX: number;
  stretchY: number;
  ridge: boolean;
};

function surfaceBands(spec: SculptMaterialSpec): SurfaceBand[] {
  const source = Array.isArray(spec.surfaceFrequencyBands) ? spec.surfaceFrequencyBands : [];
  const parsed = source.flatMap((item: unknown) => {
    if (!item || typeof item !== 'object') return [];
    const band = item as Record<string, unknown>;
    const frequency = typeof band.frequency === 'number' ? band.frequency : 0;
    const amplitude = typeof band.amplitude === 'number' ? band.amplitude : 0;
    if (frequency <= 0 || amplitude <= 0) return [];
    const stretch = Array.isArray(band.stretch) ? band.stretch : [1, 1];
    const description = `${String(band.pattern ?? '')} ${String(band.role ?? '')}`.toLowerCase();
    return [{
      frequency,
      amplitude,
      stretchX: typeof stretch[0] === 'number' ? Math.max(0.1, stretch[0]) : 1,
      stretchY: typeof stretch[1] === 'number' ? Math.max(0.1, stretch[1]) : 1,
      ridge: /(ridge|groove|grain|fiber|striated|crack)/.test(description),
    }];
  });
  return parsed.length > 0 ? parsed : [
    { frequency: 2, amplitude: 0.42, stretchX: 1, stretchY: 1, ridge: false },
    { frequency: 12, amplitude: 0.22, stretchX: 1, stretchY: 1, ridge: false },
    { frequency: 56, amplitude: 0.08, stretchX: 1, stretchY: 1, ridge: false },
  ];
}

function sampleSurface(u: number, v: number, bands: SurfaceBand[], seed: number): number {
  let value = 0;
  let weight = 0;
  for (let index = 0; index < bands.length; index += 1) {
    const band = bands[index];
    const periodX = Math.max(1, Math.round(band.frequency * band.stretchX));
    const periodY = Math.max(1, Math.round(band.frequency * band.stretchY));
    let sample = periodicValueNoise(u, v, seed + index * 1013, periodX, periodY);
    if (band.ridge) sample = 1 - Math.abs(sample * 2 - 1);
    value += sample * band.amplitude;
    weight += band.amplitude;
  }
  return weight > 0 ? clamp01(value / weight) : 0.5;
}

function mixPalette(colors: [number, number, number][], value: number): [number, number, number] {
  if (colors.length === 1) return colors[0];
  const scaled = clamp01(value) * (colors.length - 1);
  const index = Math.min(colors.length - 2, Math.floor(scaled));
  const mix = scaled - index;
  const a = colors[index];
  const b = colors[index + 1];
  return [
    Math.round(THREE.MathUtils.lerp(a[0], b[0], mix)),
    Math.round(THREE.MathUtils.lerp(a[1], b[1], mix)),
    Math.round(THREE.MathUtils.lerp(a[2], b[2], mix)),
  ];
}

type ColorGradientStop = { offset: number; color: string };
type ColorGradientSpec = {
  type: 'linear' | 'radial';
  axis: [number, number];
  stops: ColorGradientStop[];
};

function parseRgba(value: string): [number, number, number] {
  const match = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(value);
  if (!match) return [138, 122, 95];
  return [clampAlbedoChannel(Number(match[1])), clampAlbedoChannel(Number(match[2])), clampAlbedoChannel(Number(match[3]))];
}

// Analytical per-pixel gradient sample. The extraction schema's colorGradient carries
// exact rgba(...) stop colors (see extract_part_color_recipe.py), so this samples the
// same trend directly in JS math rather than round-tripping through a Canvas 2D
// createLinearGradient/createRadialGradient object — same visual result, and it composes
// directly with the existing noise/height-correlated colorVariation blend below.
function sampleColorGradient(gradient: ColorGradientSpec, u: number, v: number): [number, number, number] {
  const stops = gradient.stops.length >= 2 ? gradient.stops : [{ offset: 0, color: 'rgba(138,122,95,1)' }, { offset: 1, color: 'rgba(138,122,95,1)' }];
  let t: number;
  if (gradient.type === 'radial') {
    const [cx, cy] = gradient.axis;
    const dx = u - cx;
    const dy = v - cy;
    const maxRadius = Math.max(0.001, Math.hypot(Math.max(cx, 1 - cx), Math.max(cy, 1 - cy)));
    t = clamp01(Math.hypot(dx, dy) / maxRadius);
  } else {
    const [ax, ay] = gradient.axis;
    const projection = (u - 0.5) * ax + (v - 0.5) * ay;
    const maxProjection = 0.5 * (Math.abs(ax) + Math.abs(ay)) || 0.5;
    t = clamp01(projection / maxProjection + 0.5);
  }
  const scaled = t * (stops.length - 1);
  const index = Math.min(stops.length - 2, Math.max(0, Math.floor(scaled)));
  const mix = scaled - index;
  const a = parseRgba(stops[index].color);
  const b = parseRgba(stops[index + 1].color);
  return [
    THREE.MathUtils.lerp(a[0], b[0], mix),
    THREE.MathUtils.lerp(a[1], b[1], mix),
    THREE.MathUtils.lerp(a[2], b[2], mix),
  ];
}

function writePixel(data: Uint8ClampedArray, offset: number, red: number, green: number, blue: number): void {
  data[offset] = Math.max(0, Math.min(255, Math.round(red)));
  data[offset + 1] = Math.max(0, Math.min(255, Math.round(green)));
  data[offset + 2] = Math.max(0, Math.min(255, Math.round(blue)));
  data[offset + 3] = 255;
}

function makeCanvas(size: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  return canvas;
}

function createMapTexture(
  canvas: HTMLCanvasElement,
  colorSpace: THREE.ColorSpace,
  spec: SculptMaterialSpec,
  options: ProceduralModelOptions,
): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  const projection = spec.textureProjection && typeof spec.textureProjection === 'object' ? spec.textureProjection : {};
  const repeat = Array.isArray(projection.repeat) ? projection.repeat : [2, 2];
  texture.colorSpace = colorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(
    typeof repeat[0] === 'number' ? repeat[0] : 2,
    typeof repeat[1] === 'number' ? repeat[1] : 2,
  );
  texture.anisotropy = Math.max(1, Math.round(options.textureAnisotropy ?? projection.anisotropy ?? 8));
  texture.needsUpdate = true;
  return texture;
}

type ProceduralTextureSet = {
  albedo: THREE.Texture;
  roughness: THREE.Texture;
  height: THREE.Texture;
  normal: THREE.Texture;
  ao: THREE.Texture;
  source: 'reference-pixel-extraction' | 'procedural';
};

function referenceMapUrl(spec: SculptMaterialSpec, channel: string): string | null {
  const reference = spec.referencePbr;
  if (!reference || typeof reference !== 'object') return null;
  if (reference.usable === false) return null;
  const confidence = typeof reference.confidence === 'number'
    ? reference.confidence
    : (typeof reference.estimatedFidelity === 'number' ? reference.estimatedFidelity : 0);
  const threshold = typeof reference.targetThreshold === 'number' ? reference.targetThreshold : 0.7;
  if (confidence < threshold) return null;
  const maps = reference.maps;
  if (!maps || typeof maps !== 'object') return null;
  const map = (maps as Record<string, unknown>)[channel];
  if (!map || typeof map !== 'object') return null;
  const record = map as Record<string, unknown>;
  const url = typeof record.url === 'string' && record.url.trim() ? record.url : record.path;
  return typeof url === 'string' && url.trim() ? url : null;
}

function createLoadedMapTexture(
  url: string,
  colorSpace: THREE.ColorSpace,
  spec: SculptMaterialSpec,
  options: ProceduralModelOptions,
): THREE.Texture {
  const texture = new THREE.TextureLoader().load(url);
  const projection = spec.textureProjection && typeof spec.textureProjection === 'object' ? spec.textureProjection : {};
  const repeat = Array.isArray(projection.repeat) ? projection.repeat : [1, 1];
  texture.colorSpace = colorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(
    typeof repeat[0] === 'number' ? repeat[0] : 1,
    typeof repeat[1] === 'number' ? repeat[1] : 1,
  );
  texture.anisotropy = Math.max(1, Math.round(options.textureAnisotropy ?? projection.anisotropy ?? 8));
  texture.needsUpdate = true;
  return texture;
}

function makeReferenceTextureSet(spec: SculptMaterialSpec, options: ProceduralModelOptions): ProceduralTextureSet | null {
  const albedo = referenceMapUrl(spec, 'albedo');
  const roughness = referenceMapUrl(spec, 'roughness');
  const height = referenceMapUrl(spec, 'height');
  const normal = referenceMapUrl(spec, 'normal');
  const ao = referenceMapUrl(spec, 'ao');
  if (!albedo || !roughness || !height || !normal || !ao) return null;
  return {
    albedo: createLoadedMapTexture(albedo, THREE.SRGBColorSpace, spec, options),
    roughness: createLoadedMapTexture(roughness, THREE.NoColorSpace, spec, options),
    height: createLoadedMapTexture(height, THREE.NoColorSpace, spec, options),
    normal: createLoadedMapTexture(normal, THREE.NoColorSpace, spec, options),
    ao: createLoadedMapTexture(ao, THREE.NoColorSpace, spec, options),
    source: 'reference-pixel-extraction',
  };
}

function makeProceduralTextureSet(
  id: string,
  spec: SculptMaterialSpec,
  options: ProceduralModelOptions,
): ProceduralTextureSet | null {
  if (typeof document === 'undefined') return null;
  const qualityFirst = (options.qualityPriority ?? 'reference-fidelity') === 'reference-fidelity';
  const requested = options.textureSize ?? spec.textureResolution;
  const requestedSize = typeof requested === 'number' && Number.isFinite(requested)
    ? requested
    : (qualityFirst ? 1024 : 512);
  const size = Math.max(256, Math.min(2048, 2 ** Math.round(Math.log2(requestedSize))));
  const canvases = {
    albedo: makeCanvas(size),
    roughness: makeCanvas(size),
    height: makeCanvas(size),
    normal: makeCanvas(size),
    ao: makeCanvas(size),
  };
  const contexts = {
    albedo: canvases.albedo.getContext('2d'),
    roughness: canvases.roughness.getContext('2d'),
    height: canvases.height.getContext('2d'),
    normal: canvases.normal.getContext('2d'),
    ao: canvases.ao.getContext('2d'),
  };
  if (!contexts.albedo || !contexts.roughness || !contexts.height || !contexts.normal || !contexts.ao) return null;
  const images = {
    albedo: contexts.albedo.createImageData(size, size),
    roughness: contexts.roughness.createImageData(size, size),
    height: contexts.height.createImageData(size, size),
    normal: contexts.normal.createImageData(size, size),
    ao: contexts.ao.createImageData(size, size),
  };
  const seed = hashString(id);
  const bands = surfaceBands(spec);
  const heightField = new Float32Array(size * size);
  const roughnessField = new Float32Array(size * size);
  const palette = materialPalette(spec);
  const fallback = typeof spec.baseColor === 'string' ? spec.baseColor : '#8A7A5F';
  const colors = (palette.length >= 2 ? palette : [fallback, '#6E614B', '#A08F70']).map(hexToRgb);
  const baseRoughness = clamp01(readLayerNumber(spec.roughness, ['base'], 0.76));
  const roughnessVariation = clamp01(readLayerNumber(spec.roughness, ['variation'], 0.18));
  const colorAmplitude = clamp01(readLayerNumber(spec.colorVariation, ['amplitude', 'variation'], 0.18));
  const heightCorrelation = clamp01(readLayerNumber(spec.colorVariation, ['heightCorrelation'], 0.3));
  const colorGradient: ColorGradientSpec | undefined = spec.colorGradient;
  for (let y = 0; y < size; y += 1) {
    const v = y / size;
    for (let x = 0; x < size; x += 1) {
      const u = x / size;
      const index = y * size + x;
      const height = sampleSurface(u, v, bands, seed + 101);
      const roughNoise = sampleSurface(u, v, bands, seed + 7001);
      const colorNoise = sampleSurface(u, v, bands, seed + 15013);
      heightField[index] = height;
      roughnessField[index] = clamp01(baseRoughness + (roughNoise - 0.5) * roughnessVariation * 2);
      let color: [number, number, number];
      if (colorGradient) {
        // Evidence-derived spatial gradient (Plan 1.3 Workstream C) takes priority
        // over the noise-based palette blend below — it is a measured trend, not a guess.
        color = sampleColorGradient(colorGradient, u, v);
      } else {
        const paletteValue = clamp01(
          0.5 + (colorNoise - 0.5) * colorAmplitude * 2 + (height - 0.5) * heightCorrelation
        );
        color = mixPalette(colors, paletteValue);
      }
      writePixel(images.albedo.data, index * 4, color[0], color[1], color[2]);
    }
  }
  const normalStrength = Math.max(0.05, readLayerNumber(spec.normal, ['strength', 'amplitude'], 0.35));
  const aoStrength = clamp01(readLayerNumber(spec.ambientOcclusion, ['cavityStrength', 'strength'], 0.35));
  for (let y = 0; y < size; y += 1) {
    const up = ((y - 1 + size) % size) * size;
    const down = ((y + 1) % size) * size;
    for (let x = 0; x < size; x += 1) {
      const left = (x - 1 + size) % size;
      const right = (x + 1) % size;
      const index = y * size + x;
      const center = heightField[index];
      const dx = (heightField[y * size + right] - heightField[y * size + left]) * normalStrength * 6;
      const dy = (heightField[down + x] - heightField[up + x]) * normalStrength * 6;
      const inverseLength = 1 / Math.sqrt(dx * dx + dy * dy + 1);
      const normalX = -dx * inverseLength;
      const normalY = -dy * inverseLength;
      const normalZ = inverseLength;
      const neighborAverage = (
        heightField[y * size + left] + heightField[y * size + right]
        + heightField[up + x] + heightField[down + x]
      ) * 0.25;
      const cavity = Math.max(0, neighborAverage - center);
      const ao = clamp01(1 - aoStrength * (cavity * 12 + (1 - center) * 0.16));
      const offset = index * 4;
      const heightByte = center * 255;
      const roughnessByte = roughnessField[index] * 255;
      writePixel(images.height.data, offset, heightByte, heightByte, heightByte);
      writePixel(images.roughness.data, offset, roughnessByte, roughnessByte, roughnessByte);
      writePixel(
        images.normal.data, offset,
        (normalX * 0.5 + 0.5) * 255,
        (normalY * 0.5 + 0.5) * 255,
        (normalZ * 0.5 + 0.5) * 255,
      );
      writePixel(images.ao.data, offset, ao * 255, ao * 255, ao * 255);
    }
  }
  contexts.albedo.putImageData(images.albedo, 0, 0);
  contexts.roughness.putImageData(images.roughness, 0, 0);
  contexts.height.putImageData(images.height, 0, 0);
  contexts.normal.putImageData(images.normal, 0, 0);
  contexts.ao.putImageData(images.ao, 0, 0);
  return {
    albedo: createMapTexture(canvases.albedo, THREE.SRGBColorSpace, spec, options),
    roughness: createMapTexture(canvases.roughness, THREE.NoColorSpace, spec, options),
    height: createMapTexture(canvases.height, THREE.NoColorSpace, spec, options),
    normal: createMapTexture(canvases.normal, THREE.NoColorSpace, spec, options),
    ao: createMapTexture(canvases.ao, THREE.NoColorSpace, spec, options),
    source: 'procedural',
  };
}

function createSculptMaterial(id: string, spec: SculptMaterialSpec, options: ProceduralModelOptions, denseComponent = false): THREE.MeshPhysicalMaterial {
  // A material that declares -- with evidence -- that its subject carries no texture
  // detail gets NO texture set. Synthesising one anyway is not a harmless default: the
  // branch below then forces color to white and roughness to 1 and reads both from the
  // generated maps, so the authored albedo and the reference-derived roughness are both
  // discarded, and the model gains mottling the reference does not have. Measured on the
  // tuxedo cat, whose black fur rendered as speckled grey-and-white from a palette that
  // only ever described two flat regions.
  const textureless = (spec.textureless as { declared?: boolean } | undefined)?.declared === true;
  const textures = textureless
    ? null
    : makeReferenceTextureSet(spec, options) ?? makeProceduralTextureSet(id, spec, options);
  const material = new THREE.MeshPhysicalMaterial({
    color: textures ? 0xffffff : clampedAlbedoColor(spec),
    roughness: textures ? 1 : clamp01(readLayerNumber(spec.roughness, ['base'], 0.76)),
    metalness: clampPbrMetalness(readLayerNumber(spec.metalness, ['base'], 0.0)),
    clearcoat: clamp01(readLayerNumber(spec.clearcoat, ['base', 'amount'], 0)),
    clearcoatRoughness: clamp01(readLayerNumber(spec.clearcoatRoughness, ['base'], 0.25)),
    transmission: clamp01(readLayerNumber(spec.transmission, ['base', 'amount'], 0)),
    ior: clampPbrIor(readLayerNumber(spec.ior, ['base', 'value'], 1.5)),
    thickness: Math.max(0, readLayerNumber(spec.thickness, ['base', 'amount'], 0)),
    attenuationDistance: Math.max(0.001, readLayerNumber(spec.attenuationDistance, ['base', 'value'], Infinity)),
    attenuationColor: new THREE.Color(typeof spec.attenuationColor === 'string' ? spec.attenuationColor : '#ffffff'),
    sheen: clamp01(readLayerNumber(spec.sheen, ['base', 'amount'], 0)),
    sheenColor: new THREE.Color(typeof spec.sheenColor === 'string' ? spec.sheenColor : '#ffffff'),
    sheenRoughness: clamp01(readLayerNumber(spec.sheenRoughness, ['base'], 1.0)),
    iridescence: clamp01(readLayerNumber(spec.iridescence, ['base', 'amount'], 0)),
    iridescenceIOR: clampPbrIor(readLayerNumber(spec.iridescenceIOR, ['base', 'value'], 1.3)),
    anisotropy: clamp01(readLayerNumber(spec.anisotropy, ['base', 'amount'], 0)),
    anisotropyRotation: readLayerNumber(spec.anisotropy, ['rotation'], 0),
    specularIntensity: clampPbrF0(readLayerNumber(spec.specularF0 ?? spec.f0 ?? spec.specularIntensity, ['base', 'value'], 1.0)),
    specularColor: new THREE.Color(typeof spec.specularColor === 'string' ? spec.specularColor : '#ffffff'),
    emissive: new THREE.Color(typeof spec.emissive === 'string' ? spec.emissive : '#000000'),
    emissiveIntensity: Math.max(0, readLayerNumber(spec.emissiveIntensity, ['base'], 1.0)),
    opacity: clamp01(readLayerNumber(spec.opacity, ['base'], 1)),
    transparent: readLayerNumber(spec.transmission, ['base', 'amount'], 0) > 0 || readLayerNumber(spec.opacity, ['base'], 1) < 1,
    alphaTest: Math.max(0, readLayerNumber(spec.alpha, ['cutoff', 'alphaTest'], 0)),
    wireframe: options.wireframe ?? false,
    side: spec.doubleSided === true ? THREE.DoubleSide : THREE.FrontSide,
    flatShading: spec.flatShading === true,
  });
  if (textures) {
    material.map = textures.albedo;
    material.roughnessMap = textures.roughness;
    material.normalMap = textures.normal;
    material.normalScale.setScalar(Math.max(0.05, readLayerNumber(spec.normal, ['strength', 'amplitude'], 0.35)));
    material.aoMap = textures.ao;
    material.aoMap.channel = 0;
    material.aoMapIntensity = readLayerNumber(spec.ambientOcclusion, ['cavityStrength', 'strength'], 0.35);
    const denseMesh = denseComponent || spec.denseMesh === true || spec.geometryDensity === 'dense' || spec.topologyClass === 'dense';
    const bumpScale = Math.max(0, readLayerNumber(spec.bump, ['amplitude', 'strength'], 0));
    const effectiveBumpScale = denseMesh ? Math.max(0.05, bumpScale) : bumpScale;
    if (effectiveBumpScale > 0) {
      material.bumpMap = textures.height;
      material.bumpScale = effectiveBumpScale;
    }
    const displacementScale = Math.max(0, readLayerNumber(spec.displacement, ['amplitude', 'strength'], 0));
    const effectiveDisplacementScale = denseMesh ? Math.max(0.005, displacementScale) : displacementScale;
    if (effectiveDisplacementScale > 0) {
      material.displacementMap = textures.height;
      material.displacementScale = effectiveDisplacementScale;
      material.displacementBias = -effectiveDisplacementScale * 0.5;
    }
  }
  material.envMapIntensity = readLayerNumber(spec, ['envMapIntensity'], 0.8);
  material.userData.sculptMaterial = spec;
  material.userData.proceduralMapsIndependent = true;
  material.userData.pbrConstraints = { albedoRange: [30, 240], binaryMetalness: true, f0Range: [0.02, 1], iorRange: [1, 2.5] };
  material.userData.pbrTextureSource = textures?.source ?? 'flat-fallback';
  material.userData.referencePbr = spec.referencePbr ?? null;
  material.userData.referenceMaterialId = spec.referenceMaterialId ?? spec.materialReference?.profileId ?? null;
  material.userData.materialEvidence = spec.materialEvidence ?? null;
  material.userData.validationViews = spec.materialReference?.validationViews ?? [];
  material.needsUpdate = true;
  return material;
}

type AttachmentEndpoint = {
  start: THREE.Vector3;
  midpoint: THREE.Vector3;
  quaternion: THREE.Quaternion;
  length: number;
  baseRadius: number;
  endRadius: number;
};

function readVector3(value: unknown, fallback: [number, number, number]): THREE.Vector3 {
  if (Array.isArray(value) && value.length === 3 && value.every((item) => typeof item === 'number')) {
    return new THREE.Vector3(value[0], value[1], value[2]);
  }
  return new THREE.Vector3(fallback[0], fallback[1], fallback[2]);
}

function readNumber(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function makeAttachmentEndpoint(attachment: unknown): AttachmentEndpoint | null {
  if (!attachment || typeof attachment !== 'object') return null;
  const record = attachment as Record<string, unknown>;
  const start = readVector3(record.localStart, [0, 0, 0]);
  const end = readVector3(record.localEnd, [0, 1, 0]);
  const delta = end.clone().sub(start);
  const length = delta.length();
  if (length <= 0.0001) return null;
  const direction = delta.clone().normalize();
  const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);
  const baseRadius = Math.max(0.005, readNumber(record.baseRadius, 0.06));
  const endRadius = Math.max(0.003, readNumber(record.endRadius, baseRadius * 0.55));
  return {
    start,
    midpoint: delta.multiplyScalar(0.5),
    quaternion,
    length,
    baseRadius,
    endRadius,
  };
}

// Generated from ObjectSculptSpec target: Atlantic Salmon
// Sculpt build pass: form-refinement
// This factory is intentionally pass-gated. Finish browser screenshot review before unlocking deeper passes.
export function createAtlanticSalmonModel(options: ProceduralModelOptions = {}): THREE.Group {
  const root = new THREE.Group();
  root.name = "Atlantic Salmon";
  root.userData.reconstructionEvidence = {"itemFamily": null, "subtype": null, "componentAdapter": null, "route": null, "exactnessTier": null, "referenceCamera": {"solved": false, "fovDegrees": 40.0, "aspect": 1.0, "orientation": {"yaw": 0.0, "pitch": 0.0, "roll": 0.0}, "positionHint": [0.0, 0.0, 3.0], "note": "For likeness work, solve the reference camera (forge/stage1_intake/solve_camera_pose.py) so the review render aligns with the photo and the reference can be projected. Confirm by overlay review."}, "approximationNotes": []};
  root.userData.materialPipeline = {};
  root.userData.materialReferenceRegistry = null;

  const materialMap: Record<string, THREE.Material> = {};
  materialMap["skin"] = createSculptMaterial(
    "skin",
    {"id": "skin", "name": "Wet salmon skin (vertex-painted countershade)", "type": "standard", "shaderModel": "MeshStandardMaterial / PBR approximation", "baseColor": "#ffffff", "color": "#ffffff", "albedo": {"dominant": "#3A5851", "secondary": ["#4A665C", "#617C6F", "#2F4A41"], "samplingNotes": "Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."}, "colorVariation": {"palette": ["#3A5851", "#4A665C", "#617C6F", "#2F4A41", "#7C998D"], "pattern": "reference-derived pixel palette", "amplitude": 0.13, "heightCorrelation": 0.42}, "roughness": {"base": 0.69, "variation": 0.107, "localResponse": "reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"}, "metalness": {"base": 0.0, "variation": 0.0}, "ambientOcclusion": {"cavityStrength": 0.38, "contactShadowBias": 0.35, "notes": "Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."}, "wear": {"edgeWear": 0.0, "scratches": [], "chips": []}, "dirt": {"amount": 0.0, "cavityBias": 0.0, "color": "#2F2A22"}, "localOverrides": [{"id": "dorsal-speckles", "region": "dorsal-flank", "kind": "spot-pattern", "color": "#1d2622"}, {"id": "lateral-line", "region": "mid-flank", "kind": "line", "color": "#6f817b"}, {"id": "reference-pbr-pixel-evidence", "type": "material-map-evidence", "evidenceRefs": ["full-object"], "channels": ["albedo", "roughness", "height", "normal", "ambient-occlusion"], "notes": "Use generated maps as material evidence, then refine after browser screenshot comparison."}], "shaderNotes": ["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.", "Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.", "Use normal/bump/displacement only when they map to observed surface relief.", "Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.", "Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.", "Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."], "notes": "Replace with image-derived color, roughness, noise, and edge-wear notes.", "finishClass": "worn-composite", "texturePalette": ["#ADBAB8", "#405B4F", "#9AAFAA", "#A3AFAF", "#979C9A"], "proceduralTexture": "mottle", "clearcoat": {"base": 0.0, "variation": 0.0}, "clearcoatRoughness": {"base": 0.0, "variation": 0.0}, "transmission": {"base": 0.0, "variation": 0.0}, "ior": {"base": 1.5, "value": 1.5}, "envMapIntensity": 0.5, "textureless": {"declared": true, "evidence": ["salmon_ref_iso.png: scale pattern period is 1-2 px at 640x480 source resolution (below texel evidence threshold)", "identity is the dorsal/ventral countershade boundary, carried by vertexPaint (vertex_region_gate)", "extract_pbr_evidence confidence 0.86 recorded in material-evidence/skin-report.json (maps not used)"]}},
    options
  );
  materialMap["fin"] = createSculptMaterial(
    "fin",
    {"id": "fin", "name": "Fin membrane", "type": "standard", "shaderModel": "MeshStandardMaterial / PBR approximation", "baseColor": "#575b4b", "color": "#575b4b", "albedo": {"dominant": "#565C49", "secondary": ["#646A56", "#484D3C", "#36382E"], "samplingNotes": "Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."}, "colorVariation": {"palette": ["#565C49", "#646A56", "#484D3C", "#36382E", "#757C67"], "pattern": "reference-derived pixel palette", "amplitude": 0.098, "heightCorrelation": 0.42}, "roughness": {"base": 0.702, "variation": 0.065, "localResponse": "reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"}, "metalness": {"base": 0.0, "variation": 0.0}, "ambientOcclusion": {"cavityStrength": 0.38, "contactShadowBias": 0.35, "notes": "Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."}, "wear": {"edgeWear": 0.0, "scratches": [], "chips": []}, "dirt": {"amount": 0.0, "cavityBias": 0.0, "color": "#2F2A22"}, "localOverrides": [{"id": "reference-pbr-pixel-evidence", "type": "material-map-evidence", "evidenceRefs": ["full-object"], "channels": ["albedo", "roughness", "height", "normal", "ambient-occlusion"], "notes": "Use generated maps as material evidence, then refine after browser screenshot comparison."}], "shaderNotes": ["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.", "Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.", "Use normal/bump/displacement only when they map to observed surface relief.", "Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.", "Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.", "Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."], "notes": "Replace with image-derived color, roughness, noise, and edge-wear notes.", "finishClass": "worn-composite", "texturePalette": ["#585A4C", "#626855", "#616653", "#4A4D40", "#393935"], "proceduralTexture": "mottle", "clearcoat": {"base": 0.0, "variation": 0.0}, "clearcoatRoughness": {"base": 0.0, "variation": 0.0}, "transmission": {"base": 0.0, "variation": 0.0}, "ior": {"base": 1.5, "value": 1.5}, "envMapIntensity": 0.5, "textureless": {"declared": true, "evidence": ["mat-fin.png: fin rays ~1 px wide at source resolution; crop bleeds background at edges", "extract_pbr_evidence confidence 0.847 recorded in material-evidence/fin-report.json (maps not used)"]}},
    options
  );
  materialMap["eye"] = createSculptMaterial(
    "eye",
    {"id": "eye", "name": "Eye (amber iris)", "type": "standard", "shaderModel": "MeshStandardMaterial / PBR approximation", "baseColor": "#6e7a6a", "color": "#6e7a6a", "albedo": {"dominant": "#556758", "secondary": ["#2D3D31", "#405244", "#131712"], "samplingNotes": "Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."}, "colorVariation": {"palette": ["#556758", "#2D3D31", "#405244", "#131712", "#6D7C68"], "pattern": "reference-derived pixel palette", "amplitude": 0.176, "heightCorrelation": 0.42}, "roughness": {"base": 0.69, "variation": 0.05, "localResponse": "reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"}, "metalness": {"base": 0.0, "variation": 0.0}, "ambientOcclusion": {"cavityStrength": 0.38, "contactShadowBias": 0.35, "notes": "Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."}, "wear": {"edgeWear": 0.0, "scratches": [], "chips": []}, "dirt": {"amount": 0.0, "cavityBias": 0.0, "color": "#2F2A22"}, "localOverrides": [{"id": "reference-pbr-pixel-evidence", "type": "material-map-evidence", "evidenceRefs": ["full-object"], "channels": ["albedo", "roughness", "height", "normal", "ambient-occlusion"], "notes": "Use generated maps as material evidence, then refine after browser screenshot comparison."}], "shaderNotes": ["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.", "Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.", "Use normal/bump/displacement only when they map to observed surface relief.", "Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.", "Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.", "Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."], "notes": "Replace with image-derived color, roughness, noise, and edge-wear notes.", "finishClass": "worn-composite", "texturePalette": ["#4C5F55", "#596957", "#4B5548", "#4C544E", "#4A5B51"], "proceduralTexture": "mottle", "clearcoat": {"base": 0.0, "variation": 0.0}, "clearcoatRoughness": {"base": 0.0, "variation": 0.0}, "transmission": {"base": 0.0, "variation": 0.0}, "ior": {"base": 1.5, "value": 1.5}, "envMapIntensity": 0.5, "textureless": {"declared": true, "evidence": ["mat-eye.png: 28x20 px crop, iris reads as flat pale ring", "extract_pbr_evidence confidence 0.86 recorded in material-evidence/eye-report.json (maps not used)"]}},
    options
  );
  materialMap["pupil"] = createSculptMaterial(
    "pupil",
    {"id": "pupil", "name": "Pupil", "type": "standard", "shaderModel": "MeshStandardMaterial / PBR approximation", "baseColor": "#1c231a", "color": "#1c231a", "albedo": {"dominant": "#0E120D", "secondary": ["#171E16", "#2A3227", "#5D6B56"], "samplingNotes": "Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."}, "colorVariation": {"palette": ["#0E120D", "#171E16", "#2A3227", "#5D6B56", "#43503E"], "pattern": "reference-derived pixel palette", "amplitude": 0.161, "heightCorrelation": 0.42}, "roughness": {"base": 0.686, "variation": 0.05, "localResponse": "reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"}, "metalness": {"base": 0.0, "variation": 0.0}, "ambientOcclusion": {"cavityStrength": 0.38, "contactShadowBias": 0.35, "notes": "Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."}, "wear": {"edgeWear": 0.0, "scratches": [], "chips": []}, "dirt": {"amount": 0.0, "cavityBias": 0.0, "color": "#2F2A22"}, "localOverrides": [{"id": "reference-pbr-pixel-evidence", "type": "material-map-evidence", "evidenceRefs": ["full-object"], "channels": ["albedo", "roughness", "height", "normal", "ambient-occlusion"], "notes": "Use generated maps as material evidence, then refine after browser screenshot comparison."}], "shaderNotes": ["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.", "Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.", "Use normal/bump/displacement only when they map to observed surface relief.", "Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.", "Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.", "Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."], "notes": "Replace with image-derived color, roughness, noise, and edge-wear notes.", "finishClass": "painted-metal", "texturePalette": ["#5F6D57", "#525F4E", "#21291F", "#151914", "#111210"], "proceduralTexture": "flat-clearcoat", "clearcoat": {"base": 1.0, "variation": 0.0}, "clearcoatRoughness": {"base": 0.05, "variation": 0.0}, "transmission": {"base": 0.0, "variation": 0.0}, "ior": {"base": 1.5, "value": 1.5}, "envMapIntensity": 1.0, "textureless": {"declared": true, "evidence": ["mat-pupil.png: 8x7 px flat dark disc", "extract_pbr_evidence confidence 0.847 recorded in material-evidence/pupil-report.json (maps not used)"]}},
    options
  );
  materialMap["mouth"] = createSculptMaterial(
    "mouth",
    {"id": "mouth", "name": "Mouth slit", "type": "standard", "shaderModel": "MeshStandardMaterial / PBR approximation", "baseColor": "#2b3733", "color": "#2b3733", "albedo": {"dominant": "#14191A", "secondary": ["#546B63", "#060C0C", "#3B4F47"], "samplingNotes": "Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."}, "colorVariation": {"palette": ["#14191A", "#546B63", "#060C0C", "#3B4F47", "#293230"], "pattern": "reference-derived pixel palette", "amplitude": 0.169, "heightCorrelation": 0.42}, "roughness": {"base": 0.691, "variation": 0.05, "localResponse": "reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"}, "metalness": {"base": 0.0, "variation": 0.0}, "ambientOcclusion": {"cavityStrength": 0.38, "contactShadowBias": 0.35, "notes": "Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."}, "wear": {"edgeWear": 0.0, "scratches": [], "chips": []}, "dirt": {"amount": 0.0, "cavityBias": 0.0, "color": "#2F2A22"}, "localOverrides": [{"id": "reference-pbr-pixel-evidence", "type": "material-map-evidence", "evidenceRefs": ["full-object"], "channels": ["albedo", "roughness", "height", "normal", "ambient-occlusion"], "notes": "Use generated maps as material evidence, then refine after browser screenshot comparison."}], "shaderNotes": ["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.", "Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.", "Use normal/bump/displacement only when they map to observed surface relief.", "Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.", "Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.", "Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."], "notes": "Replace with image-derived color, roughness, noise, and edge-wear notes.", "finishClass": "painted-metal", "texturePalette": ["#1D2726", "#2C3832", "#3A4C46", "#272F2E", "#404147"], "proceduralTexture": "flat-clearcoat", "clearcoat": {"base": 1.0, "variation": 0.0}, "clearcoatRoughness": {"base": 0.05, "variation": 0.0}, "transmission": {"base": 0.0, "variation": 0.0}, "ior": {"base": 1.5, "value": 1.5}, "envMapIntensity": 1.0, "textureless": {"declared": true, "evidence": ["mat-mouth.png: 1-2 px dark line", "extract_pbr_evidence confidence 0.86 recorded in material-evidence/mouth-report.json (maps not used)"]}},
    options
  );
  materialMap["louse"] = createSculptMaterial(
    "louse",
    {"id": "louse", "name": "Sea louse carapace", "type": "standard", "shaderModel": "MeshStandardMaterial / PBR approximation", "baseColor": "#726753", "color": "#726753", "albedo": {"dominant": "#B1BAB5", "secondary": ["#989F99", "#717872", "#47453D"], "samplingNotes": "Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."}, "colorVariation": {"palette": ["#B1BAB5", "#989F99", "#717872", "#47453D", "#D4D5CE"], "pattern": "reference-derived pixel palette", "amplitude": 0.194, "heightCorrelation": 0.42}, "roughness": {"base": 0.697, "variation": 0.055, "localResponse": "reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"}, "metalness": {"base": 0.05, "variation": 0.0}, "ambientOcclusion": {"cavityStrength": 0.38, "contactShadowBias": 0.35, "notes": "Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."}, "wear": {"edgeWear": 0.0, "scratches": [], "chips": []}, "dirt": {"amount": 0.0, "cavityBias": 0.0, "color": "#2F2A22"}, "localOverrides": [{"id": "reference-pbr-pixel-evidence", "type": "material-map-evidence", "evidenceRefs": ["full-object"], "channels": ["albedo", "roughness", "height", "normal", "ambient-occlusion"], "notes": "Use generated maps as material evidence, then refine after browser screenshot comparison."}], "shaderNotes": ["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.", "Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.", "Use normal/bump/displacement only when they map to observed surface relief.", "Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.", "Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.", "Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."], "notes": "Replace with image-derived color, roughness, noise, and edge-wear notes.", "finishClass": "plastic", "texturePalette": ["#91A5A3", "#ABB8B3", "#B2B2AD", "#A1A7A1", "#B0B9B4"], "proceduralTexture": "flat-clearcoat", "clearcoat": {"base": 0.2, "variation": 0.0}, "clearcoatRoughness": {"base": 0.3, "variation": 0.0}, "transmission": {"base": 0.0, "variation": 0.0}, "ior": {"base": 1.5, "value": 1.5}, "envMapIntensity": 0.7, "textureless": {"declared": true, "evidence": ["warm-pixel sample: lice are 3-6 px blobs, no internal detail", "extract_pbr_evidence confidence 0.86 recorded in material-evidence/louse-report.json (maps not used)"]}},
    options
  );
  materialMap["jaw"] = createSculptMaterial(
    "jaw",
    {"id": "jaw", "name": "Lower jaw skin (pale)", "type": "standard", "shaderModel": "MeshStandardMaterial / PBR approximation", "baseColor": "#c3ccca", "color": "#c3ccca", "albedo": {"dominant": "#0C0C0F", "secondary": ["#151418", "#050508", "#202A2A"], "samplingNotes": "Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."}, "colorVariation": {"palette": ["#0C0C0F", "#151418", "#050508", "#202A2A", "#3E4F4F"], "pattern": "reference-derived pixel palette", "amplitude": 0.082, "heightCorrelation": 0.42}, "roughness": {"base": 0.68, "variation": 0.05, "localResponse": "reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"}, "metalness": {"base": 0.0, "variation": 0.0}, "ambientOcclusion": {"cavityStrength": 0.38, "contactShadowBias": 0.35, "notes": "Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."}, "wear": {"edgeWear": 0.0, "scratches": [], "chips": []}, "dirt": {"amount": 0.0, "cavityBias": 0.0, "color": "#2F2A22"}, "localOverrides": [{"id": "reference-pbr-pixel-evidence", "type": "material-map-evidence", "evidenceRefs": ["full-object"], "channels": ["albedo", "roughness", "height", "normal", "ambient-occlusion"], "notes": "Use generated maps as material evidence, then refine after browser screenshot comparison."}], "shaderNotes": ["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.", "Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.", "Use normal/bump/displacement only when they map to observed surface relief.", "Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.", "Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.", "Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."], "notes": "Replace with image-derived color, roughness, noise, and edge-wear notes.", "finishClass": "worn-composite", "texturePalette": ["#212527", "#3F4441", "#646968", "#646A69", "#919997"], "proceduralTexture": "mottle", "clearcoat": {"base": 0.0, "variation": 0.0}, "clearcoatRoughness": {"base": 0.0, "variation": 0.0}, "transmission": {"base": 0.0, "variation": 0.0}, "ior": {"base": 1.5, "value": 1.5}, "envMapIntensity": 0.5, "textureless": {"declared": true, "evidence": ["mat-jaw.png: flat pale region, no visible grain", "extract_pbr_evidence confidence 0.838 recorded in material-evidence/jaw-report.json (maps not used)"]}},
    options
  );

  const nodes: Record<string, THREE.Object3D> = { root };
  const meshes: Record<string, THREE.Mesh> = {};
  const sockets: Record<string, THREE.Object3D> = {};
  const colliders: Record<string, unknown> = {};
  const destructionGroups: Record<string, THREE.Object3D[]> = {};

  const endpoint_root_0 = makeAttachmentEndpoint(null);
  const node_root_0 = new THREE.Group();
  node_root_0.name = "Salmon body__pivot";
  node_root_0.scale.set(1, 1, 1);
  if (endpoint_root_0) {
    node_root_0.position.copy(endpoint_root_0.start);
    node_root_0.rotation.set(1.5707963267948966, 0.0, 0.0);
  } else {
    node_root_0.position.set(0.0, 0.0, 0.0);
    node_root_0.rotation.set(1.5707963267948966, 0.0, 0.0);
  }
  node_root_0.userData.sculptComponent = {"id": "root", "name": "Salmon body", "level": "macro", "role": "body", "importance": 0.9, "confidence": 0.8, "primitive": "lathe", "topologyClass": "continuous-sculpt", "topologyRationale": "Fusiform trunk is one continuous closed organic surface with elliptical cross-sections; a revolved profile compressed laterally (z scale 0.55) reproduces the spindle silhouette without seams.", "geometryDescriptor": {"topologyIntent": "low-poly real-time organic", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry", "latheProfile": {"points": [[0.0005, -0.43], [0.03, -0.405], [0.047, -0.37], [0.083, -0.27], [0.118, -0.13], [0.138, 0.02], [0.14, 0.14], [0.132, 0.25], [0.112, 0.34], [0.085, 0.41], [0.055, 0.46], [0.022, 0.485], [0.0005, 0.495]], "segments": 28}}, "parent": null, "attachment": null, "dimensions": {"width": 0.55, "height": 1.0, "depth": 1.0, "units": "relative", "confidence": 0.8}, "transform": {"position": [0, 0, 0], "rotation": [1.5707963267948966, 0, 0], "scale": [0.55, 1.0, 1.0]}, "actionProfile": {"animationRole": "root", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "capsule", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "root", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "skin"}}, "material": "skin", "materialLayers": ["skin"], "deformations": [], "joints": [], "seams": [], "localFeatures": [{"id": "operculum-groove", "kind": "groove", "description": "crescent gill-cover edge at 0.70 of length", "evidenceRefs": ["head-posterior"]}, {"id": "lateral-line", "kind": "line", "description": "faint mid-flank line", "evidenceRefs": ["mid-flank"]}, {"id": "dorsal-speckles", "kind": "spot-pattern", "description": "x-shaped dark spots above the lateral line", "evidenceRefs": ["dorsal-flank"]}], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["full-object"], "details": [], "fidelityTier": "form", "vertexPaint": {"baseColor": "#c3ccca", "regions": [{"id": "dorsal-dark", "kind": "axis-band", "axis": "z", "min": -0.2, "max": -0.035, "softness": 0.04, "color": "#305049"}, {"id": "flank-mid", "kind": "axis-band", "axis": "z", "min": -0.035, "max": 0.02, "softness": 0.03, "color": "#8fa39d"}, {"id": "head-teal", "kind": "ellipsoid", "center": [0.0, 0.38, -0.01], "radii": [0.08, 0.12, 0.1], "softness": 0.04, "color": "#4f6e66"}, {"id": "lower-jaw-pale", "kind": "ellipsoid", "center": [0.0, 0.44, 0.045], "radii": [0.04, 0.06, 0.03], "softness": 0.015, "color": "#e6e8e2"}]}, "colorMaterialRecipe": {"dominantAlbedo": "rgba(48, 80, 73, 1.0)", "secondaryAlbedo": "rgba(195, 204, 202, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.85, "evidenceRefs": ["full-object"], "colorGradient": {"type": "linear", "axis": "dorsal-to-ventral", "stops": [{"position": 0.0, "color": "rgba(48, 80, 73, 1.0)"}, {"position": 1.0, "color": "rgba(195, 204, 202, 1.0)"}]}}};
  node_root_0.userData.actionProfile = {"animationRole": "root", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "capsule", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "root", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "skin"}};
  (nodes["root"] ?? root).add(node_root_0);
  nodes["root"] = node_root_0;
  const mesh_root_0Geometry = endpoint_root_0
    ? new THREE.CylinderGeometry(endpoint_root_0.endRadius, endpoint_root_0.baseRadius, endpoint_root_0.length, 8, 4)
    : buildLatheGeometry({"points": [[0.0005, -0.43], [0.03, -0.405], [0.047, -0.37], [0.083, -0.27], [0.118, -0.13], [0.138, 0.02], [0.14, 0.14], [0.132, 0.25], [0.112, 0.34], [0.085, 0.41], [0.055, 0.46], [0.022, 0.485], [0.0005, 0.495]], "segments": 28});
  if (!endpoint_root_0) {
    mesh_root_0Geometry.scale(0.55, 1.0, 1.0);
  }
  applyVertexPaint(mesh_root_0Geometry, "#c3ccca", [{"id": "dorsal-dark", "kind": "axis-band", "color": "#305049", "softness": 0.04, "axis": "z", "min": -0.2, "max": -0.035}, {"id": "flank-mid", "kind": "axis-band", "color": "#8fa39d", "softness": 0.03, "axis": "z", "min": -0.035, "max": 0.02}, {"id": "head-teal", "kind": "ellipsoid", "color": "#4f6e66", "softness": 0.04, "center": [0.0, 0.38, -0.01], "radii": [0.08, 0.12, 0.1]}, {"id": "lower-jaw-pale", "kind": "ellipsoid", "color": "#e6e8e2", "softness": 0.015, "center": [0.0, 0.44, 0.045], "radii": [0.04, 0.06, 0.03]}]);
  const mesh_root_0 = new THREE.Mesh(
    mesh_root_0Geometry,
    materialMap["skin"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_root_0.name = "Salmon body";
  mesh_root_0.material = mesh_root_0.material.clone();
  mesh_root_0.material.vertexColors = true;
  (mesh_root_0.material as THREE.MeshPhysicalMaterial).color.setRGB(1, 1, 1);
  if (endpoint_root_0) {
    mesh_root_0.position.copy(endpoint_root_0.midpoint);
    mesh_root_0.quaternion.copy(endpoint_root_0.quaternion);
  }
  mesh_root_0.castShadow = options.castShadow ?? true;
  mesh_root_0.receiveShadow = options.receiveShadow ?? true;
  mesh_root_0.userData.sculptComponent = {"id": "root", "name": "Salmon body", "level": "macro", "role": "body", "importance": 0.9, "confidence": 0.8, "primitive": "lathe", "topologyClass": "continuous-sculpt", "topologyRationale": "Fusiform trunk is one continuous closed organic surface with elliptical cross-sections; a revolved profile compressed laterally (z scale 0.55) reproduces the spindle silhouette without seams.", "geometryDescriptor": {"topologyIntent": "low-poly real-time organic", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry", "latheProfile": {"points": [[0.0005, -0.43], [0.03, -0.405], [0.047, -0.37], [0.083, -0.27], [0.118, -0.13], [0.138, 0.02], [0.14, 0.14], [0.132, 0.25], [0.112, 0.34], [0.085, 0.41], [0.055, 0.46], [0.022, 0.485], [0.0005, 0.495]], "segments": 28}}, "parent": null, "attachment": null, "dimensions": {"width": 0.55, "height": 1.0, "depth": 1.0, "units": "relative", "confidence": 0.8}, "transform": {"position": [0, 0, 0], "rotation": [1.5707963267948966, 0, 0], "scale": [0.55, 1.0, 1.0]}, "actionProfile": {"animationRole": "root", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "capsule", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "root", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "skin"}}, "material": "skin", "materialLayers": ["skin"], "deformations": [], "joints": [], "seams": [], "localFeatures": [{"id": "operculum-groove", "kind": "groove", "description": "crescent gill-cover edge at 0.70 of length", "evidenceRefs": ["head-posterior"]}, {"id": "lateral-line", "kind": "line", "description": "faint mid-flank line", "evidenceRefs": ["mid-flank"]}, {"id": "dorsal-speckles", "kind": "spot-pattern", "description": "x-shaped dark spots above the lateral line", "evidenceRefs": ["dorsal-flank"]}], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["full-object"], "details": [], "fidelityTier": "form", "vertexPaint": {"baseColor": "#c3ccca", "regions": [{"id": "dorsal-dark", "kind": "axis-band", "axis": "z", "min": -0.2, "max": -0.035, "softness": 0.04, "color": "#305049"}, {"id": "flank-mid", "kind": "axis-band", "axis": "z", "min": -0.035, "max": 0.02, "softness": 0.03, "color": "#8fa39d"}, {"id": "head-teal", "kind": "ellipsoid", "center": [0.0, 0.38, -0.01], "radii": [0.08, 0.12, 0.1], "softness": 0.04, "color": "#4f6e66"}, {"id": "lower-jaw-pale", "kind": "ellipsoid", "center": [0.0, 0.44, 0.045], "radii": [0.04, 0.06, 0.03], "softness": 0.015, "color": "#e6e8e2"}]}, "colorMaterialRecipe": {"dominantAlbedo": "rgba(48, 80, 73, 1.0)", "secondaryAlbedo": "rgba(195, 204, 202, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.85, "evidenceRefs": ["full-object"], "colorGradient": {"type": "linear", "axis": "dorsal-to-ventral", "stops": [{"position": 0.0, "color": "rgba(48, 80, 73, 1.0)"}, {"position": 1.0, "color": "rgba(195, 204, 202, 1.0)"}]}}};
  node_root_0.add(mesh_root_0);
  meshes["root"] = mesh_root_0;
  colliders["root"] = {"type": "capsule", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["root"] ??= [];
  destructionGroups["root"].push(node_root_0);

  const endpoint_caudal_fin_1 = makeAttachmentEndpoint(null);
  const node_caudal_fin_1 = new THREE.Group();
  node_caudal_fin_1.name = "Caudal fin__pivot";
  node_caudal_fin_1.scale.set(1, 1, 1);
  if (endpoint_caudal_fin_1) {
    node_caudal_fin_1.position.copy(endpoint_caudal_fin_1.start);
    node_caudal_fin_1.rotation.set(-1.5708, -1.5708, 0.0);
  } else {
    node_caudal_fin_1.position.set(0.004, -0.415, 0.0);
    node_caudal_fin_1.rotation.set(-1.5708, -1.5708, 0.0);
  }
  node_caudal_fin_1.userData.sculptComponent = {"id": "caudal-fin", "name": "Caudal fin", "level": "macro", "role": "tail", "importance": 0.9, "confidence": 0.45, "primitive": "extrude", "topologyClass": "assembled-solid", "topologyRationale": "Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry", "profile2D": {"points": [[0.0, 0.03], [-0.06, 0.07], [-0.15, 0.13], [-0.13, 0.04], [-0.1, 0.0], [-0.13, -0.04], [-0.15, -0.12], [-0.06, -0.065], [0.0, -0.03]], "depth": 0.008}}, "parent": "root", "attachment": {"parentSocket": "root:peduncle", "contactType": "butt", "embedDepth": 0.01, "localStart": [0.004, -0.415, 0], "localEnd": [0.004, -0.405, 0], "gapTolerance": 0.004, "overlap": 0.01}, "dimensions": {"width": 0.15, "height": 0.25, "depth": 0.008, "units": "relative", "confidence": 0.45}, "transform": {"position": [0.004, -0.415, 0], "rotation": [-1.5708, -1.5708, 0.0], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "tail-beat", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "caudal-fin", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}}, "material": "fin", "materialLayers": ["fin"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["inferred-canonical"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(87, 91, 75, 1.0)", "secondaryAlbedo": "rgba(87, 91, 75, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.6, "evidenceRefs": ["inferred-canonical"]}};
  node_caudal_fin_1.userData.actionProfile = {"animationRole": "tail-beat", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "caudal-fin", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}};
  (nodes["root"] ?? root).add(node_caudal_fin_1);
  nodes["caudal-fin"] = node_caudal_fin_1;
  const mesh_caudal_fin_1Geometry = endpoint_caudal_fin_1
    ? new THREE.CylinderGeometry(endpoint_caudal_fin_1.endRadius, endpoint_caudal_fin_1.baseRadius, endpoint_caudal_fin_1.length, 8, 4)
    : buildExtrudeGeometry({"points": [[0.0, 0.03], [-0.06, 0.07], [-0.15, 0.13], [-0.13, 0.04], [-0.1, 0.0], [-0.13, -0.04], [-0.15, -0.12], [-0.06, -0.065], [0.0, -0.03]], "depth": 0.008});
  if (!endpoint_caudal_fin_1) {
    mesh_caudal_fin_1Geometry.scale(1.0, 1.0, 1.0);
  }
  const mesh_caudal_fin_1 = new THREE.Mesh(
    mesh_caudal_fin_1Geometry,
    materialMap["fin"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_caudal_fin_1.name = "Caudal fin";
  if (endpoint_caudal_fin_1) {
    mesh_caudal_fin_1.position.copy(endpoint_caudal_fin_1.midpoint);
    mesh_caudal_fin_1.quaternion.copy(endpoint_caudal_fin_1.quaternion);
  }
  mesh_caudal_fin_1.castShadow = options.castShadow ?? true;
  mesh_caudal_fin_1.receiveShadow = options.receiveShadow ?? true;
  mesh_caudal_fin_1.userData.sculptComponent = {"id": "caudal-fin", "name": "Caudal fin", "level": "macro", "role": "tail", "importance": 0.9, "confidence": 0.45, "primitive": "extrude", "topologyClass": "assembled-solid", "topologyRationale": "Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry", "profile2D": {"points": [[0.0, 0.03], [-0.06, 0.07], [-0.15, 0.13], [-0.13, 0.04], [-0.1, 0.0], [-0.13, -0.04], [-0.15, -0.12], [-0.06, -0.065], [0.0, -0.03]], "depth": 0.008}}, "parent": "root", "attachment": {"parentSocket": "root:peduncle", "contactType": "butt", "embedDepth": 0.01, "localStart": [0.004, -0.415, 0], "localEnd": [0.004, -0.405, 0], "gapTolerance": 0.004, "overlap": 0.01}, "dimensions": {"width": 0.15, "height": 0.25, "depth": 0.008, "units": "relative", "confidence": 0.45}, "transform": {"position": [0.004, -0.415, 0], "rotation": [-1.5708, -1.5708, 0.0], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "tail-beat", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "caudal-fin", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}}, "material": "fin", "materialLayers": ["fin"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["inferred-canonical"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(87, 91, 75, 1.0)", "secondaryAlbedo": "rgba(87, 91, 75, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.6, "evidenceRefs": ["inferred-canonical"]}};
  node_caudal_fin_1.add(mesh_caudal_fin_1);
  meshes["caudal-fin"] = mesh_caudal_fin_1;
  colliders["caudal-fin"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["caudal-fin"] ??= [];
  destructionGroups["caudal-fin"].push(node_caudal_fin_1);

  const endpoint_dorsal_fin_2 = makeAttachmentEndpoint(null);
  const node_dorsal_fin_2 = new THREE.Group();
  node_dorsal_fin_2.name = "Dorsal fin__pivot";
  node_dorsal_fin_2.scale.set(1, 1, 1);
  if (endpoint_dorsal_fin_2) {
    node_dorsal_fin_2.position.copy(endpoint_dorsal_fin_2.start);
    node_dorsal_fin_2.rotation.set(-1.5708, -1.5708, 0.0);
  } else {
    node_dorsal_fin_2.position.set(0.003, -0.2, -0.105);
    node_dorsal_fin_2.rotation.set(-1.5708, -1.5708, 0.0);
  }
  node_dorsal_fin_2.userData.sculptComponent = {"id": "dorsal-fin", "name": "Dorsal fin", "level": "macro", "role": "fin", "importance": 0.9, "confidence": 0.55, "primitive": "extrude", "topologyClass": "assembled-solid", "topologyRationale": "Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry", "profile2D": {"points": [[0.0, 0.0], [0.035, 0.068], [0.075, 0.062], [0.1, 0.0]], "depth": 0.006}}, "parent": "root", "attachment": {"parentSocket": "root:dorsal-midline", "contactType": "embed", "embedDepth": 0.01, "localStart": [0.003, -0.2, -0.105], "localEnd": [0.003, -0.19, -0.105], "gapTolerance": 0.004, "overlap": 0.01}, "dimensions": {"width": 0.1, "height": 0.09, "depth": 0.006, "units": "relative", "confidence": 0.55}, "transform": {"position": [0.003, -0.2, -0.105], "rotation": [-1.5708, -1.5708, 0.0], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "flutter", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "dorsal-fin", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}}, "material": "fin", "materialLayers": ["fin"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["dorsal-flank"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(87, 91, 75, 1.0)", "secondaryAlbedo": "rgba(87, 91, 75, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.6, "evidenceRefs": ["dorsal-flank"]}};
  node_dorsal_fin_2.userData.actionProfile = {"animationRole": "flutter", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "dorsal-fin", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}};
  (nodes["root"] ?? root).add(node_dorsal_fin_2);
  nodes["dorsal-fin"] = node_dorsal_fin_2;
  const mesh_dorsal_fin_2Geometry = endpoint_dorsal_fin_2
    ? new THREE.CylinderGeometry(endpoint_dorsal_fin_2.endRadius, endpoint_dorsal_fin_2.baseRadius, endpoint_dorsal_fin_2.length, 8, 4)
    : buildExtrudeGeometry({"points": [[0.0, 0.0], [0.035, 0.068], [0.075, 0.062], [0.1, 0.0]], "depth": 0.006});
  if (!endpoint_dorsal_fin_2) {
    mesh_dorsal_fin_2Geometry.scale(1.0, 1.0, 1.0);
  }
  const mesh_dorsal_fin_2 = new THREE.Mesh(
    mesh_dorsal_fin_2Geometry,
    materialMap["fin"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_dorsal_fin_2.name = "Dorsal fin";
  if (endpoint_dorsal_fin_2) {
    mesh_dorsal_fin_2.position.copy(endpoint_dorsal_fin_2.midpoint);
    mesh_dorsal_fin_2.quaternion.copy(endpoint_dorsal_fin_2.quaternion);
  }
  mesh_dorsal_fin_2.castShadow = options.castShadow ?? true;
  mesh_dorsal_fin_2.receiveShadow = options.receiveShadow ?? true;
  mesh_dorsal_fin_2.userData.sculptComponent = {"id": "dorsal-fin", "name": "Dorsal fin", "level": "macro", "role": "fin", "importance": 0.9, "confidence": 0.55, "primitive": "extrude", "topologyClass": "assembled-solid", "topologyRationale": "Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry", "profile2D": {"points": [[0.0, 0.0], [0.035, 0.068], [0.075, 0.062], [0.1, 0.0]], "depth": 0.006}}, "parent": "root", "attachment": {"parentSocket": "root:dorsal-midline", "contactType": "embed", "embedDepth": 0.01, "localStart": [0.003, -0.2, -0.105], "localEnd": [0.003, -0.19, -0.105], "gapTolerance": 0.004, "overlap": 0.01}, "dimensions": {"width": 0.1, "height": 0.09, "depth": 0.006, "units": "relative", "confidence": 0.55}, "transform": {"position": [0.003, -0.2, -0.105], "rotation": [-1.5708, -1.5708, 0.0], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "flutter", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "dorsal-fin", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}}, "material": "fin", "materialLayers": ["fin"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["dorsal-flank"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(87, 91, 75, 1.0)", "secondaryAlbedo": "rgba(87, 91, 75, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.6, "evidenceRefs": ["dorsal-flank"]}};
  node_dorsal_fin_2.add(mesh_dorsal_fin_2);
  meshes["dorsal-fin"] = mesh_dorsal_fin_2;
  colliders["dorsal-fin"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["dorsal-fin"] ??= [];
  destructionGroups["dorsal-fin"].push(node_dorsal_fin_2);

  const endpoint_adipose_fin_3 = makeAttachmentEndpoint(null);
  const node_adipose_fin_3 = new THREE.Group();
  node_adipose_fin_3.name = "Adipose fin__pivot";
  node_adipose_fin_3.scale.set(1, 1, 1);
  if (endpoint_adipose_fin_3) {
    node_adipose_fin_3.position.copy(endpoint_adipose_fin_3.start);
    node_adipose_fin_3.rotation.set(-1.5708, -1.5708, 0.0);
  } else {
    node_adipose_fin_3.position.set(0.003, -0.3, -0.058);
    node_adipose_fin_3.rotation.set(-1.5708, -1.5708, 0.0);
  }
  node_adipose_fin_3.userData.sculptComponent = {"id": "adipose-fin", "name": "Adipose fin", "level": "meso", "role": "fin", "importance": 0.6, "confidence": 0.4, "primitive": "extrude", "topologyClass": "assembled-solid", "topologyRationale": "Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry", "profile2D": {"points": [[0.0, 0.0], [0.015, 0.03], [0.04, 0.025], [0.045, 0.0]], "depth": 0.006}}, "parent": "root", "attachment": {"parentSocket": "root:dorsal-midline", "contactType": "embed", "embedDepth": 0.008, "localStart": [0.003, -0.3, -0.058], "localEnd": [0.003, -0.29, -0.058], "gapTolerance": 0.004, "overlap": 0.008}, "dimensions": {"width": 0.045, "height": 0.03, "depth": 0.006, "units": "relative", "confidence": 0.4}, "transform": {"position": [0.003, -0.3, -0.058], "rotation": [-1.5708, -1.5708, 0.0], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "adipose-fin", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}}, "material": "fin", "materialLayers": ["fin"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["inferred-canonical"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(87, 91, 75, 1.0)", "secondaryAlbedo": "rgba(87, 91, 75, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.6, "evidenceRefs": ["inferred-canonical"]}};
  node_adipose_fin_3.userData.actionProfile = {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "adipose-fin", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}};
  (nodes["root"] ?? root).add(node_adipose_fin_3);
  nodes["adipose-fin"] = node_adipose_fin_3;
  const mesh_adipose_fin_3Geometry = endpoint_adipose_fin_3
    ? new THREE.CylinderGeometry(endpoint_adipose_fin_3.endRadius, endpoint_adipose_fin_3.baseRadius, endpoint_adipose_fin_3.length, 8, 4)
    : buildExtrudeGeometry({"points": [[0.0, 0.0], [0.015, 0.03], [0.04, 0.025], [0.045, 0.0]], "depth": 0.006});
  if (!endpoint_adipose_fin_3) {
    mesh_adipose_fin_3Geometry.scale(1.0, 1.0, 1.0);
  }
  const mesh_adipose_fin_3 = new THREE.Mesh(
    mesh_adipose_fin_3Geometry,
    materialMap["fin"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_adipose_fin_3.name = "Adipose fin";
  if (endpoint_adipose_fin_3) {
    mesh_adipose_fin_3.position.copy(endpoint_adipose_fin_3.midpoint);
    mesh_adipose_fin_3.quaternion.copy(endpoint_adipose_fin_3.quaternion);
  }
  mesh_adipose_fin_3.castShadow = options.castShadow ?? true;
  mesh_adipose_fin_3.receiveShadow = options.receiveShadow ?? true;
  mesh_adipose_fin_3.userData.sculptComponent = {"id": "adipose-fin", "name": "Adipose fin", "level": "meso", "role": "fin", "importance": 0.6, "confidence": 0.4, "primitive": "extrude", "topologyClass": "assembled-solid", "topologyRationale": "Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry", "profile2D": {"points": [[0.0, 0.0], [0.015, 0.03], [0.04, 0.025], [0.045, 0.0]], "depth": 0.006}}, "parent": "root", "attachment": {"parentSocket": "root:dorsal-midline", "contactType": "embed", "embedDepth": 0.008, "localStart": [0.003, -0.3, -0.058], "localEnd": [0.003, -0.29, -0.058], "gapTolerance": 0.004, "overlap": 0.008}, "dimensions": {"width": 0.045, "height": 0.03, "depth": 0.006, "units": "relative", "confidence": 0.4}, "transform": {"position": [0.003, -0.3, -0.058], "rotation": [-1.5708, -1.5708, 0.0], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "adipose-fin", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}}, "material": "fin", "materialLayers": ["fin"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["inferred-canonical"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(87, 91, 75, 1.0)", "secondaryAlbedo": "rgba(87, 91, 75, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.6, "evidenceRefs": ["inferred-canonical"]}};
  node_adipose_fin_3.add(mesh_adipose_fin_3);
  meshes["adipose-fin"] = mesh_adipose_fin_3;
  colliders["adipose-fin"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["adipose-fin"] ??= [];
  destructionGroups["adipose-fin"].push(node_adipose_fin_3);

  const endpoint_anal_fin_4 = makeAttachmentEndpoint(null);
  const node_anal_fin_4 = new THREE.Group();
  node_anal_fin_4.name = "Anal fin__pivot";
  node_anal_fin_4.scale.set(1, 1, 1);
  if (endpoint_anal_fin_4) {
    node_anal_fin_4.position.copy(endpoint_anal_fin_4.start);
    node_anal_fin_4.rotation.set(-1.5708, -1.5708, 0.0);
  } else {
    node_anal_fin_4.position.set(0.003, -0.27, 0.06);
    node_anal_fin_4.rotation.set(-1.5708, -1.5708, 0.0);
  }
  node_anal_fin_4.userData.sculptComponent = {"id": "anal-fin", "name": "Anal fin", "level": "meso", "role": "fin", "importance": 0.6, "confidence": 0.4, "primitive": "extrude", "topologyClass": "assembled-solid", "topologyRationale": "Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry", "profile2D": {"points": [[0.0, 0.0], [0.02, -0.055], [0.06, -0.045], [0.075, 0.0]], "depth": 0.006}}, "parent": "root", "attachment": {"parentSocket": "root:ventral-midline", "contactType": "embed", "embedDepth": 0.008, "localStart": [0.003, -0.27, 0.06], "localEnd": [0.003, -0.26, 0.06], "gapTolerance": 0.004, "overlap": 0.008}, "dimensions": {"width": 0.075, "height": 0.055, "depth": 0.006, "units": "relative", "confidence": 0.4}, "transform": {"position": [0.003, -0.27, 0.06], "rotation": [-1.5708, -1.5708, 0.0], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "anal-fin", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}}, "material": "fin", "materialLayers": ["fin"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["inferred-canonical"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(87, 91, 75, 1.0)", "secondaryAlbedo": "rgba(87, 91, 75, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.6, "evidenceRefs": ["inferred-canonical"]}};
  node_anal_fin_4.userData.actionProfile = {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "anal-fin", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}};
  (nodes["root"] ?? root).add(node_anal_fin_4);
  nodes["anal-fin"] = node_anal_fin_4;
  const mesh_anal_fin_4Geometry = endpoint_anal_fin_4
    ? new THREE.CylinderGeometry(endpoint_anal_fin_4.endRadius, endpoint_anal_fin_4.baseRadius, endpoint_anal_fin_4.length, 8, 4)
    : buildExtrudeGeometry({"points": [[0.0, 0.0], [0.02, -0.055], [0.06, -0.045], [0.075, 0.0]], "depth": 0.006});
  if (!endpoint_anal_fin_4) {
    mesh_anal_fin_4Geometry.scale(1.0, 1.0, 1.0);
  }
  const mesh_anal_fin_4 = new THREE.Mesh(
    mesh_anal_fin_4Geometry,
    materialMap["fin"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_anal_fin_4.name = "Anal fin";
  if (endpoint_anal_fin_4) {
    mesh_anal_fin_4.position.copy(endpoint_anal_fin_4.midpoint);
    mesh_anal_fin_4.quaternion.copy(endpoint_anal_fin_4.quaternion);
  }
  mesh_anal_fin_4.castShadow = options.castShadow ?? true;
  mesh_anal_fin_4.receiveShadow = options.receiveShadow ?? true;
  mesh_anal_fin_4.userData.sculptComponent = {"id": "anal-fin", "name": "Anal fin", "level": "meso", "role": "fin", "importance": 0.6, "confidence": 0.4, "primitive": "extrude", "topologyClass": "assembled-solid", "topologyRationale": "Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry", "profile2D": {"points": [[0.0, 0.0], [0.02, -0.055], [0.06, -0.045], [0.075, 0.0]], "depth": 0.006}}, "parent": "root", "attachment": {"parentSocket": "root:ventral-midline", "contactType": "embed", "embedDepth": 0.008, "localStart": [0.003, -0.27, 0.06], "localEnd": [0.003, -0.26, 0.06], "gapTolerance": 0.004, "overlap": 0.008}, "dimensions": {"width": 0.075, "height": 0.055, "depth": 0.006, "units": "relative", "confidence": 0.4}, "transform": {"position": [0.003, -0.27, 0.06], "rotation": [-1.5708, -1.5708, 0.0], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "anal-fin", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}}, "material": "fin", "materialLayers": ["fin"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["inferred-canonical"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(87, 91, 75, 1.0)", "secondaryAlbedo": "rgba(87, 91, 75, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.6, "evidenceRefs": ["inferred-canonical"]}};
  node_anal_fin_4.add(mesh_anal_fin_4);
  meshes["anal-fin"] = mesh_anal_fin_4;
  colliders["anal-fin"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["anal-fin"] ??= [];
  destructionGroups["anal-fin"].push(node_anal_fin_4);

  const endpoint_pectoral_fin_l_5 = makeAttachmentEndpoint(null);
  const node_pectoral_fin_l_5 = new THREE.Group();
  node_pectoral_fin_l_5.name = "Pectoral fin L__pivot";
  node_pectoral_fin_l_5.scale.set(1, 1, 1);
  if (endpoint_pectoral_fin_l_5) {
    node_pectoral_fin_l_5.position.copy(endpoint_pectoral_fin_l_5.start);
    node_pectoral_fin_l_5.rotation.set(-0.0, -1.4208, 1.5708);
  } else {
    node_pectoral_fin_l_5.position.set(0.062, 0.19, 0.085);
    node_pectoral_fin_l_5.rotation.set(-0.0, -1.4208, 1.5708);
  }
  node_pectoral_fin_l_5.userData.sculptComponent = {"id": "pectoral-fin-l", "name": "Pectoral fin L", "level": "macro", "role": "fin", "importance": 0.9, "confidence": 0.7, "primitive": "extrude", "topologyClass": "assembled-solid", "topologyRationale": "Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry", "profile2D": {"points": [[0.0, 0.0], [-0.13, -0.075], [-0.165, -0.055], [-0.15, -0.03], [-0.03, 0.014]], "depth": 0.006}}, "parent": "root", "attachment": {"parentSocket": "root:pectoral-girdle", "contactType": "socket", "embedDepth": 0.01, "localStart": [0.062, 0.19, 0.085], "localEnd": [0.062, 0.2, 0.085], "gapTolerance": 0.004, "overlap": 0.01}, "dimensions": {"width": 0.165, "height": 0.075, "depth": 0.006, "units": "relative", "confidence": 0.7}, "transform": {"position": [0.062, 0.19, 0.085], "rotation": [-0.0, -1.4208, 1.5708], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "flutter", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "pectoral-fin-l", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}}, "material": "fin", "materialLayers": ["fin"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["ventral-anterior"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(87, 91, 75, 1.0)", "secondaryAlbedo": "rgba(87, 91, 75, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.6, "evidenceRefs": ["ventral-anterior"]}};
  node_pectoral_fin_l_5.userData.actionProfile = {"animationRole": "flutter", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "pectoral-fin-l", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}};
  (nodes["root"] ?? root).add(node_pectoral_fin_l_5);
  nodes["pectoral-fin-l"] = node_pectoral_fin_l_5;
  const mesh_pectoral_fin_l_5Geometry = endpoint_pectoral_fin_l_5
    ? new THREE.CylinderGeometry(endpoint_pectoral_fin_l_5.endRadius, endpoint_pectoral_fin_l_5.baseRadius, endpoint_pectoral_fin_l_5.length, 8, 4)
    : buildExtrudeGeometry({"points": [[0.0, 0.0], [-0.13, -0.075], [-0.165, -0.055], [-0.15, -0.03], [-0.03, 0.014]], "depth": 0.006});
  if (!endpoint_pectoral_fin_l_5) {
    mesh_pectoral_fin_l_5Geometry.scale(1.0, 1.0, 1.0);
  }
  const mesh_pectoral_fin_l_5 = new THREE.Mesh(
    mesh_pectoral_fin_l_5Geometry,
    materialMap["fin"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_pectoral_fin_l_5.name = "Pectoral fin L";
  if (endpoint_pectoral_fin_l_5) {
    mesh_pectoral_fin_l_5.position.copy(endpoint_pectoral_fin_l_5.midpoint);
    mesh_pectoral_fin_l_5.quaternion.copy(endpoint_pectoral_fin_l_5.quaternion);
  }
  mesh_pectoral_fin_l_5.castShadow = options.castShadow ?? true;
  mesh_pectoral_fin_l_5.receiveShadow = options.receiveShadow ?? true;
  mesh_pectoral_fin_l_5.userData.sculptComponent = {"id": "pectoral-fin-l", "name": "Pectoral fin L", "level": "macro", "role": "fin", "importance": 0.9, "confidence": 0.7, "primitive": "extrude", "topologyClass": "assembled-solid", "topologyRationale": "Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry", "profile2D": {"points": [[0.0, 0.0], [-0.13, -0.075], [-0.165, -0.055], [-0.15, -0.03], [-0.03, 0.014]], "depth": 0.006}}, "parent": "root", "attachment": {"parentSocket": "root:pectoral-girdle", "contactType": "socket", "embedDepth": 0.01, "localStart": [0.062, 0.19, 0.085], "localEnd": [0.062, 0.2, 0.085], "gapTolerance": 0.004, "overlap": 0.01}, "dimensions": {"width": 0.165, "height": 0.075, "depth": 0.006, "units": "relative", "confidence": 0.7}, "transform": {"position": [0.062, 0.19, 0.085], "rotation": [-0.0, -1.4208, 1.5708], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "flutter", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "pectoral-fin-l", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}}, "material": "fin", "materialLayers": ["fin"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["ventral-anterior"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(87, 91, 75, 1.0)", "secondaryAlbedo": "rgba(87, 91, 75, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.6, "evidenceRefs": ["ventral-anterior"]}};
  node_pectoral_fin_l_5.add(mesh_pectoral_fin_l_5);
  meshes["pectoral-fin-l"] = mesh_pectoral_fin_l_5;
  colliders["pectoral-fin-l"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["pectoral-fin-l"] ??= [];
  destructionGroups["pectoral-fin-l"].push(node_pectoral_fin_l_5);

  const endpoint_pelvic_fin_l_6 = makeAttachmentEndpoint(null);
  const node_pelvic_fin_l_6 = new THREE.Group();
  node_pelvic_fin_l_6.name = "Pelvic fin L__pivot";
  node_pelvic_fin_l_6.scale.set(1, 1, 1);
  if (endpoint_pelvic_fin_l_6) {
    node_pelvic_fin_l_6.position.copy(endpoint_pelvic_fin_l_6.start);
    node_pelvic_fin_l_6.rotation.set(-0.0, -1.4808, 1.5708);
  } else {
    node_pelvic_fin_l_6.position.set(0.0434, -0.06, 0.1);
    node_pelvic_fin_l_6.rotation.set(-0.0, -1.4808, 1.5708);
  }
  node_pelvic_fin_l_6.userData.sculptComponent = {"id": "pelvic-fin-l", "name": "Pelvic fin L", "level": "meso", "role": "fin", "importance": 0.6, "confidence": 0.4, "primitive": "extrude", "topologyClass": "assembled-solid", "topologyRationale": "Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry", "profile2D": {"points": [[0, 0], [-0.065, -0.028], [-0.07, -0.01], [-0.01, 0.008]], "depth": 0.006}}, "parent": "root", "attachment": {"parentSocket": "root:pelvic-girdle", "contactType": "socket", "embedDepth": 0.008, "localStart": [0.0434, -0.06, 0.1], "localEnd": [0.0434, -0.05, 0.1], "gapTolerance": 0.004, "overlap": 0.008}, "dimensions": {"width": 0.07, "height": 0.03, "depth": 0.006, "units": "relative", "confidence": 0.4}, "transform": {"position": [0.0434, -0.06, 0.1], "rotation": [-0.0, -1.4808, 1.5708], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "pelvic-fin-l", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}}, "material": "fin", "materialLayers": ["fin"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["inferred-canonical"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(87, 91, 75, 1.0)", "secondaryAlbedo": "rgba(87, 91, 75, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.6, "evidenceRefs": ["inferred-canonical"]}};
  node_pelvic_fin_l_6.userData.actionProfile = {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "pelvic-fin-l", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}};
  (nodes["root"] ?? root).add(node_pelvic_fin_l_6);
  nodes["pelvic-fin-l"] = node_pelvic_fin_l_6;
  const mesh_pelvic_fin_l_6Geometry = endpoint_pelvic_fin_l_6
    ? new THREE.CylinderGeometry(endpoint_pelvic_fin_l_6.endRadius, endpoint_pelvic_fin_l_6.baseRadius, endpoint_pelvic_fin_l_6.length, 8, 4)
    : buildExtrudeGeometry({"points": [[0, 0], [-0.065, -0.028], [-0.07, -0.01], [-0.01, 0.008]], "depth": 0.006});
  if (!endpoint_pelvic_fin_l_6) {
    mesh_pelvic_fin_l_6Geometry.scale(1.0, 1.0, 1.0);
  }
  const mesh_pelvic_fin_l_6 = new THREE.Mesh(
    mesh_pelvic_fin_l_6Geometry,
    materialMap["fin"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_pelvic_fin_l_6.name = "Pelvic fin L";
  if (endpoint_pelvic_fin_l_6) {
    mesh_pelvic_fin_l_6.position.copy(endpoint_pelvic_fin_l_6.midpoint);
    mesh_pelvic_fin_l_6.quaternion.copy(endpoint_pelvic_fin_l_6.quaternion);
  }
  mesh_pelvic_fin_l_6.castShadow = options.castShadow ?? true;
  mesh_pelvic_fin_l_6.receiveShadow = options.receiveShadow ?? true;
  mesh_pelvic_fin_l_6.userData.sculptComponent = {"id": "pelvic-fin-l", "name": "Pelvic fin L", "level": "meso", "role": "fin", "importance": 0.6, "confidence": 0.4, "primitive": "extrude", "topologyClass": "assembled-solid", "topologyRationale": "Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry", "profile2D": {"points": [[0, 0], [-0.065, -0.028], [-0.07, -0.01], [-0.01, 0.008]], "depth": 0.006}}, "parent": "root", "attachment": {"parentSocket": "root:pelvic-girdle", "contactType": "socket", "embedDepth": 0.008, "localStart": [0.0434, -0.06, 0.1], "localEnd": [0.0434, -0.05, 0.1], "gapTolerance": 0.004, "overlap": 0.008}, "dimensions": {"width": 0.07, "height": 0.03, "depth": 0.006, "units": "relative", "confidence": 0.4}, "transform": {"position": [0.0434, -0.06, 0.1], "rotation": [-0.0, -1.4808, 1.5708], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "pelvic-fin-l", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}}, "material": "fin", "materialLayers": ["fin"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["inferred-canonical"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(87, 91, 75, 1.0)", "secondaryAlbedo": "rgba(87, 91, 75, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.6, "evidenceRefs": ["inferred-canonical"]}};
  node_pelvic_fin_l_6.add(mesh_pelvic_fin_l_6);
  meshes["pelvic-fin-l"] = mesh_pelvic_fin_l_6;
  colliders["pelvic-fin-l"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["pelvic-fin-l"] ??= [];
  destructionGroups["pelvic-fin-l"].push(node_pelvic_fin_l_6);

  const endpoint_eye_l_7 = makeAttachmentEndpoint(null);
  const node_eye_l_7 = new THREE.Group();
  node_eye_l_7.name = "Eye L__pivot";
  node_eye_l_7.scale.set(1, 1, 1);
  if (endpoint_eye_l_7) {
    node_eye_l_7.position.copy(endpoint_eye_l_7.start);
    node_eye_l_7.rotation.set(0.0, 0.0, 0.0);
  } else {
    node_eye_l_7.position.set(0.0446, 0.385, -0.03);
    node_eye_l_7.rotation.set(0.0, 0.0, 0.0);
  }
  node_eye_l_7.userData.sculptComponent = {"id": "eye-l", "name": "Eye L", "level": "meso", "role": "eye", "importance": 0.6, "confidence": 0.8, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Eyeball is a closed convex blob partially embedded in the head surface.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:orbit", "contactType": "embed", "embedDepth": 0.006, "localStart": [0.0446, 0.385, -0.03], "localEnd": [0.0446, 0.395, -0.03], "gapTolerance": 0.004, "overlap": 0.006}, "dimensions": {"width": 0.024, "height": 0.042, "depth": 0.042, "units": "relative", "confidence": 0.8}, "transform": {"position": [0.0446, 0.385, -0.03], "rotation": [0, 0, 0], "scale": [0.024, 0.042, 0.042]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "eye-l", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "eye"}}, "material": "eye", "materialLayers": ["eye"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["head-lateral"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(110, 122, 106, 1.0)", "secondaryAlbedo": "rgba(28, 35, 26, 1.0)", "materialClass": "glass", "materialClassConfidence": 0.5, "evidenceRefs": ["head-lateral"]}};
  node_eye_l_7.userData.actionProfile = {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "eye-l", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "eye"}};
  (nodes["root"] ?? root).add(node_eye_l_7);
  nodes["eye-l"] = node_eye_l_7;
  const mesh_eye_l_7Geometry = endpoint_eye_l_7
    ? new THREE.CylinderGeometry(endpoint_eye_l_7.endRadius, endpoint_eye_l_7.baseRadius, endpoint_eye_l_7.length, 8, 4)
    : new THREE.SphereGeometry(0.5, 16, 10);
  if (!endpoint_eye_l_7) {
    mesh_eye_l_7Geometry.scale(0.024, 0.042, 0.042);
  }
  const mesh_eye_l_7 = new THREE.Mesh(
    mesh_eye_l_7Geometry,
    materialMap["eye"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_eye_l_7.name = "Eye L";
  if (endpoint_eye_l_7) {
    mesh_eye_l_7.position.copy(endpoint_eye_l_7.midpoint);
    mesh_eye_l_7.quaternion.copy(endpoint_eye_l_7.quaternion);
  }
  mesh_eye_l_7.castShadow = options.castShadow ?? true;
  mesh_eye_l_7.receiveShadow = options.receiveShadow ?? true;
  mesh_eye_l_7.userData.sculptComponent = {"id": "eye-l", "name": "Eye L", "level": "meso", "role": "eye", "importance": 0.6, "confidence": 0.8, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Eyeball is a closed convex blob partially embedded in the head surface.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:orbit", "contactType": "embed", "embedDepth": 0.006, "localStart": [0.0446, 0.385, -0.03], "localEnd": [0.0446, 0.395, -0.03], "gapTolerance": 0.004, "overlap": 0.006}, "dimensions": {"width": 0.024, "height": 0.042, "depth": 0.042, "units": "relative", "confidence": 0.8}, "transform": {"position": [0.0446, 0.385, -0.03], "rotation": [0, 0, 0], "scale": [0.024, 0.042, 0.042]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "eye-l", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "eye"}}, "material": "eye", "materialLayers": ["eye"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["head-lateral"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(110, 122, 106, 1.0)", "secondaryAlbedo": "rgba(28, 35, 26, 1.0)", "materialClass": "glass", "materialClassConfidence": 0.5, "evidenceRefs": ["head-lateral"]}};
  node_eye_l_7.add(mesh_eye_l_7);
  meshes["eye-l"] = mesh_eye_l_7;
  colliders["eye-l"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["eye-l"] ??= [];
  destructionGroups["eye-l"].push(node_eye_l_7);

  const endpoint_pupil_l_8 = makeAttachmentEndpoint(null);
  const node_pupil_l_8 = new THREE.Group();
  node_pupil_l_8.name = "Pupil L__pivot";
  node_pupil_l_8.scale.set(1, 1, 1);
  if (endpoint_pupil_l_8) {
    node_pupil_l_8.position.copy(endpoint_pupil_l_8.start);
    node_pupil_l_8.rotation.set(0.0, 0.0, 0.0);
  } else {
    node_pupil_l_8.position.set(0.0536, 0.389, -0.03);
    node_pupil_l_8.rotation.set(0.0, 0.0, 0.0);
  }
  node_pupil_l_8.userData.sculptComponent = {"id": "pupil-l", "name": "Pupil L", "level": "micro", "role": "eye-detail", "importance": 0.6, "confidence": 0.8, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Pupil is a small dark convex cap proud of the eyeball.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "eye:front", "contactType": "overlap", "embedDepth": 0.002, "localStart": [0.0536, 0.389, -0.03], "localEnd": [0.0536, 0.399, -0.03], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.012, "height": 0.022, "depth": 0.022, "units": "relative", "confidence": 0.8}, "transform": {"position": [0.0536, 0.389, -0.03], "rotation": [0, 0, 0], "scale": [0.012, 0.022, 0.022]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "pupil-l", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "pupil"}}, "material": "pupil", "materialLayers": ["pupil"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["head-lateral"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(28, 35, 26, 1.0)", "secondaryAlbedo": "rgba(28, 35, 26, 1.0)", "materialClass": "glass", "materialClassConfidence": 0.5, "evidenceRefs": ["head-lateral"]}};
  node_pupil_l_8.userData.actionProfile = {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "pupil-l", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "pupil"}};
  (nodes["root"] ?? root).add(node_pupil_l_8);
  nodes["pupil-l"] = node_pupil_l_8;
  const mesh_pupil_l_8Geometry = endpoint_pupil_l_8
    ? new THREE.CylinderGeometry(endpoint_pupil_l_8.endRadius, endpoint_pupil_l_8.baseRadius, endpoint_pupil_l_8.length, 8, 4)
    : new THREE.SphereGeometry(0.5, 16, 10);
  if (!endpoint_pupil_l_8) {
    mesh_pupil_l_8Geometry.scale(0.012, 0.022, 0.022);
  }
  const mesh_pupil_l_8 = new THREE.Mesh(
    mesh_pupil_l_8Geometry,
    materialMap["pupil"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_pupil_l_8.name = "Pupil L";
  if (endpoint_pupil_l_8) {
    mesh_pupil_l_8.position.copy(endpoint_pupil_l_8.midpoint);
    mesh_pupil_l_8.quaternion.copy(endpoint_pupil_l_8.quaternion);
  }
  mesh_pupil_l_8.castShadow = options.castShadow ?? true;
  mesh_pupil_l_8.receiveShadow = options.receiveShadow ?? true;
  mesh_pupil_l_8.userData.sculptComponent = {"id": "pupil-l", "name": "Pupil L", "level": "micro", "role": "eye-detail", "importance": 0.6, "confidence": 0.8, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Pupil is a small dark convex cap proud of the eyeball.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "eye:front", "contactType": "overlap", "embedDepth": 0.002, "localStart": [0.0536, 0.389, -0.03], "localEnd": [0.0536, 0.399, -0.03], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.012, "height": 0.022, "depth": 0.022, "units": "relative", "confidence": 0.8}, "transform": {"position": [0.0536, 0.389, -0.03], "rotation": [0, 0, 0], "scale": [0.012, 0.022, 0.022]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "pupil-l", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "pupil"}}, "material": "pupil", "materialLayers": ["pupil"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["head-lateral"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(28, 35, 26, 1.0)", "secondaryAlbedo": "rgba(28, 35, 26, 1.0)", "materialClass": "glass", "materialClassConfidence": 0.5, "evidenceRefs": ["head-lateral"]}};
  node_pupil_l_8.add(mesh_pupil_l_8);
  meshes["pupil-l"] = mesh_pupil_l_8;
  colliders["pupil-l"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["pupil-l"] ??= [];
  destructionGroups["pupil-l"].push(node_pupil_l_8);

  const endpoint_pectoral_fin_r_9 = makeAttachmentEndpoint(null);
  const node_pectoral_fin_r_9 = new THREE.Group();
  node_pectoral_fin_r_9.name = "Pectoral fin R__pivot";
  node_pectoral_fin_r_9.scale.set(1, 1, 1);
  if (endpoint_pectoral_fin_r_9) {
    node_pectoral_fin_r_9.position.copy(endpoint_pectoral_fin_r_9.start);
    node_pectoral_fin_r_9.rotation.set(-3.14159, -1.4208, -1.5708);
  } else {
    node_pectoral_fin_r_9.position.set(-0.062, 0.19, 0.085);
    node_pectoral_fin_r_9.rotation.set(-3.14159, -1.4208, -1.5708);
  }
  node_pectoral_fin_r_9.userData.sculptComponent = {"id": "pectoral-fin-r", "name": "Pectoral fin R", "level": "macro", "role": "fin", "importance": 0.9, "confidence": 0.7, "primitive": "extrude", "topologyClass": "assembled-solid", "topologyRationale": "Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry", "profile2D": {"points": [[0.0, 0.0], [-0.13, -0.075], [-0.165, -0.055], [-0.15, -0.03], [-0.03, 0.014]], "depth": 0.006}}, "parent": "root", "attachment": {"parentSocket": "root:pectoral-girdle", "contactType": "socket", "embedDepth": 0.01, "localStart": [-0.062, 0.19, 0.085], "localEnd": [-0.062, 0.2, 0.085], "gapTolerance": 0.004, "overlap": 0.01}, "dimensions": {"width": 0.165, "height": 0.075, "depth": 0.006, "units": "relative", "confidence": 0.7}, "transform": {"position": [-0.062, 0.19, 0.085], "rotation": [-3.14159, -1.4208, -1.5708], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "flutter", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "pectoral-fin-r", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}}, "material": "fin", "materialLayers": ["fin"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["ventral-anterior"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(87, 91, 75, 1.0)", "secondaryAlbedo": "rgba(87, 91, 75, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.6, "evidenceRefs": ["ventral-anterior"]}};
  node_pectoral_fin_r_9.userData.actionProfile = {"animationRole": "flutter", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "pectoral-fin-r", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}};
  (nodes["root"] ?? root).add(node_pectoral_fin_r_9);
  nodes["pectoral-fin-r"] = node_pectoral_fin_r_9;
  const mesh_pectoral_fin_r_9Geometry = endpoint_pectoral_fin_r_9
    ? new THREE.CylinderGeometry(endpoint_pectoral_fin_r_9.endRadius, endpoint_pectoral_fin_r_9.baseRadius, endpoint_pectoral_fin_r_9.length, 8, 4)
    : buildExtrudeGeometry({"points": [[0.0, 0.0], [-0.13, -0.075], [-0.165, -0.055], [-0.15, -0.03], [-0.03, 0.014]], "depth": 0.006});
  if (!endpoint_pectoral_fin_r_9) {
    mesh_pectoral_fin_r_9Geometry.scale(1.0, 1.0, 1.0);
  }
  const mesh_pectoral_fin_r_9 = new THREE.Mesh(
    mesh_pectoral_fin_r_9Geometry,
    materialMap["fin"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_pectoral_fin_r_9.name = "Pectoral fin R";
  if (endpoint_pectoral_fin_r_9) {
    mesh_pectoral_fin_r_9.position.copy(endpoint_pectoral_fin_r_9.midpoint);
    mesh_pectoral_fin_r_9.quaternion.copy(endpoint_pectoral_fin_r_9.quaternion);
  }
  mesh_pectoral_fin_r_9.castShadow = options.castShadow ?? true;
  mesh_pectoral_fin_r_9.receiveShadow = options.receiveShadow ?? true;
  mesh_pectoral_fin_r_9.userData.sculptComponent = {"id": "pectoral-fin-r", "name": "Pectoral fin R", "level": "macro", "role": "fin", "importance": 0.9, "confidence": 0.7, "primitive": "extrude", "topologyClass": "assembled-solid", "topologyRationale": "Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry", "profile2D": {"points": [[0.0, 0.0], [-0.13, -0.075], [-0.165, -0.055], [-0.15, -0.03], [-0.03, 0.014]], "depth": 0.006}}, "parent": "root", "attachment": {"parentSocket": "root:pectoral-girdle", "contactType": "socket", "embedDepth": 0.01, "localStart": [-0.062, 0.19, 0.085], "localEnd": [-0.062, 0.2, 0.085], "gapTolerance": 0.004, "overlap": 0.01}, "dimensions": {"width": 0.165, "height": 0.075, "depth": 0.006, "units": "relative", "confidence": 0.7}, "transform": {"position": [-0.062, 0.19, 0.085], "rotation": [-3.14159, -1.4208, -1.5708], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "flutter", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "pectoral-fin-r", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}}, "material": "fin", "materialLayers": ["fin"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["ventral-anterior"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(87, 91, 75, 1.0)", "secondaryAlbedo": "rgba(87, 91, 75, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.6, "evidenceRefs": ["ventral-anterior"]}};
  node_pectoral_fin_r_9.add(mesh_pectoral_fin_r_9);
  meshes["pectoral-fin-r"] = mesh_pectoral_fin_r_9;
  colliders["pectoral-fin-r"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["pectoral-fin-r"] ??= [];
  destructionGroups["pectoral-fin-r"].push(node_pectoral_fin_r_9);

  const endpoint_pelvic_fin_r_10 = makeAttachmentEndpoint(null);
  const node_pelvic_fin_r_10 = new THREE.Group();
  node_pelvic_fin_r_10.name = "Pelvic fin R__pivot";
  node_pelvic_fin_r_10.scale.set(1, 1, 1);
  if (endpoint_pelvic_fin_r_10) {
    node_pelvic_fin_r_10.position.copy(endpoint_pelvic_fin_r_10.start);
    node_pelvic_fin_r_10.rotation.set(-3.14159, -1.4808, -1.5708);
  } else {
    node_pelvic_fin_r_10.position.set(-0.0434, -0.06, 0.1);
    node_pelvic_fin_r_10.rotation.set(-3.14159, -1.4808, -1.5708);
  }
  node_pelvic_fin_r_10.userData.sculptComponent = {"id": "pelvic-fin-r", "name": "Pelvic fin R", "level": "meso", "role": "fin", "importance": 0.6, "confidence": 0.4, "primitive": "extrude", "topologyClass": "assembled-solid", "topologyRationale": "Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry", "profile2D": {"points": [[0, 0], [-0.065, -0.028], [-0.07, -0.01], [-0.01, 0.008]], "depth": 0.006}}, "parent": "root", "attachment": {"parentSocket": "root:pelvic-girdle", "contactType": "socket", "embedDepth": 0.008, "localStart": [-0.0434, -0.06, 0.1], "localEnd": [-0.0434, -0.05, 0.1], "gapTolerance": 0.004, "overlap": 0.008}, "dimensions": {"width": 0.07, "height": 0.03, "depth": 0.006, "units": "relative", "confidence": 0.4}, "transform": {"position": [-0.0434, -0.06, 0.1], "rotation": [-3.14159, -1.4808, -1.5708], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "pelvic-fin-r", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}}, "material": "fin", "materialLayers": ["fin"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["inferred-canonical"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(87, 91, 75, 1.0)", "secondaryAlbedo": "rgba(87, 91, 75, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.6, "evidenceRefs": ["inferred-canonical"]}};
  node_pelvic_fin_r_10.userData.actionProfile = {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "pelvic-fin-r", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}};
  (nodes["root"] ?? root).add(node_pelvic_fin_r_10);
  nodes["pelvic-fin-r"] = node_pelvic_fin_r_10;
  const mesh_pelvic_fin_r_10Geometry = endpoint_pelvic_fin_r_10
    ? new THREE.CylinderGeometry(endpoint_pelvic_fin_r_10.endRadius, endpoint_pelvic_fin_r_10.baseRadius, endpoint_pelvic_fin_r_10.length, 8, 4)
    : buildExtrudeGeometry({"points": [[0, 0], [-0.065, -0.028], [-0.07, -0.01], [-0.01, 0.008]], "depth": 0.006});
  if (!endpoint_pelvic_fin_r_10) {
    mesh_pelvic_fin_r_10Geometry.scale(1.0, 1.0, 1.0);
  }
  const mesh_pelvic_fin_r_10 = new THREE.Mesh(
    mesh_pelvic_fin_r_10Geometry,
    materialMap["fin"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_pelvic_fin_r_10.name = "Pelvic fin R";
  if (endpoint_pelvic_fin_r_10) {
    mesh_pelvic_fin_r_10.position.copy(endpoint_pelvic_fin_r_10.midpoint);
    mesh_pelvic_fin_r_10.quaternion.copy(endpoint_pelvic_fin_r_10.quaternion);
  }
  mesh_pelvic_fin_r_10.castShadow = options.castShadow ?? true;
  mesh_pelvic_fin_r_10.receiveShadow = options.receiveShadow ?? true;
  mesh_pelvic_fin_r_10.userData.sculptComponent = {"id": "pelvic-fin-r", "name": "Pelvic fin R", "level": "meso", "role": "fin", "importance": 0.6, "confidence": 0.4, "primitive": "extrude", "topologyClass": "assembled-solid", "topologyRationale": "Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry", "profile2D": {"points": [[0, 0], [-0.065, -0.028], [-0.07, -0.01], [-0.01, 0.008]], "depth": 0.006}}, "parent": "root", "attachment": {"parentSocket": "root:pelvic-girdle", "contactType": "socket", "embedDepth": 0.008, "localStart": [-0.0434, -0.06, 0.1], "localEnd": [-0.0434, -0.05, 0.1], "gapTolerance": 0.004, "overlap": 0.008}, "dimensions": {"width": 0.07, "height": 0.03, "depth": 0.006, "units": "relative", "confidence": 0.4}, "transform": {"position": [-0.0434, -0.06, 0.1], "rotation": [-3.14159, -1.4808, -1.5708], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "pelvic-fin-r", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "fin"}}, "material": "fin", "materialLayers": ["fin"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["inferred-canonical"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(87, 91, 75, 1.0)", "secondaryAlbedo": "rgba(87, 91, 75, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.6, "evidenceRefs": ["inferred-canonical"]}};
  node_pelvic_fin_r_10.add(mesh_pelvic_fin_r_10);
  meshes["pelvic-fin-r"] = mesh_pelvic_fin_r_10;
  colliders["pelvic-fin-r"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["pelvic-fin-r"] ??= [];
  destructionGroups["pelvic-fin-r"].push(node_pelvic_fin_r_10);

  const endpoint_eye_r_11 = makeAttachmentEndpoint(null);
  const node_eye_r_11 = new THREE.Group();
  node_eye_r_11.name = "Eye R__pivot";
  node_eye_r_11.scale.set(1, 1, 1);
  if (endpoint_eye_r_11) {
    node_eye_r_11.position.copy(endpoint_eye_r_11.start);
    node_eye_r_11.rotation.set(0.0, 0.0, 0.0);
  } else {
    node_eye_r_11.position.set(-0.0446, 0.385, -0.03);
    node_eye_r_11.rotation.set(0.0, 0.0, 0.0);
  }
  node_eye_r_11.userData.sculptComponent = {"id": "eye-r", "name": "Eye R", "level": "meso", "role": "eye", "importance": 0.6, "confidence": 0.8, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Eyeball is a closed convex blob partially embedded in the head surface.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:orbit", "contactType": "embed", "embedDepth": 0.006, "localStart": [-0.0446, 0.385, -0.03], "localEnd": [-0.0446, 0.395, -0.03], "gapTolerance": 0.004, "overlap": 0.006}, "dimensions": {"width": 0.024, "height": 0.042, "depth": 0.042, "units": "relative", "confidence": 0.8}, "transform": {"position": [-0.0446, 0.385, -0.03], "rotation": [0, 0, 0], "scale": [0.024, 0.042, 0.042]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "eye-r", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "eye"}}, "material": "eye", "materialLayers": ["eye"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["head-lateral"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(110, 122, 106, 1.0)", "secondaryAlbedo": "rgba(28, 35, 26, 1.0)", "materialClass": "glass", "materialClassConfidence": 0.5, "evidenceRefs": ["head-lateral"]}};
  node_eye_r_11.userData.actionProfile = {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "eye-r", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "eye"}};
  (nodes["root"] ?? root).add(node_eye_r_11);
  nodes["eye-r"] = node_eye_r_11;
  const mesh_eye_r_11Geometry = endpoint_eye_r_11
    ? new THREE.CylinderGeometry(endpoint_eye_r_11.endRadius, endpoint_eye_r_11.baseRadius, endpoint_eye_r_11.length, 8, 4)
    : new THREE.SphereGeometry(0.5, 16, 10);
  if (!endpoint_eye_r_11) {
    mesh_eye_r_11Geometry.scale(0.024, 0.042, 0.042);
  }
  const mesh_eye_r_11 = new THREE.Mesh(
    mesh_eye_r_11Geometry,
    materialMap["eye"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_eye_r_11.name = "Eye R";
  if (endpoint_eye_r_11) {
    mesh_eye_r_11.position.copy(endpoint_eye_r_11.midpoint);
    mesh_eye_r_11.quaternion.copy(endpoint_eye_r_11.quaternion);
  }
  mesh_eye_r_11.castShadow = options.castShadow ?? true;
  mesh_eye_r_11.receiveShadow = options.receiveShadow ?? true;
  mesh_eye_r_11.userData.sculptComponent = {"id": "eye-r", "name": "Eye R", "level": "meso", "role": "eye", "importance": 0.6, "confidence": 0.8, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Eyeball is a closed convex blob partially embedded in the head surface.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:orbit", "contactType": "embed", "embedDepth": 0.006, "localStart": [-0.0446, 0.385, -0.03], "localEnd": [-0.0446, 0.395, -0.03], "gapTolerance": 0.004, "overlap": 0.006}, "dimensions": {"width": 0.024, "height": 0.042, "depth": 0.042, "units": "relative", "confidence": 0.8}, "transform": {"position": [-0.0446, 0.385, -0.03], "rotation": [0, 0, 0], "scale": [0.024, 0.042, 0.042]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "eye-r", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "eye"}}, "material": "eye", "materialLayers": ["eye"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["head-lateral"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(110, 122, 106, 1.0)", "secondaryAlbedo": "rgba(28, 35, 26, 1.0)", "materialClass": "glass", "materialClassConfidence": 0.5, "evidenceRefs": ["head-lateral"]}};
  node_eye_r_11.add(mesh_eye_r_11);
  meshes["eye-r"] = mesh_eye_r_11;
  colliders["eye-r"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["eye-r"] ??= [];
  destructionGroups["eye-r"].push(node_eye_r_11);

  const endpoint_pupil_r_12 = makeAttachmentEndpoint(null);
  const node_pupil_r_12 = new THREE.Group();
  node_pupil_r_12.name = "Pupil R__pivot";
  node_pupil_r_12.scale.set(1, 1, 1);
  if (endpoint_pupil_r_12) {
    node_pupil_r_12.position.copy(endpoint_pupil_r_12.start);
    node_pupil_r_12.rotation.set(0.0, 0.0, 0.0);
  } else {
    node_pupil_r_12.position.set(-0.0536, 0.389, -0.03);
    node_pupil_r_12.rotation.set(0.0, 0.0, 0.0);
  }
  node_pupil_r_12.userData.sculptComponent = {"id": "pupil-r", "name": "Pupil R", "level": "micro", "role": "eye-detail", "importance": 0.6, "confidence": 0.8, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Pupil is a small dark convex cap proud of the eyeball.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "eye:front", "contactType": "overlap", "embedDepth": 0.002, "localStart": [-0.0536, 0.389, -0.03], "localEnd": [-0.0536, 0.399, -0.03], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.012, "height": 0.022, "depth": 0.022, "units": "relative", "confidence": 0.8}, "transform": {"position": [-0.0536, 0.389, -0.03], "rotation": [0, 0, 0], "scale": [0.012, 0.022, 0.022]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "pupil-r", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "pupil"}}, "material": "pupil", "materialLayers": ["pupil"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["head-lateral"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(28, 35, 26, 1.0)", "secondaryAlbedo": "rgba(28, 35, 26, 1.0)", "materialClass": "glass", "materialClassConfidence": 0.5, "evidenceRefs": ["head-lateral"]}};
  node_pupil_r_12.userData.actionProfile = {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "pupil-r", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "pupil"}};
  (nodes["root"] ?? root).add(node_pupil_r_12);
  nodes["pupil-r"] = node_pupil_r_12;
  const mesh_pupil_r_12Geometry = endpoint_pupil_r_12
    ? new THREE.CylinderGeometry(endpoint_pupil_r_12.endRadius, endpoint_pupil_r_12.baseRadius, endpoint_pupil_r_12.length, 8, 4)
    : new THREE.SphereGeometry(0.5, 16, 10);
  if (!endpoint_pupil_r_12) {
    mesh_pupil_r_12Geometry.scale(0.012, 0.022, 0.022);
  }
  const mesh_pupil_r_12 = new THREE.Mesh(
    mesh_pupil_r_12Geometry,
    materialMap["pupil"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_pupil_r_12.name = "Pupil R";
  if (endpoint_pupil_r_12) {
    mesh_pupil_r_12.position.copy(endpoint_pupil_r_12.midpoint);
    mesh_pupil_r_12.quaternion.copy(endpoint_pupil_r_12.quaternion);
  }
  mesh_pupil_r_12.castShadow = options.castShadow ?? true;
  mesh_pupil_r_12.receiveShadow = options.receiveShadow ?? true;
  mesh_pupil_r_12.userData.sculptComponent = {"id": "pupil-r", "name": "Pupil R", "level": "micro", "role": "eye-detail", "importance": 0.6, "confidence": 0.8, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Pupil is a small dark convex cap proud of the eyeball.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "eye:front", "contactType": "overlap", "embedDepth": 0.002, "localStart": [-0.0536, 0.389, -0.03], "localEnd": [-0.0536, 0.399, -0.03], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.012, "height": 0.022, "depth": 0.022, "units": "relative", "confidence": 0.8}, "transform": {"position": [-0.0536, 0.389, -0.03], "rotation": [0, 0, 0], "scale": [0.012, 0.022, 0.022]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "pupil-r", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "pupil"}}, "material": "pupil", "materialLayers": ["pupil"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["head-lateral"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(28, 35, 26, 1.0)", "secondaryAlbedo": "rgba(28, 35, 26, 1.0)", "materialClass": "glass", "materialClassConfidence": 0.5, "evidenceRefs": ["head-lateral"]}};
  node_pupil_r_12.add(mesh_pupil_r_12);
  meshes["pupil-r"] = mesh_pupil_r_12;
  colliders["pupil-r"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["pupil-r"] ??= [];
  destructionGroups["pupil-r"].push(node_pupil_r_12);

  const endpoint_lower_jaw_13 = makeAttachmentEndpoint(null);
  const node_lower_jaw_13 = new THREE.Group();
  node_lower_jaw_13.name = "Lower jaw (pale, hooked)__pivot";
  node_lower_jaw_13.scale.set(1, 1, 1);
  if (endpoint_lower_jaw_13) {
    node_lower_jaw_13.position.copy(endpoint_lower_jaw_13.start);
    node_lower_jaw_13.rotation.set(0.1, 0.0, 0.0);
  } else {
    node_lower_jaw_13.position.set(0.0, 0.405, 0.042);
    node_lower_jaw_13.rotation.set(0.1, 0.0, 0.0);
  }
  node_lower_jaw_13.userData.sculptComponent = {"id": "lower-jaw", "name": "Lower jaw (pale, hooked)", "level": "meso", "role": "jaw", "importance": 0.6, "confidence": 0.7, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Lower jaw is a closed convex mass under the snout that gives the head its blunt, deep profile.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:jaw", "contactType": "embed", "embedDepth": 0.02, "localStart": [0, 0.405, 0.042], "localEnd": [0, 0.415, 0.042], "gapTolerance": 0.004, "overlap": 0.02}, "dimensions": {"width": 0.082, "height": 0.17, "depth": 0.05, "units": "relative", "confidence": 0.7}, "transform": {"position": [0, 0.405, 0.042], "rotation": [0.1, 0, 0], "scale": [0.082, 0.17, 0.05]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "lower-jaw", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "jaw"}}, "material": "jaw", "materialLayers": ["jaw"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["snout"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(195, 204, 202, 1.0)", "secondaryAlbedo": "rgba(195, 204, 202, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.7, "evidenceRefs": ["snout"]}};
  node_lower_jaw_13.userData.actionProfile = {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "lower-jaw", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "jaw"}};
  (nodes["root"] ?? root).add(node_lower_jaw_13);
  nodes["lower-jaw"] = node_lower_jaw_13;
  const mesh_lower_jaw_13Geometry = endpoint_lower_jaw_13
    ? new THREE.CylinderGeometry(endpoint_lower_jaw_13.endRadius, endpoint_lower_jaw_13.baseRadius, endpoint_lower_jaw_13.length, 8, 4)
    : new THREE.SphereGeometry(0.5, 16, 10);
  if (!endpoint_lower_jaw_13) {
    mesh_lower_jaw_13Geometry.scale(0.082, 0.17, 0.05);
  }
  const mesh_lower_jaw_13 = new THREE.Mesh(
    mesh_lower_jaw_13Geometry,
    materialMap["jaw"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_lower_jaw_13.name = "Lower jaw (pale, hooked)";
  if (endpoint_lower_jaw_13) {
    mesh_lower_jaw_13.position.copy(endpoint_lower_jaw_13.midpoint);
    mesh_lower_jaw_13.quaternion.copy(endpoint_lower_jaw_13.quaternion);
  }
  mesh_lower_jaw_13.castShadow = options.castShadow ?? true;
  mesh_lower_jaw_13.receiveShadow = options.receiveShadow ?? true;
  mesh_lower_jaw_13.userData.sculptComponent = {"id": "lower-jaw", "name": "Lower jaw (pale, hooked)", "level": "meso", "role": "jaw", "importance": 0.6, "confidence": 0.7, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Lower jaw is a closed convex mass under the snout that gives the head its blunt, deep profile.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:jaw", "contactType": "embed", "embedDepth": 0.02, "localStart": [0, 0.405, 0.042], "localEnd": [0, 0.415, 0.042], "gapTolerance": 0.004, "overlap": 0.02}, "dimensions": {"width": 0.082, "height": 0.17, "depth": 0.05, "units": "relative", "confidence": 0.7}, "transform": {"position": [0, 0.405, 0.042], "rotation": [0.1, 0, 0], "scale": [0.082, 0.17, 0.05]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "lower-jaw", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "jaw"}}, "material": "jaw", "materialLayers": ["jaw"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["snout"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(195, 204, 202, 1.0)", "secondaryAlbedo": "rgba(195, 204, 202, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.7, "evidenceRefs": ["snout"]}};
  node_lower_jaw_13.add(mesh_lower_jaw_13);
  meshes["lower-jaw"] = mesh_lower_jaw_13;
  colliders["lower-jaw"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["lower-jaw"] ??= [];
  destructionGroups["lower-jaw"].push(node_lower_jaw_13);

  const attachment_mouth_line_l_14 = {"parentSocket": "root:jaw", "contactType": "overlap", "embedDepth": 0.002, "localStart": [0.0568, 0.35, 0.05], "localEnd": [0.029, 0.478, 0.03], "baseRadius": 0.0065, "endRadius": 0.005, "gapTolerance": 0.004, "overlap": 0.002};
  const endpoint_mouth_line_l_14 = makeAttachmentEndpoint(attachment_mouth_line_l_14);
  const node_mouth_line_l_14 = new THREE.Group();
  node_mouth_line_l_14.name = "Mouth line L__pivot";
  node_mouth_line_l_14.scale.set(1, 1, 1);
  if (endpoint_mouth_line_l_14) {
    node_mouth_line_l_14.position.copy(endpoint_mouth_line_l_14.start);
    node_mouth_line_l_14.rotation.set(0.0, 0.0, 0.0);
  } else {
    node_mouth_line_l_14.position.set(0.0568, 0.35, 0.05);
    node_mouth_line_l_14.rotation.set(0.0, 0.0, 0.0);
  }
  node_mouth_line_l_14.userData.sculptComponent = {"id": "mouth-line-l", "name": "Mouth line L", "level": "micro", "role": "mouth", "importance": 0.6, "confidence": 0.7, "primitive": "cylinder", "topologyClass": "surface-relief", "topologyRationale": "Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.", "geometryDescriptor": {"topologyIntent": "low-poly real-time organic", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:jaw", "contactType": "overlap", "embedDepth": 0.002, "localStart": [0.0568, 0.35, 0.05], "localEnd": [0.029, 0.478, 0.03], "baseRadius": 0.0065, "endRadius": 0.005, "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.006, "height": 0.13, "depth": 0.006, "units": "relative", "confidence": 0.7}, "transform": {"position": [0.0568, 0.35, 0.05], "rotation": [0, 0, 0], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "mouth-line-l", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "mouth"}}, "material": "mouth", "materialLayers": ["mouth"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["snout"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(43, 55, 51, 1.0)", "secondaryAlbedo": "rgba(43, 55, 51, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.5, "evidenceRefs": ["snout"]}};
  node_mouth_line_l_14.userData.actionProfile = {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "mouth-line-l", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "mouth"}};
  (nodes["root"] ?? root).add(node_mouth_line_l_14);
  nodes["mouth-line-l"] = node_mouth_line_l_14;
  const mesh_mouth_line_l_14Geometry = endpoint_mouth_line_l_14
    ? new THREE.CylinderGeometry(endpoint_mouth_line_l_14.endRadius, endpoint_mouth_line_l_14.baseRadius, endpoint_mouth_line_l_14.length, 8, 4)
    : new THREE.CylinderGeometry(0.5, 0.5, 1, 10, 4);
  if (!endpoint_mouth_line_l_14) {
    mesh_mouth_line_l_14Geometry.scale(1.0, 1.0, 1.0);
  }
  const mesh_mouth_line_l_14 = new THREE.Mesh(
    mesh_mouth_line_l_14Geometry,
    materialMap["mouth"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_mouth_line_l_14.name = "Mouth line L";
  if (endpoint_mouth_line_l_14) {
    mesh_mouth_line_l_14.position.copy(endpoint_mouth_line_l_14.midpoint);
    mesh_mouth_line_l_14.quaternion.copy(endpoint_mouth_line_l_14.quaternion);
  }
  mesh_mouth_line_l_14.castShadow = options.castShadow ?? true;
  mesh_mouth_line_l_14.receiveShadow = options.receiveShadow ?? true;
  mesh_mouth_line_l_14.userData.sculptComponent = {"id": "mouth-line-l", "name": "Mouth line L", "level": "micro", "role": "mouth", "importance": 0.6, "confidence": 0.7, "primitive": "cylinder", "topologyClass": "surface-relief", "topologyRationale": "Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.", "geometryDescriptor": {"topologyIntent": "low-poly real-time organic", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:jaw", "contactType": "overlap", "embedDepth": 0.002, "localStart": [0.0568, 0.35, 0.05], "localEnd": [0.029, 0.478, 0.03], "baseRadius": 0.0065, "endRadius": 0.005, "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.006, "height": 0.13, "depth": 0.006, "units": "relative", "confidence": 0.7}, "transform": {"position": [0.0568, 0.35, 0.05], "rotation": [0, 0, 0], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "mouth-line-l", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "mouth"}}, "material": "mouth", "materialLayers": ["mouth"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["snout"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(43, 55, 51, 1.0)", "secondaryAlbedo": "rgba(43, 55, 51, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.5, "evidenceRefs": ["snout"]}};
  node_mouth_line_l_14.add(mesh_mouth_line_l_14);
  meshes["mouth-line-l"] = mesh_mouth_line_l_14;
  colliders["mouth-line-l"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["mouth-line-l"] ??= [];
  destructionGroups["mouth-line-l"].push(node_mouth_line_l_14);

  const attachment_mouth_line_r_15 = {"parentSocket": "root:jaw", "contactType": "overlap", "embedDepth": 0.002, "localStart": [-0.0568, 0.35, 0.05], "localEnd": [-0.029, 0.478, 0.03], "baseRadius": 0.0065, "endRadius": 0.005, "gapTolerance": 0.004, "overlap": 0.002};
  const endpoint_mouth_line_r_15 = makeAttachmentEndpoint(attachment_mouth_line_r_15);
  const node_mouth_line_r_15 = new THREE.Group();
  node_mouth_line_r_15.name = "Mouth line R__pivot";
  node_mouth_line_r_15.scale.set(1, 1, 1);
  if (endpoint_mouth_line_r_15) {
    node_mouth_line_r_15.position.copy(endpoint_mouth_line_r_15.start);
    node_mouth_line_r_15.rotation.set(0.0, 0.0, 0.0);
  } else {
    node_mouth_line_r_15.position.set(-0.0568, 0.35, 0.05);
    node_mouth_line_r_15.rotation.set(0.0, 0.0, 0.0);
  }
  node_mouth_line_r_15.userData.sculptComponent = {"id": "mouth-line-r", "name": "Mouth line R", "level": "micro", "role": "mouth", "importance": 0.6, "confidence": 0.7, "primitive": "cylinder", "topologyClass": "surface-relief", "topologyRationale": "Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.", "geometryDescriptor": {"topologyIntent": "low-poly real-time organic", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:jaw", "contactType": "overlap", "embedDepth": 0.002, "localStart": [-0.0568, 0.35, 0.05], "localEnd": [-0.029, 0.478, 0.03], "baseRadius": 0.0065, "endRadius": 0.005, "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.006, "height": 0.13, "depth": 0.006, "units": "relative", "confidence": 0.7}, "transform": {"position": [-0.0568, 0.35, 0.05], "rotation": [0, 0, 0], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "mouth-line-r", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "mouth"}}, "material": "mouth", "materialLayers": ["mouth"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["snout"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(43, 55, 51, 1.0)", "secondaryAlbedo": "rgba(43, 55, 51, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.5, "evidenceRefs": ["snout"]}};
  node_mouth_line_r_15.userData.actionProfile = {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "mouth-line-r", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "mouth"}};
  (nodes["root"] ?? root).add(node_mouth_line_r_15);
  nodes["mouth-line-r"] = node_mouth_line_r_15;
  const mesh_mouth_line_r_15Geometry = endpoint_mouth_line_r_15
    ? new THREE.CylinderGeometry(endpoint_mouth_line_r_15.endRadius, endpoint_mouth_line_r_15.baseRadius, endpoint_mouth_line_r_15.length, 8, 4)
    : new THREE.CylinderGeometry(0.5, 0.5, 1, 10, 4);
  if (!endpoint_mouth_line_r_15) {
    mesh_mouth_line_r_15Geometry.scale(1.0, 1.0, 1.0);
  }
  const mesh_mouth_line_r_15 = new THREE.Mesh(
    mesh_mouth_line_r_15Geometry,
    materialMap["mouth"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_mouth_line_r_15.name = "Mouth line R";
  if (endpoint_mouth_line_r_15) {
    mesh_mouth_line_r_15.position.copy(endpoint_mouth_line_r_15.midpoint);
    mesh_mouth_line_r_15.quaternion.copy(endpoint_mouth_line_r_15.quaternion);
  }
  mesh_mouth_line_r_15.castShadow = options.castShadow ?? true;
  mesh_mouth_line_r_15.receiveShadow = options.receiveShadow ?? true;
  mesh_mouth_line_r_15.userData.sculptComponent = {"id": "mouth-line-r", "name": "Mouth line R", "level": "micro", "role": "mouth", "importance": 0.6, "confidence": 0.7, "primitive": "cylinder", "topologyClass": "surface-relief", "topologyRationale": "Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.", "geometryDescriptor": {"topologyIntent": "low-poly real-time organic", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:jaw", "contactType": "overlap", "embedDepth": 0.002, "localStart": [-0.0568, 0.35, 0.05], "localEnd": [-0.029, 0.478, 0.03], "baseRadius": 0.0065, "endRadius": 0.005, "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.006, "height": 0.13, "depth": 0.006, "units": "relative", "confidence": 0.7}, "transform": {"position": [-0.0568, 0.35, 0.05], "rotation": [0, 0, 0], "scale": [1, 1, 1]}, "actionProfile": {"animationRole": "static", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": false, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": false, "fractureGroup": "mouth-line-r", "seamRefs": [], "detachableFragments": [], "breakImpulse": 0.0, "debrisMaterial": "mouth"}}, "material": "mouth", "materialLayers": ["mouth"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["snout"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(43, 55, 51, 1.0)", "secondaryAlbedo": "rgba(43, 55, 51, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.5, "evidenceRefs": ["snout"]}};
  node_mouth_line_r_15.add(mesh_mouth_line_r_15);
  meshes["mouth-line-r"] = mesh_mouth_line_r_15;
  colliders["mouth-line-r"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["mouth-line-r"] ??= [];
  destructionGroups["mouth-line-r"].push(node_mouth_line_r_15);

  const endpoint_louse_01_16 = makeAttachmentEndpoint(null);
  const node_louse_01_16 = new THREE.Group();
  node_louse_01_16.name = "Sea louse 1__pivot";
  node_louse_01_16.scale.set(1, 1, 1);
  if (endpoint_louse_01_16) {
    node_louse_01_16.position.copy(endpoint_louse_01_16.start);
    node_louse_01_16.rotation.set(0.0, 0.0, 0.0);
  } else {
    node_louse_01_16.position.set(0.071, 0.08, -0.06);
    node_louse_01_16.rotation.set(0.0, 0.0, 0.0);
  }
  node_louse_01_16.userData.sculptComponent = {"id": "louse-01", "name": "Sea louse 1", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [0.071, 0.08, -0.06], "localEnd": [0.071, 0.09, -0.06], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [0.071, 0.08, -0.06], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-01", "seamRefs": [], "detachableFragments": ["louse-01"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_01_16.userData.actionProfile = {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-01", "seamRefs": [], "detachableFragments": ["louse-01"], "breakImpulse": 0.4, "debrisMaterial": "louse"}};
  (nodes["root"] ?? root).add(node_louse_01_16);
  nodes["louse-01"] = node_louse_01_16;
  const mesh_louse_01_16Geometry = endpoint_louse_01_16
    ? new THREE.CylinderGeometry(endpoint_louse_01_16.endRadius, endpoint_louse_01_16.baseRadius, endpoint_louse_01_16.length, 8, 4)
    : new THREE.SphereGeometry(0.5, 16, 10);
  if (!endpoint_louse_01_16) {
    mesh_louse_01_16Geometry.scale(0.008, 0.024, 0.015);
  }
  const mesh_louse_01_16 = new THREE.Mesh(
    mesh_louse_01_16Geometry,
    materialMap["louse"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_louse_01_16.name = "Sea louse 1";
  if (endpoint_louse_01_16) {
    mesh_louse_01_16.position.copy(endpoint_louse_01_16.midpoint);
    mesh_louse_01_16.quaternion.copy(endpoint_louse_01_16.quaternion);
  }
  mesh_louse_01_16.castShadow = options.castShadow ?? true;
  mesh_louse_01_16.receiveShadow = options.receiveShadow ?? true;
  mesh_louse_01_16.userData.sculptComponent = {"id": "louse-01", "name": "Sea louse 1", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [0.071, 0.08, -0.06], "localEnd": [0.071, 0.09, -0.06], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [0.071, 0.08, -0.06], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-01", "seamRefs": [], "detachableFragments": ["louse-01"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_01_16.add(mesh_louse_01_16);
  meshes["louse-01"] = mesh_louse_01_16;
  colliders["louse-01"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["louse-01"] ??= [];
  destructionGroups["louse-01"].push(node_louse_01_16);

  const endpoint_louse_02_17 = makeAttachmentEndpoint(null);
  const node_louse_02_17 = new THREE.Group();
  node_louse_02_17.name = "Sea louse 2__pivot";
  node_louse_02_17.scale.set(1, 1, 1);
  if (endpoint_louse_02_17) {
    node_louse_02_17.position.copy(endpoint_louse_02_17.start);
    node_louse_02_17.rotation.set(0.0, 0.0, 0.0);
  } else {
    node_louse_02_17.position.set(0.0708, -0.05, -0.03);
    node_louse_02_17.rotation.set(0.0, 0.0, 0.0);
  }
  node_louse_02_17.userData.sculptComponent = {"id": "louse-02", "name": "Sea louse 2", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [0.0708, -0.05, -0.03], "localEnd": [0.0708, -0.04, -0.03], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [0.0708, -0.05, -0.03], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-02", "seamRefs": [], "detachableFragments": ["louse-02"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_02_17.userData.actionProfile = {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-02", "seamRefs": [], "detachableFragments": ["louse-02"], "breakImpulse": 0.4, "debrisMaterial": "louse"}};
  (nodes["root"] ?? root).add(node_louse_02_17);
  nodes["louse-02"] = node_louse_02_17;
  const mesh_louse_02_17Geometry = endpoint_louse_02_17
    ? new THREE.CylinderGeometry(endpoint_louse_02_17.endRadius, endpoint_louse_02_17.baseRadius, endpoint_louse_02_17.length, 8, 4)
    : new THREE.SphereGeometry(0.5, 16, 10);
  if (!endpoint_louse_02_17) {
    mesh_louse_02_17Geometry.scale(0.008, 0.024, 0.015);
  }
  const mesh_louse_02_17 = new THREE.Mesh(
    mesh_louse_02_17Geometry,
    materialMap["louse"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_louse_02_17.name = "Sea louse 2";
  if (endpoint_louse_02_17) {
    mesh_louse_02_17.position.copy(endpoint_louse_02_17.midpoint);
    mesh_louse_02_17.quaternion.copy(endpoint_louse_02_17.quaternion);
  }
  mesh_louse_02_17.castShadow = options.castShadow ?? true;
  mesh_louse_02_17.receiveShadow = options.receiveShadow ?? true;
  mesh_louse_02_17.userData.sculptComponent = {"id": "louse-02", "name": "Sea louse 2", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [0.0708, -0.05, -0.03], "localEnd": [0.0708, -0.04, -0.03], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [0.0708, -0.05, -0.03], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-02", "seamRefs": [], "detachableFragments": ["louse-02"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_02_17.add(mesh_louse_02_17);
  meshes["louse-02"] = mesh_louse_02_17;
  colliders["louse-02"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["louse-02"] ??= [];
  destructionGroups["louse-02"].push(node_louse_02_17);

  const endpoint_louse_03_18 = makeAttachmentEndpoint(null);
  const node_louse_03_18 = new THREE.Group();
  node_louse_03_18.name = "Sea louse 3__pivot";
  node_louse_03_18.scale.set(1, 1, 1);
  if (endpoint_louse_03_18) {
    node_louse_03_18.position.copy(endpoint_louse_03_18.start);
    node_louse_03_18.rotation.set(0.0, 0.0, 0.0);
  } else {
    node_louse_03_18.position.set(0.0771, 0.02, 0.02);
    node_louse_03_18.rotation.set(0.0, 0.0, 0.0);
  }
  node_louse_03_18.userData.sculptComponent = {"id": "louse-03", "name": "Sea louse 3", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [0.0771, 0.02, 0.02], "localEnd": [0.0771, 0.03, 0.02], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [0.0771, 0.02, 0.02], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-03", "seamRefs": [], "detachableFragments": ["louse-03"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_03_18.userData.actionProfile = {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-03", "seamRefs": [], "detachableFragments": ["louse-03"], "breakImpulse": 0.4, "debrisMaterial": "louse"}};
  (nodes["root"] ?? root).add(node_louse_03_18);
  nodes["louse-03"] = node_louse_03_18;
  const mesh_louse_03_18Geometry = endpoint_louse_03_18
    ? new THREE.CylinderGeometry(endpoint_louse_03_18.endRadius, endpoint_louse_03_18.baseRadius, endpoint_louse_03_18.length, 8, 4)
    : new THREE.SphereGeometry(0.5, 16, 10);
  if (!endpoint_louse_03_18) {
    mesh_louse_03_18Geometry.scale(0.008, 0.024, 0.015);
  }
  const mesh_louse_03_18 = new THREE.Mesh(
    mesh_louse_03_18Geometry,
    materialMap["louse"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_louse_03_18.name = "Sea louse 3";
  if (endpoint_louse_03_18) {
    mesh_louse_03_18.position.copy(endpoint_louse_03_18.midpoint);
    mesh_louse_03_18.quaternion.copy(endpoint_louse_03_18.quaternion);
  }
  mesh_louse_03_18.castShadow = options.castShadow ?? true;
  mesh_louse_03_18.receiveShadow = options.receiveShadow ?? true;
  mesh_louse_03_18.userData.sculptComponent = {"id": "louse-03", "name": "Sea louse 3", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [0.0771, 0.02, 0.02], "localEnd": [0.0771, 0.03, 0.02], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [0.0771, 0.02, 0.02], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-03", "seamRefs": [], "detachableFragments": ["louse-03"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_03_18.add(mesh_louse_03_18);
  meshes["louse-03"] = mesh_louse_03_18;
  colliders["louse-03"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["louse-03"] ??= [];
  destructionGroups["louse-03"].push(node_louse_03_18);

  const endpoint_louse_04_19 = makeAttachmentEndpoint(null);
  const node_louse_04_19 = new THREE.Group();
  node_louse_04_19.name = "Sea louse 4__pivot";
  node_louse_04_19.scale.set(1, 1, 1);
  if (endpoint_louse_04_19) {
    node_louse_04_19.position.copy(endpoint_louse_04_19.start);
    node_louse_04_19.rotation.set(0.0, 0.0, 0.0);
  } else {
    node_louse_04_19.position.set(0.0674, -0.12, -0.01);
    node_louse_04_19.rotation.set(0.0, 0.0, 0.0);
  }
  node_louse_04_19.userData.sculptComponent = {"id": "louse-04", "name": "Sea louse 4", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [0.0674, -0.12, -0.01], "localEnd": [0.0674, -0.11, -0.01], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [0.0674, -0.12, -0.01], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-04", "seamRefs": [], "detachableFragments": ["louse-04"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_04_19.userData.actionProfile = {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-04", "seamRefs": [], "detachableFragments": ["louse-04"], "breakImpulse": 0.4, "debrisMaterial": "louse"}};
  (nodes["root"] ?? root).add(node_louse_04_19);
  nodes["louse-04"] = node_louse_04_19;
  const mesh_louse_04_19Geometry = endpoint_louse_04_19
    ? new THREE.CylinderGeometry(endpoint_louse_04_19.endRadius, endpoint_louse_04_19.baseRadius, endpoint_louse_04_19.length, 8, 4)
    : new THREE.SphereGeometry(0.5, 16, 10);
  if (!endpoint_louse_04_19) {
    mesh_louse_04_19Geometry.scale(0.008, 0.024, 0.015);
  }
  const mesh_louse_04_19 = new THREE.Mesh(
    mesh_louse_04_19Geometry,
    materialMap["louse"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_louse_04_19.name = "Sea louse 4";
  if (endpoint_louse_04_19) {
    mesh_louse_04_19.position.copy(endpoint_louse_04_19.midpoint);
    mesh_louse_04_19.quaternion.copy(endpoint_louse_04_19.quaternion);
  }
  mesh_louse_04_19.castShadow = options.castShadow ?? true;
  mesh_louse_04_19.receiveShadow = options.receiveShadow ?? true;
  mesh_louse_04_19.userData.sculptComponent = {"id": "louse-04", "name": "Sea louse 4", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [0.0674, -0.12, -0.01], "localEnd": [0.0674, -0.11, -0.01], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [0.0674, -0.12, -0.01], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-04", "seamRefs": [], "detachableFragments": ["louse-04"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_04_19.add(mesh_louse_04_19);
  meshes["louse-04"] = mesh_louse_04_19;
  colliders["louse-04"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["louse-04"] ??= [];
  destructionGroups["louse-04"].push(node_louse_04_19);

  const endpoint_louse_05_20 = makeAttachmentEndpoint(null);
  const node_louse_05_20 = new THREE.Group();
  node_louse_05_20.name = "Sea louse 5__pivot";
  node_louse_05_20.scale.set(1, 1, 1);
  if (endpoint_louse_05_20) {
    node_louse_05_20.position.copy(endpoint_louse_05_20.start);
    node_louse_05_20.rotation.set(0.0, 0.0, 0.0);
  } else {
    node_louse_05_20.position.set(0.0713, 0.2, -0.05);
    node_louse_05_20.rotation.set(0.0, 0.0, 0.0);
  }
  node_louse_05_20.userData.sculptComponent = {"id": "louse-05", "name": "Sea louse 5", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [0.0713, 0.2, -0.05], "localEnd": [0.0713, 0.21, -0.05], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [0.0713, 0.2, -0.05], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-05", "seamRefs": [], "detachableFragments": ["louse-05"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_05_20.userData.actionProfile = {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-05", "seamRefs": [], "detachableFragments": ["louse-05"], "breakImpulse": 0.4, "debrisMaterial": "louse"}};
  (nodes["root"] ?? root).add(node_louse_05_20);
  nodes["louse-05"] = node_louse_05_20;
  const mesh_louse_05_20Geometry = endpoint_louse_05_20
    ? new THREE.CylinderGeometry(endpoint_louse_05_20.endRadius, endpoint_louse_05_20.baseRadius, endpoint_louse_05_20.length, 8, 4)
    : new THREE.SphereGeometry(0.5, 16, 10);
  if (!endpoint_louse_05_20) {
    mesh_louse_05_20Geometry.scale(0.008, 0.024, 0.015);
  }
  const mesh_louse_05_20 = new THREE.Mesh(
    mesh_louse_05_20Geometry,
    materialMap["louse"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_louse_05_20.name = "Sea louse 5";
  if (endpoint_louse_05_20) {
    mesh_louse_05_20.position.copy(endpoint_louse_05_20.midpoint);
    mesh_louse_05_20.quaternion.copy(endpoint_louse_05_20.quaternion);
  }
  mesh_louse_05_20.castShadow = options.castShadow ?? true;
  mesh_louse_05_20.receiveShadow = options.receiveShadow ?? true;
  mesh_louse_05_20.userData.sculptComponent = {"id": "louse-05", "name": "Sea louse 5", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [0.0713, 0.2, -0.05], "localEnd": [0.0713, 0.21, -0.05], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [0.0713, 0.2, -0.05], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-05", "seamRefs": [], "detachableFragments": ["louse-05"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_05_20.add(mesh_louse_05_20);
  meshes["louse-05"] = mesh_louse_05_20;
  colliders["louse-05"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["louse-05"] ??= [];
  destructionGroups["louse-05"].push(node_louse_05_20);

  const endpoint_louse_06_21 = makeAttachmentEndpoint(null);
  const node_louse_06_21 = new THREE.Group();
  node_louse_06_21.name = "Sea louse 6__pivot";
  node_louse_06_21.scale.set(1, 1, 1);
  if (endpoint_louse_06_21) {
    node_louse_06_21.position.copy(endpoint_louse_06_21.start);
    node_louse_06_21.rotation.set(0.0, 0.0, 0.0);
  } else {
    node_louse_06_21.position.set(0.0735, 0.1, 0.05);
    node_louse_06_21.rotation.set(0.0, 0.0, 0.0);
  }
  node_louse_06_21.userData.sculptComponent = {"id": "louse-06", "name": "Sea louse 6", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [0.0735, 0.1, 0.05], "localEnd": [0.0735, 0.11, 0.05], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [0.0735, 0.1, 0.05], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-06", "seamRefs": [], "detachableFragments": ["louse-06"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_06_21.userData.actionProfile = {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-06", "seamRefs": [], "detachableFragments": ["louse-06"], "breakImpulse": 0.4, "debrisMaterial": "louse"}};
  (nodes["root"] ?? root).add(node_louse_06_21);
  nodes["louse-06"] = node_louse_06_21;
  const mesh_louse_06_21Geometry = endpoint_louse_06_21
    ? new THREE.CylinderGeometry(endpoint_louse_06_21.endRadius, endpoint_louse_06_21.baseRadius, endpoint_louse_06_21.length, 8, 4)
    : new THREE.SphereGeometry(0.5, 16, 10);
  if (!endpoint_louse_06_21) {
    mesh_louse_06_21Geometry.scale(0.008, 0.024, 0.015);
  }
  const mesh_louse_06_21 = new THREE.Mesh(
    mesh_louse_06_21Geometry,
    materialMap["louse"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_louse_06_21.name = "Sea louse 6";
  if (endpoint_louse_06_21) {
    mesh_louse_06_21.position.copy(endpoint_louse_06_21.midpoint);
    mesh_louse_06_21.quaternion.copy(endpoint_louse_06_21.quaternion);
  }
  mesh_louse_06_21.castShadow = options.castShadow ?? true;
  mesh_louse_06_21.receiveShadow = options.receiveShadow ?? true;
  mesh_louse_06_21.userData.sculptComponent = {"id": "louse-06", "name": "Sea louse 6", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [0.0735, 0.1, 0.05], "localEnd": [0.0735, 0.11, 0.05], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [0.0735, 0.1, 0.05], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-06", "seamRefs": [], "detachableFragments": ["louse-06"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_06_21.add(mesh_louse_06_21);
  meshes["louse-06"] = mesh_louse_06_21;
  colliders["louse-06"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["louse-06"] ??= [];
  destructionGroups["louse-06"].push(node_louse_06_21);

  const endpoint_louse_07_22 = makeAttachmentEndpoint(null);
  const node_louse_07_22 = new THREE.Group();
  node_louse_07_22.name = "Sea louse 7__pivot";
  node_louse_07_22.scale.set(1, 1, 1);
  if (endpoint_louse_07_22) {
    node_louse_07_22.position.copy(endpoint_louse_07_22.start);
    node_louse_07_22.rotation.set(0.0, 0.0, 0.0);
  } else {
    node_louse_07_22.position.set(-0.064, -0.02, -0.07);
    node_louse_07_22.rotation.set(0.0, 0.0, 0.0);
  }
  node_louse_07_22.userData.sculptComponent = {"id": "louse-07", "name": "Sea louse 7", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [-0.064, -0.02, -0.07], "localEnd": [-0.064, -0.01, -0.07], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [-0.064, -0.02, -0.07], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-07", "seamRefs": [], "detachableFragments": ["louse-07"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_07_22.userData.actionProfile = {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-07", "seamRefs": [], "detachableFragments": ["louse-07"], "breakImpulse": 0.4, "debrisMaterial": "louse"}};
  (nodes["root"] ?? root).add(node_louse_07_22);
  nodes["louse-07"] = node_louse_07_22;
  const mesh_louse_07_22Geometry = endpoint_louse_07_22
    ? new THREE.CylinderGeometry(endpoint_louse_07_22.endRadius, endpoint_louse_07_22.baseRadius, endpoint_louse_07_22.length, 8, 4)
    : new THREE.SphereGeometry(0.5, 16, 10);
  if (!endpoint_louse_07_22) {
    mesh_louse_07_22Geometry.scale(0.008, 0.024, 0.015);
  }
  const mesh_louse_07_22 = new THREE.Mesh(
    mesh_louse_07_22Geometry,
    materialMap["louse"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_louse_07_22.name = "Sea louse 7";
  if (endpoint_louse_07_22) {
    mesh_louse_07_22.position.copy(endpoint_louse_07_22.midpoint);
    mesh_louse_07_22.quaternion.copy(endpoint_louse_07_22.quaternion);
  }
  mesh_louse_07_22.castShadow = options.castShadow ?? true;
  mesh_louse_07_22.receiveShadow = options.receiveShadow ?? true;
  mesh_louse_07_22.userData.sculptComponent = {"id": "louse-07", "name": "Sea louse 7", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [-0.064, -0.02, -0.07], "localEnd": [-0.064, -0.01, -0.07], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [-0.064, -0.02, -0.07], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-07", "seamRefs": [], "detachableFragments": ["louse-07"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_07_22.add(mesh_louse_07_22);
  meshes["louse-07"] = mesh_louse_07_22;
  colliders["louse-07"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["louse-07"] ??= [];
  destructionGroups["louse-07"].push(node_louse_07_22);

  const endpoint_louse_08_23 = makeAttachmentEndpoint(null);
  const node_louse_08_23 = new THREE.Group();
  node_louse_08_23.name = "Sea louse 8__pivot";
  node_louse_08_23.scale.set(1, 1, 1);
  if (endpoint_louse_08_23) {
    node_louse_08_23.position.copy(endpoint_louse_08_23.start);
    node_louse_08_23.rotation.set(0.0, 0.0, 0.0);
  } else {
    node_louse_08_23.position.set(-0.0788, 0.12, -0.0);
    node_louse_08_23.rotation.set(0.0, 0.0, 0.0);
  }
  node_louse_08_23.userData.sculptComponent = {"id": "louse-08", "name": "Sea louse 8", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [-0.0788, 0.12, -0.0], "localEnd": [-0.0788, 0.13, -0.0], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [-0.0788, 0.12, -0.0], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-08", "seamRefs": [], "detachableFragments": ["louse-08"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_08_23.userData.actionProfile = {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-08", "seamRefs": [], "detachableFragments": ["louse-08"], "breakImpulse": 0.4, "debrisMaterial": "louse"}};
  (nodes["root"] ?? root).add(node_louse_08_23);
  nodes["louse-08"] = node_louse_08_23;
  const mesh_louse_08_23Geometry = endpoint_louse_08_23
    ? new THREE.CylinderGeometry(endpoint_louse_08_23.endRadius, endpoint_louse_08_23.baseRadius, endpoint_louse_08_23.length, 8, 4)
    : new THREE.SphereGeometry(0.5, 16, 10);
  if (!endpoint_louse_08_23) {
    mesh_louse_08_23Geometry.scale(0.008, 0.024, 0.015);
  }
  const mesh_louse_08_23 = new THREE.Mesh(
    mesh_louse_08_23Geometry,
    materialMap["louse"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_louse_08_23.name = "Sea louse 8";
  if (endpoint_louse_08_23) {
    mesh_louse_08_23.position.copy(endpoint_louse_08_23.midpoint);
    mesh_louse_08_23.quaternion.copy(endpoint_louse_08_23.quaternion);
  }
  mesh_louse_08_23.castShadow = options.castShadow ?? true;
  mesh_louse_08_23.receiveShadow = options.receiveShadow ?? true;
  mesh_louse_08_23.userData.sculptComponent = {"id": "louse-08", "name": "Sea louse 8", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [-0.0788, 0.12, -0.0], "localEnd": [-0.0788, 0.13, -0.0], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [-0.0788, 0.12, -0.0], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-08", "seamRefs": [], "detachableFragments": ["louse-08"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_08_23.add(mesh_louse_08_23);
  meshes["louse-08"] = mesh_louse_08_23;
  colliders["louse-08"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["louse-08"] ??= [];
  destructionGroups["louse-08"].push(node_louse_08_23);

  const endpoint_louse_09_24 = makeAttachmentEndpoint(null);
  const node_louse_09_24 = new THREE.Group();
  node_louse_09_24.name = "Sea louse 9__pivot";
  node_louse_09_24.scale.set(1, 1, 1);
  if (endpoint_louse_09_24) {
    node_louse_09_24.position.copy(endpoint_louse_09_24.start);
    node_louse_09_24.rotation.set(0.0, 0.0, 0.0);
  } else {
    node_louse_09_24.position.set(-0.0601, -0.15, -0.04);
    node_louse_09_24.rotation.set(0.0, 0.0, 0.0);
  }
  node_louse_09_24.userData.sculptComponent = {"id": "louse-09", "name": "Sea louse 9", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [-0.0601, -0.15, -0.04], "localEnd": [-0.0601, -0.14, -0.04], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [-0.0601, -0.15, -0.04], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-09", "seamRefs": [], "detachableFragments": ["louse-09"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_09_24.userData.actionProfile = {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-09", "seamRefs": [], "detachableFragments": ["louse-09"], "breakImpulse": 0.4, "debrisMaterial": "louse"}};
  (nodes["root"] ?? root).add(node_louse_09_24);
  nodes["louse-09"] = node_louse_09_24;
  const mesh_louse_09_24Geometry = endpoint_louse_09_24
    ? new THREE.CylinderGeometry(endpoint_louse_09_24.endRadius, endpoint_louse_09_24.baseRadius, endpoint_louse_09_24.length, 8, 4)
    : new THREE.SphereGeometry(0.5, 16, 10);
  if (!endpoint_louse_09_24) {
    mesh_louse_09_24Geometry.scale(0.008, 0.024, 0.015);
  }
  const mesh_louse_09_24 = new THREE.Mesh(
    mesh_louse_09_24Geometry,
    materialMap["louse"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_louse_09_24.name = "Sea louse 9";
  if (endpoint_louse_09_24) {
    mesh_louse_09_24.position.copy(endpoint_louse_09_24.midpoint);
    mesh_louse_09_24.quaternion.copy(endpoint_louse_09_24.quaternion);
  }
  mesh_louse_09_24.castShadow = options.castShadow ?? true;
  mesh_louse_09_24.receiveShadow = options.receiveShadow ?? true;
  mesh_louse_09_24.userData.sculptComponent = {"id": "louse-09", "name": "Sea louse 9", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [-0.0601, -0.15, -0.04], "localEnd": [-0.0601, -0.14, -0.04], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [-0.0601, -0.15, -0.04], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-09", "seamRefs": [], "detachableFragments": ["louse-09"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_09_24.add(mesh_louse_09_24);
  meshes["louse-09"] = mesh_louse_09_24;
  colliders["louse-09"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["louse-09"] ??= [];
  destructionGroups["louse-09"].push(node_louse_09_24);

  const endpoint_louse_10_25 = makeAttachmentEndpoint(null);
  const node_louse_10_25 = new THREE.Group();
  node_louse_10_25.name = "Sea louse 10__pivot";
  node_louse_10_25.scale.set(1, 1, 1);
  if (endpoint_louse_10_25) {
    node_louse_10_25.position.copy(endpoint_louse_10_25.start);
    node_louse_10_25.rotation.set(0.0, 0.0, 0.0);
  } else {
    node_louse_10_25.position.set(-0.0713, 0.27, -0.02);
    node_louse_10_25.rotation.set(0.0, 0.0, 0.0);
  }
  node_louse_10_25.userData.sculptComponent = {"id": "louse-10", "name": "Sea louse 10", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [-0.0713, 0.27, -0.02], "localEnd": [-0.0713, 0.28, -0.02], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [-0.0713, 0.27, -0.02], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-10", "seamRefs": [], "detachableFragments": ["louse-10"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_10_25.userData.actionProfile = {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-10", "seamRefs": [], "detachableFragments": ["louse-10"], "breakImpulse": 0.4, "debrisMaterial": "louse"}};
  (nodes["root"] ?? root).add(node_louse_10_25);
  nodes["louse-10"] = node_louse_10_25;
  const mesh_louse_10_25Geometry = endpoint_louse_10_25
    ? new THREE.CylinderGeometry(endpoint_louse_10_25.endRadius, endpoint_louse_10_25.baseRadius, endpoint_louse_10_25.length, 8, 4)
    : new THREE.SphereGeometry(0.5, 16, 10);
  if (!endpoint_louse_10_25) {
    mesh_louse_10_25Geometry.scale(0.008, 0.024, 0.015);
  }
  const mesh_louse_10_25 = new THREE.Mesh(
    mesh_louse_10_25Geometry,
    materialMap["louse"] ?? new THREE.MeshStandardMaterial({ color: 0x888888 })
  );
  mesh_louse_10_25.name = "Sea louse 10";
  if (endpoint_louse_10_25) {
    mesh_louse_10_25.position.copy(endpoint_louse_10_25.midpoint);
    mesh_louse_10_25.quaternion.copy(endpoint_louse_10_25.quaternion);
  }
  mesh_louse_10_25.castShadow = options.castShadow ?? true;
  mesh_louse_10_25.receiveShadow = options.receiveShadow ?? true;
  mesh_louse_10_25.userData.sculptComponent = {"id": "louse-10", "name": "Sea louse 10", "level": "micro", "role": "parasite", "importance": 0.6, "confidence": 0.65, "primitive": "ellipsoid", "topologyClass": "assembled-solid", "topologyRationale": "Louse carapace is a small flattened convex blob sitting proud of the skin.", "geometryDescriptor": {"topologyIntent": "low-poly blockout", "edgeTreatment": {"type": "none", "bevelRadius": 0.0, "segments": 1}, "deformationStack": [], "uvStrategy": "generated procedural coordinates", "normalStrategy": "vertex normals from generated geometry"}, "parent": "root", "attachment": {"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002, "localStart": [-0.0713, 0.27, -0.02], "localEnd": [-0.0713, 0.28, -0.02], "gapTolerance": 0.004, "overlap": 0.002}, "dimensions": {"width": 0.008, "height": 0.024, "depth": 0.015, "units": "relative", "confidence": 0.65}, "transform": {"position": [-0.0713, 0.27, -0.02], "rotation": [0, 0, 0], "scale": [0.008, 0.024, 0.015]}, "actionProfile": {"animationRole": "detach", "pivot": {"mode": "center", "localPosition": [0, 0, 0], "axis": [0, 1, 0], "confidence": 0.5}, "transformChannels": {"translate": true, "rotate": true, "scale": true, "bend": false, "twist": false, "detach": true, "visibility": true, "materialState": true}, "sockets": [], "collider": {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"}, "constraints": [], "destruction": {"breakable": true, "fractureGroup": "louse-10", "seamRefs": [], "detachableFragments": ["louse-10"], "breakImpulse": 0.4, "debrisMaterial": "louse"}}, "material": "louse", "materialLayers": ["louse"], "deformations": [], "joints": [], "seams": [], "localFeatures": [], "surfaceDetail": {"macroRoughness": 0.0, "microRoughness": 0.0, "bumpAmplitude": 0.0, "normalPattern": "", "displacementPattern": "", "occlusionPattern": "", "edgeWearPattern": "", "notes": ""}, "evidenceRefs": ["flank+head"], "details": [], "fidelityTier": "form", "colorMaterialRecipe": {"dominantAlbedo": "rgba(114, 103, 83, 1.0)", "secondaryAlbedo": "rgba(114, 103, 83, 1.0)", "materialClass": "skin", "materialClassConfidence": 0.55, "evidenceRefs": ["flank+head"]}};
  node_louse_10_25.add(mesh_louse_10_25);
  meshes["louse-10"] = mesh_louse_10_25;
  colliders["louse-10"] = {"type": "sphere", "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": false, "notes": "proxy for game hit-tests"};
  destructionGroups["louse-10"] ??= [];
  destructionGroups["louse-10"].push(node_louse_10_25);
  // repetition system "sea-lice" describes 10 parts that are already built individually; not instanced.
  // repetition system "paired-fins" describes 4 parts that are already built individually; not instanced.

  root.userData.sculptRuntime = { nodes, meshes, sockets, colliders, destructionGroups } satisfies ProceduralModelRuntime;
  root.userData.lookDevTargets = {"qualityPriority": "reference-fidelity", "materialPass": {"albedoPaletteRequired": true, "roughnessVariationRequired": true, "normalOrBumpRequired": true, "localOverridesRequired": true, "minimumTextureResolution": 1024, "preferredTextureResolution": 2048, "independentMapChannels": ["albedo", "roughness", "height", "normal", "ambient-occlusion"], "requiredSurfaceFrequencyBands": ["macro", "meso", "micro"], "geometryReliefRequiredWhenSilhouetteAffected": true, "referencePbrExtraction": {"requiredWhenSourceImagePresent": true, "targetThreshold": 0.7, "stopOnLowConfidence": true, "script": "forge/stage1_intake/extract_pbr_evidence.py", "acceptedLimitation": "single-image extraction is reference-derived inference, not exact photogrammetry"}, "mustAvoid": ["single flat albedo per material", "uniform roughness", "albedo texture reused as roughness/height/normal/AO", "single-frequency random noise", "plastic-looking smooth bark, stone, cloth, foliage, or aged material", "local color/detail described only in prose without material masks", "claiming exact PBR recovery when confidence is below the target threshold"]}, "lightingPass": {"requiredTerms": ["key light", "fill light", "rim or environment light", "exposure", "tone mapping", "background", "contact shadow"], "mustAvoid": ["ambient-only lighting", "flat value range", "missing contact shadow", "reference lighting copied without separating material readability"]}, "screenshotReview": ["Compare albedo palette and local color zones.", "Compare roughness/normal/bump response under light.", "Compare cavity dirt, edge wear, stains, moss, scratches, or other local masks.", "Compare key/fill/rim structure, exposure, tone mapping, background, and contact shadows.", "Capture a neutral-light render to verify material readability without reference lighting.", "Capture a grazing-light close-up to expose flat normals, uniform roughness, tiling, and plastic highlights.", "Capture a reference-matched render from the same camera framing as the source."]};
  root.userData.actionReadiness = {
    note: 'Use root.userData.sculptRuntime.nodes for transforms, sockets for attachments, colliders for physics proxies, and destructionGroups for breakable sets.',
  };
  return root;
}

export function createAtlanticSalmonLookDevLights(
  mode: 'neutral' | 'grazing' | 'reference' = 'neutral',
): THREE.Group {
  const lights = new THREE.Group();
  lights.name = "Atlantic Salmon look-dev lights";
  const hemi = new THREE.HemisphereLight(
    mode === 'reference' ? 0xfff0d6 : 0xf2f4ff,
    0x363b42,
    mode === 'grazing' ? 0.28 : mode === 'reference' ? 0.72 : 0.85,
  );
  lights.add(hemi);
  const key = new THREE.DirectionalLight(
    mode === 'reference' ? 0xffcf8a : 0xfff4e8,
    mode === 'grazing' ? 4.2 : mode === 'reference' ? 2.6 : 2.15,
  );
  if (mode === 'grazing') key.position.set(7.5, 1.1, 4.0);
  else if (mode === 'reference') key.position.set(-4.5, 7.5, 5.0);
  else key.position.set(-4.0, 6.0, 5.5);
  key.castShadow = true;
  key.shadow.mapSize.set(4096, 4096);
  key.shadow.bias = -0.00025;
  key.shadow.normalBias = 0.018;
  key.shadow.radius = 7;
  key.shadow.blurSamples = 24;
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 30;
  key.shadow.camera.left = -2.6;
  key.shadow.camera.right = 2.6;
  key.shadow.camera.top = 2.6;
  key.shadow.camera.bottom = -2.6;
  key.shadow.camera.updateProjectionMatrix();
  lights.add(key);
  const fill = new THREE.DirectionalLight(0xa8c4ff, mode === 'grazing' ? 0.12 : 0.42);
  fill.position.set(4.0, 3.0, 3.5);
  lights.add(fill);
  const rim = new THREE.DirectionalLight(0xfff1c4, mode === 'grazing' ? 0.28 : 0.85);
  rim.position.set(0.5, 4.5, -6.0);
  lights.add(rim);
  lights.userData.reviewMode = mode;
  lights.userData.lightingFromPhoto = [{"id": "key", "type": "directional", "direction": "from above, slightly frontal (sun through water surface)", "color": "#cfeff2", "intensity": 1.6}, {"id": "fill", "type": "hemisphere", "skyColor": "#5fb6c4", "groundColor": "#0b2a33", "intensity": 0.9, "notes": "underwater ambient"}, {"id": "rim", "type": "directional", "direction": "from behind-above", "color": "#9ad8e0", "intensity": 0.6}, {"id": "tone", "type": "exposure", "notes": "ACES filmic tone mapping, exposure 1.0; soft ambient occlusion feel from the countershade, no ground shadow underwater (exponential fog instead)"}];
  lights.userData.lookDevTargets = {"qualityPriority": "reference-fidelity", "materialPass": {"albedoPaletteRequired": true, "roughnessVariationRequired": true, "normalOrBumpRequired": true, "localOverridesRequired": true, "minimumTextureResolution": 1024, "preferredTextureResolution": 2048, "independentMapChannels": ["albedo", "roughness", "height", "normal", "ambient-occlusion"], "requiredSurfaceFrequencyBands": ["macro", "meso", "micro"], "geometryReliefRequiredWhenSilhouetteAffected": true, "referencePbrExtraction": {"requiredWhenSourceImagePresent": true, "targetThreshold": 0.7, "stopOnLowConfidence": true, "script": "forge/stage1_intake/extract_pbr_evidence.py", "acceptedLimitation": "single-image extraction is reference-derived inference, not exact photogrammetry"}, "mustAvoid": ["single flat albedo per material", "uniform roughness", "albedo texture reused as roughness/height/normal/AO", "single-frequency random noise", "plastic-looking smooth bark, stone, cloth, foliage, or aged material", "local color/detail described only in prose without material masks", "claiming exact PBR recovery when confidence is below the target threshold"]}, "lightingPass": {"requiredTerms": ["key light", "fill light", "rim or environment light", "exposure", "tone mapping", "background", "contact shadow"], "mustAvoid": ["ambient-only lighting", "flat value range", "missing contact shadow", "reference lighting copied without separating material readability"]}, "screenshotReview": ["Compare albedo palette and local color zones.", "Compare roughness/normal/bump response under light.", "Compare cavity dirt, edge wear, stains, moss, scratches, or other local masks.", "Compare key/fill/rim structure, exposure, tone mapping, background, and contact shadows.", "Capture a neutral-light render to verify material readability without reference lighting.", "Capture a grazing-light close-up to expose flat normals, uniform roughness, tiling, and plastic highlights.", "Capture a reference-matched render from the same camera framing as the source."]};
  return lights;
}

// PBR materials (clearcoat/iridescence/transmission/anisotropy) need an environment
// map to visually behave as intended — call this once per renderer and assign the
// result to scene.environment before rendering. No external HDR asset required.
export function createAtlanticSalmonEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const texture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  return texture;
}

// Plan 1.3 §3.2 — auto-framing by bounding box. The Divine Eye can only compare a
// render to the reference if the object is FRAMED consistently (an object framed
// differently scores as wrong even when its shape is right). This positions the camera
// deterministically from the object's bounding box so it fills the frame at a stable
// margin, and sets near/far to the object scale. Call after adding the model to the
// scene, and again on resize (after updating camera.aspect).
export function frameAtlanticSalmonCamera(
  camera: THREE.PerspectiveCamera,
  object: THREE.Object3D,
  options: { margin?: number; azimuthDeg?: number; elevationDeg?: number } = {},
): void {
  const box = new THREE.Box3().setFromObject(object);
  if (box.isEmpty()) return;
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const margin = options.margin ?? 1.15;
  const maxDim = Math.max(size.x, size.y, size.z) * margin;
  const fov = (camera.fov * Math.PI) / 180;
  // distance so the largest object dimension fits vertically in the frame
  const distance = (maxDim / 2) / Math.tan(fov / 2);
  const az = ((options.azimuthDeg ?? 0) * Math.PI) / 180;
  const el = ((options.elevationDeg ?? 0) * Math.PI) / 180;
  const dir = new THREE.Vector3(
    Math.sin(az) * Math.cos(el),
    Math.sin(el),
    Math.cos(az) * Math.cos(el),
  );
  camera.position.copy(center).addScaledVector(dir, distance);
  camera.near = Math.max(0.01, distance - maxDim);
  camera.far = distance + maxDim * 2;
  camera.lookAt(center);
  camera.updateProjectionMatrix();
}

// Plan 1.3 §3.2c — PRESENTATION composer (DOF + bloom). CRITICAL (R-POSTFX): this is
// for the showcase/hero render ONLY. The Divine Eye's EVALUATION render MUST use a
// plain renderer with NO composer — bloom blows highlights and DOF blurs edges, which
// would corrupt the deterministic IoU/DCD/edge/blowout signals. Enable dof/bloom ONLY
// when the reference photo actually exhibits them (detect_reference_effects.py authorizes).
export function createAtlanticSalmonPresentationComposer(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.Camera,
  options: { dof?: boolean; bloom?: boolean; bloomStrength?: number; dofFocus?: number; dofAperture?: number } = {},
): EffectComposer {
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  if (options.dof) {
    composer.addPass(new BokehPass(scene, camera, {
      focus: options.dofFocus ?? 10.0,
      aperture: options.dofAperture ?? 0.0002,
      maxblur: 0.01,
    }));
  }
  if (options.bloom) {
    const size = new THREE.Vector2();
    renderer.getSize(size);
    composer.addPass(new UnrealBloomPass(size, options.bloomStrength ?? 0.4, 0.4, 0.85));
  }
  return composer;
}

export function configureAtlanticSalmonRenderer(renderer: THREE.WebGLRenderer): void {
  // Load-bearing for view-dependent finishes (anodized / Doppler): without ACES + sRGB
  // the environment reflection reads flat/washed instead of a believable metal response.
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
}

export function createAtlanticSalmonInspectControls(
  camera: THREE.Camera,
  domElement: HTMLElement,
): OrbitControls {
  // View-dependent finishes only read correctly once the user orbits — their color
  // comes from the environment reflection, not albedo, so free rotation matters here.
  const controls = new OrbitControls(camera, domElement);
  controls.enableDamping = true;
  controls.minDistance = 1.0;
  controls.maxDistance = 8.0;
  controls.autoRotate = false;
  return controls;
}
