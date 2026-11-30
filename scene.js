import * as THREE from './assets/vendor/three.module.min.js';

const canvas = document.querySelector('#fiber-canvas');
const fallbackText = document.querySelector('#visual-caption');
const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
} catch {
  canvas.hidden = true;
  fallbackText.textContent = 'Distributed fiber optic sensing connects flow, structural vibration, and seismic waves with measurements along a cable.';
  document.querySelector('.scene-controls').hidden = true;
  document.querySelector('#scene-pause').hidden = true;
}

if (renderer) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, .1, 100);
  camera.position.set(0, .1, 6.4);
  camera.lookAt(0, 0, 0);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x10251f, 0);
  scene.add(new THREE.AmbientLight(0xc7e4bb, 1.65));
  const key = new THREE.DirectionalLight(0xf2ffdf, 3.3); key.position.set(-3, 6, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0x8aba85, 2.1); rim.position.set(4, -1, -3); scene.add(rim);
  const world = new THREE.Group(); scene.add(world);
  const material = (color, more = {}) => new THREE.MeshStandardMaterial({ color, roughness: .48, metalness: .25, ...more });
  const lime = material(0xd5ef9e, { emissive: 0x779c35, emissiveIntensity: .42 });
  const steel = material(0x7e9a86, { metalness: .65, roughness: .3 });
  const dark = material(0x375747, { metalness: .35, roughness: .6 });
  const orange = material(0xf0bd73, { emissive: 0x9a4f13, emissiveIntensity: .35 });
  const sharedSphere = new THREE.SphereGeometry(1, 10, 8);
  function mesh(geometry, mat, parent, position = [0, 0, 0]) { const o = new THREE.Mesh(geometry, mat); o.position.set(...position); parent.add(o); return o; }
  function box(parent, pos, size, mat = steel) { return mesh(new THREE.BoxGeometry(...size), mat, parent, pos); }
  function segment(parent, start, end, radius = .025, mat = steel) {
    const a = new THREE.Vector3(...start), b = new THREE.Vector3(...end), delta = b.clone().sub(a);
    const o = mesh(new THREE.CylinderGeometry(radius, radius, delta.length(), 8), mat, parent);
    o.position.copy(a.add(b).multiplyScalar(.5)); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.normalize()); return o;
  }
  function tube(parent, points, radius = .025, mat = lime, steps = 400) { return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), steps, radius, 6, false), mat, parent); }

  const flow = new THREE.Group(); world.add(flow);
  const shellMat = material(0x799b87, { transparent: true, opacity: .27, side: THREE.DoubleSide, depthWrite: false });
  const pipe = mesh(new THREE.CylinderGeometry(.62, .62, 6.1, 56, 1, true), shellMat, flow); pipe.rotation.z = Math.PI / 2;
  for (const x of [-3.05, 3.05]) {
    const flange = mesh(new THREE.TorusGeometry(.64, .07, 12, 56), steel, flow, [x, 0, 0]); flange.rotation.y = Math.PI / 2;
    const end = mesh(new THREE.TorusGeometry(.49, .013, 6, 48), lime, flow, [x + (x > 0 ? .03 : -.03), 0, 0]); end.rotation.y = Math.PI / 2;
  }
  for (const x of [-2.1, 2.1]) box(flow, [x, -.86, 0], [.21, .52, .75], dark);
  const helix = [];
  for (let i = 0; i <= 700; i++) { const f = i / 700, angle = f * Math.PI * 24; helix.push(new THREE.Vector3(-2.9 + f * 5.8, Math.sin(angle) * .66, Math.cos(angle) * .66)); }
  tube(flow, helix, .022, lime, 700);
  const droplets = [];
  for (let i = 0; i < 48; i++) { const isOil = i % 2 === 0; const r = .035 + (i % 4) * .008; const o = mesh(sharedSphere, isOil ? orange : lime, flow); o.scale.set(r * 2.9, r, r); droplets.push({ o, offset: i * .137, y: (isOil ? 1 : -1) * (.12 + (i % 3) * .08), z: Math.sin(i * 2.3) * .28 }); }
  const pulse = mesh(sharedSphere, material(0xe7ffd0, { emissive: 0xc5fa7b, emissiveIntensity: 1.4 }), flow); pulse.scale.setScalar(.055);
  flow.rotation.set(-.2, -.17, .15);

  const bridge = new THREE.Group(); world.add(bridge); bridge.visible = false;
  const bridgeDeck = new THREE.Group(); bridge.add(bridgeDeck);
  box(bridgeDeck, [0, -.35, 0], [6.6, .16, 1.05], dark);
  for (const z of [-.51, .51]) {
    segment(bridgeDeck, [-3.3, -.2, z], [3.3, -.2, z], .032, steel);
    for (let x = -3.15; x <= 3.2; x += .34) segment(bridgeDeck, [x, -.28, z], [x, .04, z], .012, steel);
    segment(bridgeDeck, [-3.3, .04, z], [3.3, .04, z], .016, steel);
  }
  for (const x of [-1.9, 1.9]) {
    for (const z of [-.65, .65]) box(bridge, [x, .18, z], [.12, 2.5, .12], steel);
    box(bridge, [x, 1.23, 0], [.15, .12, 1.43], steel);
    box(bridge, [x, -1.02, 0], [.68, .16, 1.75], dark);
  }
  for (const z of [-.65, .65]) {
    const pts = [];
    for (let i = 0; i <= 100; i++) { const x = -3.3 + 6.6 * i / 100; const y = Math.abs(x) <= 1.9 ? .18 + 1.12 * (x / 1.9) ** 2 : 1.3 - (Math.abs(x) - 1.9) * .98; pts.push(new THREE.Vector3(x, y, z)); }
    tube(bridge, pts, .025, steel, 180);
    for (let x = -1.65; x <= 1.7; x += .3) { const y = .18 + 1.12 * (x / 1.9) ** 2; segment(bridge, [x, -.27, z], [x, y, z], .009, steel); }
  }
  tube(bridgeDeck, [new THREE.Vector3(-3.25, -.12, -.45), new THREE.Vector3(0, -.12, -.45), new THREE.Vector3(3.25, -.12, -.45)], .019, lime, 100);
  const bridgeSensors = [];
  for (let i = 0; i < 34; i++) { const x = -3.2 + i / 33 * 6.4; const o = mesh(sharedSphere, lime, bridgeDeck, [x, -.15, -.44]); o.scale.setScalar(.035); bridgeSensors.push(o); }
  const car = new THREE.Group(); bridgeDeck.add(car); box(car, [0, -.1, .15], [.35, .18, .21], orange); box(car, [-.02, .025, .15], [.16, .1, .18], orange);
  bridge.rotation.set(.08, -.2, -.05); bridge.position.y = -.1;

  const seafloor = new THREE.Group(); world.add(seafloor); seafloor.visible = false;
  const terrainY = (x, z) => -.6 + .22 * Math.sin(x * 1.3 + z * .7) + .13 * Math.cos(z * 2 - x * .4);
  const terrain = new THREE.PlaneGeometry(7.2, 3.6, 55, 24); terrain.rotateX(-Math.PI / 2);
  const positions = terrain.attributes.position;
  for (let i = 0; i < positions.count; i++) positions.setY(i, terrainY(positions.getX(i), positions.getZ(i)));
  terrain.computeVertexNormals();
  mesh(terrain, material(0x2a5841, { side: THREE.DoubleSide, roughness: .9, metalness: 0 }), seafloor);
  mesh(terrain, new THREE.MeshBasicMaterial({ color: 0x6d9971, wireframe: true, transparent: true, opacity: .14 }), seafloor);
  const cable = [];
  for (let i = 0; i <= 140; i++) { const x = -3.4 + i / 140 * 6.8, z = Math.sin(x * .8) * .5; cable.push(new THREE.Vector3(x, terrainY(x, z) + .045, z)); }
  tube(seafloor, cable, .025, lime, 280);
  const waveRings = [];
  for (let i = 0; i < 4; i++) { const o = mesh(new THREE.TorusGeometry(1, .012, 6, 70), new THREE.MeshBasicMaterial({ color: 0xb9dd99, transparent: true, opacity: .4 }), seafloor, [-.4, -.05, .1]); o.rotation.x = Math.PI / 2; waveRings.push(o); }
  const water = new THREE.PlaneGeometry(7.4, 3.7, 26, 12); water.rotateX(-Math.PI / 2);
  mesh(water, new THREE.MeshBasicMaterial({ color: 0x85baab, transparent: true, opacity: .07, wireframe: true }), seafloor, [0, .7, 0]);
  seafloor.rotation.set(.26, -.12, 0);

  const scenes = {
    flow: ['FLOW DIAGNOSTICS', 'Relate flow-induced vibration to acoustic features and flow estimates.'],
    structure: ['BRIDGE MONITORING · APPLICATION CONCEPT', 'Illustrate how a fiber can sample structural response along a bridge.'],
    seafloor: ['SEAFLOOR MONITORING', 'Explore how a cable senses waves through its contact with the seabed.']
  };
  let current = 'flow', paused = prefersReducedMotion.matches, inView = true, dragging = false, lastX = 0, lastY = 0, yaw = -.35, pitch = .17, activeTime = 0, previousTime = 0, userRotated = false;
  const pauseButton = document.querySelector('#scene-pause');
  function updatePauseLabel() { pauseButton.textContent = paused ? 'Play' : 'Pause'; pauseButton.setAttribute('aria-label', paused ? 'Play 3D animation' : 'Pause 3D animation'); pauseButton.setAttribute('aria-pressed', String(paused)); }
  function resetView() { yaw = -.35; pitch = .17; camera.position.z = 6.4; userRotated = false; }
  document.querySelector('#scene-reset').addEventListener('click', resetView);
  pauseButton.addEventListener('click', () => { paused = !paused; updatePauseLabel(); });
  updatePauseLabel();
  prefersReducedMotion.addEventListener('change', e => { paused = e.matches; updatePauseLabel(); });
  document.querySelectorAll('[data-scene]').forEach(button => button.addEventListener('click', () => {
    current = button.dataset.scene; flow.visible = current === 'flow'; bridge.visible = current === 'structure'; seafloor.visible = current === 'seafloor'; resetView();
    document.querySelectorAll('[data-scene]').forEach(b => { const active = b === button; b.classList.toggle('active', active); b.setAttribute('aria-pressed', String(active)); });
    document.querySelector('#visual-tag').textContent = scenes[current][0]; fallbackText.textContent = scenes[current][1]; canvas.setAttribute('aria-label', `Interactive 3D illustration: ${scenes[current][0]}. Drag to rotate. Use left and right arrow keys to rotate, or Home to reset.`);
  }));
  canvas.addEventListener('pointerdown', e => { dragging = true; userRotated = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; });
  canvas.addEventListener('pointermove', e => { if (!dragging) return; yaw += (e.clientX - lastX) * .008; pitch = Math.max(-.7, Math.min(.7, pitch + (e.clientY - lastY) * .006)); lastX = e.clientX; lastY = e.clientY; });
  const endDrag = () => { dragging = false; canvas.style.cursor = 'grab'; };
  canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('wheel', e => { if (!canvas.matches(':focus')) return; e.preventDefault(); camera.position.z = Math.max(4.8, Math.min(11, camera.position.z + e.deltaY * .009)); }, { passive: false });
  canvas.addEventListener('keydown', e => { if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home'].includes(e.key)) { e.preventDefault(); userRotated = true; if (e.key === 'ArrowLeft') yaw -= .12; if (e.key === 'ArrowRight') yaw += .12; if (e.key === 'ArrowUp') pitch = Math.max(-.7, pitch - .1); if (e.key === 'ArrowDown') pitch = Math.min(.7, pitch + .1); if (e.key === 'Home') resetView(); } });
  const resize = () => { const { width, height } = canvas.getBoundingClientRect(); if (!width || !height) return; renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix(); };
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(entries => { inView = entries[0].isIntersecting; }).observe(canvas);
  let lost = false;
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; });
  canvas.addEventListener('webglcontextrestored', () => { lost = false; });
  function render(now) {
    requestAnimationFrame(render);
    const dt = Math.min((now - previousTime) / 1000, .05); previousTime = now;
    if (!inView || document.hidden || lost) return;
    if (!paused) activeTime += dt;
    const t = activeTime;
    world.rotation.set(pitch, yaw + ((!userRotated && !prefersReducedMotion.matches) ? Math.sin(t * .17) * .1 : 0), 0);
    if (current === 'flow') {
      for (const d of droplets) d.o.position.set(((t * .6 + d.offset) % 6) - 3, d.y + Math.sin(t * 2 + d.offset) * .025, d.z);
      const f = (t * .08) % 1, a = f * Math.PI * 24; pulse.position.set(-2.9 + f * 5.8, Math.sin(a) * .67, Math.cos(a) * .67);
    }
    if (current === 'structure') {
      car.position.x = (t * .5) % 6 - 3;
      bridgeDeck.rotation.z = Math.sin(t * 2.3) * .007;
      for (let i = 0; i < bridgeSensors.length; i++) { const o = bridgeSensors[i], intensity = .75 + .3 * Math.sin(i * .5 - t * 3); o.scale.setScalar(.035 * intensity); }
    }
    if (current === 'seafloor') waveRings.forEach((o, i) => { const f = ((t * .17 + i * .25) % 1); o.scale.setScalar(.12 + f * 3.4); o.material.opacity = (1 - f) * .35; });
    renderer.render(scene, camera);
  }
  resize(); requestAnimationFrame(render);
}
