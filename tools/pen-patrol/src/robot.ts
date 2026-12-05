// The laser robot, built from primitives to match the source frames (tools/pen-patrol/frames/):
//   00:42 "suspended node"   - a tall, rounded, matte-black column hanging on a thin cable from a small top cap,
//                              light side rails, a 2 x 3 grid of white-blue LEDs near the top, a lens port below
//                              them and a second round port low on the body;
//   00:45 "fish crosses node" - a blue rim glow around the column;
//   00:57 "working distance"  - it aims from the lens at a fish about 2 m away;
//   01:08 "green pulse"       - the shot is a green pulse.
// Proportions are read off those frames (about 3.3 : 1 tall). It is a look-alike of the generic device in a
// low-resolution storyboard, with no maker's name, logo or markings.
import * as THREE from 'three';

function glowTexture(inner: string, outer: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, inner); r.addColorStop(0.45, outer); r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

export function buildRobot(): THREE.Group {
  const g = new THREE.Group();
  g.name = 'laser-robot';
  const shell = new THREE.MeshStandardMaterial({ color: 0x15181b, metalness: 0.35, roughness: 0.55 });
  const rail = new THREE.MeshStandardMaterial({ color: 0x3a4148, metalness: 0.5, roughness: 0.4 });
  const ringMat = new THREE.MeshStandardMaterial({ color: 0x5b646c, metalness: 0.7, roughness: 0.3 });
  const R = 0.2, LEN = 0.9; // column radius and straight length: total height 1.3

  // rim glow first so it sits behind everything (00:45)
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('rgba(90,170,255,.85)', 'rgba(40,110,255,.35)'), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.55 }));
  halo.scale.set(0.95, 1.85, 1);
  halo.position.z = -0.25;
  halo.name = 'halo';
  g.add(halo);

  g.add(new THREE.Mesh(new THREE.CapsuleGeometry(R, LEN, 8, 24), shell));
  for (const s of [-1, 1]) {
    const r = new THREE.Mesh(new THREE.BoxGeometry(0.035, LEN + 0.1, 0.07), rail);
    r.position.set(s * (R - 0.004), 0, 0.03);
    g.add(r);
  }
  // a seam down the front face
  const seam = new THREE.Mesh(new THREE.BoxGeometry(0.012, LEN * 0.95, 0.01), rail);
  seam.position.set(0, -0.08, R - 0.002);
  g.add(seam);

  // top cap + cable (00:42)
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.065, 0.1, 16), ringMat);
  cap.position.y = LEN / 2 + R + 0.03;
  g.add(cap);
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 12, 6), new THREE.MeshStandardMaterial({ color: 0x0a0a0a }));
  cable.position.y = LEN / 2 + R + 6;
  g.add(cable);

  // LED grid, 2 x 3 (00:42 "mounted LEDs")
  const leds = new THREE.Group();
  leds.name = 'leds';
  const ledMat = new THREE.MeshBasicMaterial({ color: 0xdff1ff });
  for (let row = 0; row < 3; row++) {
    for (const col of [-1, 1]) {
      const d = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 8), ledMat);
      d.position.set(col * 0.048, 0.42 - row * 0.085, R - 0.01);
      leds.add(d);
    }
  }
  g.add(leds);

  // lens port: ring + green lens, the laser's origin (00:57, 01:08)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.014, 10, 24), ringMat);
  ring.position.set(0, 0.07, R - 0.005);
  g.add(ring);
  const lens = new THREE.Mesh(new THREE.SphereGeometry(0.042, 16, 12), new THREE.MeshBasicMaterial({ color: 0x2a6b3c }));
  lens.position.set(0, 0.07, R - 0.012);
  lens.name = 'lens';
  g.add(lens);
  const lensGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('rgba(220,255,230,1)', 'rgba(70,255,120,.6)'), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 }));
  lensGlow.scale.setScalar(0.26);
  lensGlow.position.set(0, 0.07, R + 0.03);
  lensGlow.name = 'lensGlow';
  g.add(lensGlow);

  // lower round port (00:42)
  const port = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.016, 10, 24), ringMat);
  port.position.set(0, -0.3, R - 0.005);
  g.add(port);
  const portGlass = new THREE.Mesh(new THREE.CircleGeometry(0.06, 20), new THREE.MeshStandardMaterial({ color: 0x0a1418, roughness: 0.1, metalness: 0.2 }));
  portGlass.position.set(0, -0.3, R - 0.012);
  g.add(portGlass);
  return g;
}
