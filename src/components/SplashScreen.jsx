import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { Volume2, VolumeX } from 'lucide-react';

// Gentle Web Audio pop + celebratory chime (only plays when unmuted)
function playPopSound(ctxRef, muted, pitch = 320) {
  if (muted) return;
  try {
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 2.1, now + 0.06);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.7, now + 0.12);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.14, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  } catch {
    // Ignore audio errors on restricted browsers
  }
}

function playRevealChime(ctxRef, muted) {
  if (muted) return;
  [523.25, 659.25, 783.99].forEach((freq, i) => {
    setTimeout(() => playPopSound(ctxRef, muted, freq), i * 55);
  });
}

function makeFloorGlowTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(256, 256, 30, 256, 256, 250);
  g.addColorStop(0, 'rgba(255,255,255,0.22)');
  g.addColorStop(0.55, 'rgba(255,244,230,0.20)');
  g.addColorStop(0.68, 'rgba(255,255,255,0.52)');
  g.addColorStop(0.76, 'rgba(255,220,175,0.16)');
  g.addColorStop(1, 'rgba(255,128,25,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeShadowTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 118);
  g.addColorStop(0, 'rgba(110, 38, 0, 0.44)');
  g.addColorStop(0.6, 'rgba(110, 38, 0, 0.16)');
  g.addColorStop(1, 'rgba(110, 38, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  return tex;
}

function makeBagLogoTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  const img = new Image();
  img.onload = () => {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 256, 256);
    const r = 42;
    const x = 36;
    const y = 36;
    const w = 184;
    const h = 184;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    ctx.clip();
    // Crop center square of the uploaded logo so it fills nicely
    const s = Math.min(img.width, img.height);
    const sx = (img.width - s) / 2;
    const sy = (img.height - s) / 2;
    ctx.drawImage(img, sx, sy, s, s, x, y, w, h);
    ctx.restore();
    tex.needsUpdate = true;
  };
  img.src = '/images/app-logo.png';

  return tex;
}

function glossyMat(color, roughness = 0.24, metalness = 0.04) {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness,
    metalness,
    clearcoat: 0.55,
    clearcoatRoughness: 0.22,
  });
}

function buildDeliveryBag() {
  const group = new THREE.Group();

  // Main rounded bag body
  const shape = new THREE.Shape();
  const bw = 0.88;
  const bh = 1.02;
  const br = 0.16;
  shape.moveTo(-bw + br, -bh);
  shape.lineTo(bw - br, -bh);
  shape.quadraticCurveTo(bw, -bh, bw, -bh + br);
  shape.lineTo(bw, bh - br);
  shape.quadraticCurveTo(bw, bh, bw - br, bh);
  shape.lineTo(-bw + br, bh);
  shape.quadraticCurveTo(-bw, bh, -bw, bh - br);
  shape.lineTo(-bw, -bh + br);
  shape.quadraticCurveTo(-bw, -bh, -bw + br, -bh);

  const bodyGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.82,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.1,
    bevelSegments: 5,
  });
  bodyGeo.center();

  const body = new THREE.Mesh(bodyGeo, glossyMat('#FFFFFF', 0.26, 0.02));
  group.add(body);

  // Orange bottom stripe band
  const stripe = new THREE.Mesh(
    new THREE.BoxGeometry(1.98, 0.14, 1.09),
    glossyMat('#FC8019', 0.3, 0.05)
  );
  stripe.position.y = -0.86;
  group.add(stripe);

  // Front printed "D" badge
  const frontLogo = new THREE.Mesh(
    new THREE.PlaneGeometry(0.92, 0.92),
    new THREE.MeshBasicMaterial({ map: makeBagLogoTexture() })
  );
  frontLogo.position.set(0, 0.05, 0.545);
  group.add(frontLogo);

  // Hinged top lip / flap that pops open at 2.5s
  const flapGroup = new THREE.Group();
  flapGroup.position.set(0, 1.0, -0.46);
  const flap = new THREE.Mesh(
    new THREE.BoxGeometry(1.92, 0.22, 1.0),
    glossyMat('#FFF7F0', 0.24, 0.02)
  );
  flap.position.set(0, 0.06, 0.46);
  flapGroup.add(flap);

  // Handles mounted on top of the flap
  const handleMat = glossyMat('#FFE0C2', 0.35, 0.02);
  const handleCurve = (zOffset) => {
    const hGeo = new THREE.TorusGeometry(0.36, 0.06, 14, 28, Math.PI);
    const h = new THREE.Mesh(hGeo, handleMat);
    h.position.set(0, 0.14, 0.46 + zOffset);
    return h;
  };
  flapGroup.add(handleCurve(0.28));
  flapGroup.add(handleCurve(-0.28));
  group.add(flapGroup);

  group.userData = { flapGroup };
  return group;
}

function buildBurger() {
  const g = new THREE.Group();
  const bunMat = glossyMat('#E89A3C', 0.3, 0.03);

  // Bottom bun
  const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.5, 0.24, 28), bunMat);
  bot.position.y = -0.26;
  g.add(bot);

  // Patty
  const patty = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.2, 28), glossyMat('#6B3418', 0.45));
  patty.position.y = -0.06;
  g.add(patty);

  // Melted cheese slice (tilted rounded square)
  const cheese = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.07, 0.92), glossyMat('#FFD026', 0.22));
  cheese.position.y = 0.07;
  cheese.rotation.y = Math.PI / 4;
  g.add(cheese);

  // Lettuce ring
  const lettuce = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.12, 12, 20), glossyMat('#36B34A', 0.35));
  lettuce.rotation.x = Math.PI / 2;
  lettuce.position.y = 0.14;
  g.add(lettuce);

  // Tomato slice
  const tom = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.08, 24), glossyMat('#EF3B2D', 0.2));
  tom.position.y = 0.21;
  g.add(tom);

  // Glossy rounded top bun
  const topGeo = new THREE.SphereGeometry(0.56, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const top = new THREE.Mesh(topGeo, bunMat);
  top.scale.y = 0.85;
  top.position.y = 0.18;
  g.add(top);

  // Sesame seeds
  const seedMat = glossyMat('#FFF6E0', 0.3);
  const seedCoords = [
    [0.16, 0.57, 0.12],
    [-0.18, 0.55, 0.14],
    [0.02, 0.61, -0.1],
    [0.28, 0.49, -0.12],
    [-0.25, 0.48, -0.15],
    [0.04, 0.54, 0.28],
  ];
  seedCoords.forEach(([x, y, z]) => {
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), seedMat);
    s.scale.set(1.4, 0.6, 0.9);
    s.position.set(x, y, z);
    g.add(s);
  });

  return g;
}

function buildPizzaSlice() {
  const g = new THREE.Group();

  // Slice triangle shape
  const s = new THREE.Shape();
  s.moveTo(0, -0.58);
  s.lineTo(-0.56, 0.48);
  s.quadraticCurveTo(0, 0.62, 0.56, 0.48);
  s.closePath();

  const cheeseGeo = new THREE.ExtrudeGeometry(s, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 3,
  });
  cheeseGeo.center();
  const slice = new THREE.Mesh(cheeseGeo, glossyMat('#FFC93C', 0.24));
  g.add(slice);

  // Puffed golden crust cylinder on top edge
  const crust = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.96, 8, 16), glossyMat('#D97B29', 0.35));
  crust.rotation.z = Math.PI / 2;
  crust.position.set(0, 0.5, 0.02);
  g.add(crust);

  // Pepperoni discs
  const pepMat = glossyMat('#D92D20', 0.22);
  [
    [-0.18, 0.16, 0.12],
    [0.2, 0.12, 0.12],
    [0.0, -0.14, 0.12],
    [-0.08, 0.32, 0.12],
  ].forEach(([x, y, z]) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.05, 18), pepMat);
    p.rotation.x = Math.PI / 2;
    p.position.set(x, y, z);
    g.add(p);
  });

  g.rotation.x = -0.35;
  return g;
}

function buildFries() {
  const g = new THREE.Group();

  // Red rounded fry carton
  const cup = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.31, 0.72, 20),
    glossyMat('#E53935', 0.22)
  );
  cup.scale.set(1.12, 1, 0.72);
  cup.position.y = -0.22;
  g.add(cup);

  // Cream front band
  const band = new THREE.Mesh(
    new THREE.CylinderGeometry(0.39, 0.35, 0.16, 20),
    glossyMat('#FFF4E5', 0.28)
  );
  band.scale.set(1.14, 1, 0.74);
  band.position.y = -0.26;
  g.add(band);

  // Golden fries fanning out
  const fryMat = glossyMat('#FFD43B', 0.26);
  const frySpecs = [
    [-0.26, 0.26, 0.05, 0.24],
    [-0.14, 0.36, -0.06, 0.12],
    [-0.02, 0.42, 0.07, 0.02],
    [0.11, 0.38, -0.05, -0.1],
    [0.24, 0.28, 0.04, -0.22],
    [-0.18, 0.28, -0.12, 0.16],
    [0.14, 0.3, -0.12, -0.16],
  ];
  frySpecs.forEach(([x, y, z, rz]) => {
    const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.52, 6, 10), fryMat);
    f.position.set(x, y, z);
    f.rotation.z = rz;
    g.add(f);
  });

  return g;
}

function buildMomos() {
  const g = new THREE.Group();

  // Small cute ceramic saucer under momos
  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.52, 0.1, 28),
    glossyMat('#FFF5EB', 0.22)
  );
  plate.position.y = -0.24;
  g.add(plate);

  // Red chutney bowl accent
  const chutney = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.15, 0.13, 18),
    glossyMat('#E53935', 0.2)
  );
  chutney.position.set(0.28, -0.14, 0.22);
  g.add(chutney);

  // Two plump white cartoon momos
  const momoMat = glossyMat('#FFFDF9', 0.24);
  const makeMomo = (x, y, z, scale) => {
    const mg = new THREE.Group();
    const base = new THREE.Mesh(new THREE.SphereGeometry(0.32, 22, 16), momoMat);
    base.scale.set(1.06, 0.84, 1.06);
    mg.add(base);
    // Cute pinched top swirl
    const knot = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.22, 10), momoMat);
    knot.position.y = 0.28;
    mg.add(knot);
    // Tiny pleats
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2;
      const pleat = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.14, 4, 8), momoMat);
      pleat.position.set(Math.cos(a) * 0.18, 0.16, Math.sin(a) * 0.18);
      pleat.rotation.z = -Math.cos(a) * 0.65;
      pleat.rotation.x = Math.sin(a) * 0.65;
      mg.add(pleat);
    }
    mg.position.set(x, y, z);
    mg.scale.setScalar(scale);
    return mg;
  };

  g.add(makeMomo(-0.18, 0.0, 0.02, 0.96));
  g.add(makeMomo(0.18, -0.02, -0.2, 0.82));

  return g;
}

export default function SplashScreen({ onComplete, initialSoundOn = false }) {
  const containerRef = useRef(null);
  const confettiRef = useRef(null);
  const audioCtxRef = useRef(null);
  const mutedRef = useRef(!initialSoundOn);
  const finishedRef = useRef(false);

  const [muted, setMuted] = useState(!initialSoundOn);
  const [useFallback, setUseFallback] = useState(false);
  const [logoVisible, setLogoVisible] = useState(false);
  const [taglineVisible, setTaglineVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [fallbackStep, setFallbackStep] = useState(0); // 0=float, 1..4=drop, 5=pop

  const toggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      mutedRef.current = next;
      if (!next) playPopSound(audioCtxRef, false, 420);
      return next;
    });
  };

  const triggerExit = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setExiting(true);
    setTimeout(() => onComplete(), 480);
  }, [onComplete]);

  // Confetti burst helper on 2D canvas
  const fireConfetti = useCallback(() => {
    const canvas = confettiRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const colors = ['#FFFFFF', '#FFF3E8', '#FFD43B', '#2ECC71', '#FFE0C2', '#FF5722'];
    const parts = Array.from({ length: 48 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3.2 + Math.random() * 6.5;
      return {
        x: w / 2,
        y: h * 0.42,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.2,
        size: 5 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 1,
      };
    });

    let frameId = 0;
    const step = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      parts.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.rot += p.vrot;
        p.life -= 0.018;
        if (p.life > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
          ctx.restore();
        }
      });
      if (alive) frameId = requestAnimationFrame(step);
    };
    step();
    return () => cancelAnimationFrame(frameId);
  }, []);

  // Main Three.js effect
  useEffect(() => {
    const mount = containerRef.current;
    if (!mount) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setUseFallback(true);
      return undefined;
    }

    const width = mount.clientWidth || window.innerWidth;
    const height = mount.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);
    renderer.domElement.className = 'splash-canvas';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 40);
    camera.position.set(0, 1.15, width < 520 ? 8.6 : 7.2);
    camera.lookAt(0, 0.1, 0);

    // Soft studio lighting
    const hemi = new THREE.HemisphereLight('#FFFBF5', '#C75800', 1.25);
    scene.add(hemi);
    const key = new THREE.DirectionalLight('#FFFFFF', 1.55);
    key.position.set(3.5, 6, 5.5);
    scene.add(key);
    const rim = new THREE.DirectionalLight('#FFE4C4', 0.9);
    rim.position.set(-4, 3, -3.5);
    scene.add(rim);

    const world = new THREE.Group();
    world.position.y = -0.35;
    scene.add(world);

    // Floor glowing ring + contact shadow
    const floorRing = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 5.6),
      new THREE.MeshBasicMaterial({ map: makeFloorGlowTexture(), transparent: true, depthWrite: false })
    );
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.y = -1.25;
    world.add(floorRing);

    const shadowBlob = new THREE.Mesh(
      new THREE.PlaneGeometry(2.9, 2.9),
      new THREE.MeshBasicMaterial({ map: makeShadowTexture(), transparent: true, depthWrite: false })
    );
    shadowBlob.rotation.x = -Math.PI / 2;
    shadowBlob.position.y = -1.23;
    world.add(shadowBlob);

    // Bag
    const bag = buildDeliveryBag();
    bag.position.set(0, -0.08, 0);
    world.add(bag);

    // 4 cartoon foods orbiting around the bag
    const foods = [
      { mesh: buildBurger(), baseAngle: 0.4, radius: 2.3, yBase: 0.65, dropStart: 1.5, popped: false, pitch: 280 },
      { mesh: buildPizzaSlice(), baseAngle: 2.0, radius: 2.35, yBase: 0.95, dropStart: 1.72, popped: false, pitch: 350 },
      { mesh: buildFries(), baseAngle: 3.6, radius: 2.25, yBase: 0.55, dropStart: 1.94, popped: false, pitch: 410 },
      { mesh: buildMomos(), baseAngle: 5.15, radius: 2.3, yBase: 0.72, dropStart: 2.16, popped: false, pitch: 480 },
    ];
    foods.forEach((f) => {
      f.mesh.scale.setScalar(0.84);
      world.add(f.mesh);
    });

    // Parallax tracking (mouse + mobile touch drag)
    const targetTilt = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetTilt.y = nx * 0.24;
      targetTilt.x = ny * 0.14;
    };
    window.addEventListener('pointermove', onPointerMove);

    const onResize = () => {
      if (!mount) return;
      const nw = mount.clientWidth || window.innerWidth;
      const nh = mount.clientHeight || window.innerHeight;
      camera.aspect = nw / nh;
      camera.position.z = nw < 520 ? 8.6 : 7.2;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    // Animation timeline
    const startTime = performance.now();
    let lastBounceTime = -10;
    let logoTriggered = false;
    let taglineTriggered = false;
    let exitTriggered = false;
    let rafId = 0;

    const animate = () => {
      const t = (performance.now() - startTime) / 1000;

      // Smooth parallax
      world.rotation.y += (targetTilt.y - world.rotation.y) * 0.08;
      world.rotation.x += (targetTilt.x - world.rotation.x) * 0.08;

      // Food items: 0–1.5 float & spin, 1.5–2.5 fly into bag
      foods.forEach((f, idx) => {
        const dropDur = 0.34;
        if (t < f.dropStart) {
          const ang = f.baseAngle + t * 0.72;
          const bob = Math.sin(t * 2.8 + idx * 1.4) * 0.18;
          f.mesh.position.set(
            Math.cos(ang) * f.radius,
            f.yBase + bob,
            Math.sin(ang) * (f.radius * 0.55)
          );
          f.mesh.rotation.y = t * 1.2 + idx;
          f.mesh.rotation.z = Math.sin(t * 2 + idx) * 0.12;
        } else {
          const p = Math.min(1, (t - f.dropStart) / dropDur);
          const ease = p * p * (3 - 2 * p);
          const ang = f.baseAngle + f.dropStart * 0.72;
          const sx = Math.cos(ang) * f.radius;
          const sy = f.yBase;
          const sz = Math.sin(ang) * (f.radius * 0.55);

          f.mesh.position.x = sx * (1 - ease);
          f.mesh.position.z = sz * (1 - ease);
          const arcY = sy * (1 - ease) + 0.55 * ease + Math.sin(p * Math.PI) * 1.15;
          f.mesh.position.y = arcY;
          f.mesh.scale.setScalar(0.84 * (1 - ease * 0.78));
          f.mesh.rotation.y += 0.14;

          if (p >= 1) {
            f.mesh.visible = false;
            if (!f.popped) {
              f.popped = true;
              lastBounceTime = t;
              playPopSound(audioCtxRef, mutedRef.current, f.pitch);
            }
          }
        }
      });

      // Bag bounce & pop open
      const sinceBounce = t - lastBounceTime;
      let sy = 1;
      let sx = 1;
      let by = -0.08 + Math.sin(t * 2.2) * 0.03;

      if (sinceBounce >= 0 && sinceBounce < 0.35) {
        const k = Math.sin((sinceBounce / 0.35) * Math.PI);
        sy = 1 - k * 0.16;
        sx = 1 + k * 0.12;
        by -= k * 0.12;
      }

      if (t >= 2.55) {
        const op = Math.min(1, (t - 2.55) / 0.35);
        // Lid opens back with lively bounce
        bag.userData.flapGroup.rotation.x = -op * 1.15;
        if (!logoTriggered) {
          logoTriggered = true;
          lastBounceTime = t;
          setLogoVisible(true);
          fireConfetti();
          playRevealChime(audioCtxRef, mutedRef.current);
        }
        // Subtle settle downward once logo appears
        const settle = Math.min(1, (t - 2.55) / 0.5);
        by -= settle * 0.32;
      }

      bag.scale.set(sx, sy, sx);
      bag.position.y = by;
      shadowBlob.scale.setScalar(1 + (sx - 1) * 0.9);
      floorRing.scale.setScalar(1 + Math.sin(t * 2.1) * 0.03);

      if (t >= 3.42 && !taglineTriggered) {
        taglineTriggered = true;
        setTaglineVisible(true);
      }

      if (t >= 4.2 && !exitTriggered) {
        exitTriggered = true;
        triggerExit();
      }

      renderer.render(scene, camera);
      if (!exitTriggered) rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [fireConfetti, triggerExit]);

  // 2D/CSS fallback timeline (only runs if WebGL failed)
  useEffect(() => {
    if (!useFallback) return undefined;
    const timers = [
      setTimeout(() => setFallbackStep(1), 1500),
      setTimeout(() => setFallbackStep(2), 1750),
      setTimeout(() => setFallbackStep(3), 2000),
      setTimeout(() => setFallbackStep(4), 2250),
      setTimeout(() => {
        setFallbackStep(5);
        setLogoVisible(true);
        fireConfetti();
      }, 2550),
      setTimeout(() => setTaglineVisible(true), 3450),
      setTimeout(() => triggerExit(), 4200),
    ];
    return () => timers.forEach(clearTimeout);
  }, [useFallback, fireConfetti, triggerExit]);

  const fallbackFoods = [
    { emoji: '🍔', style: fallbackStep >= 1 ? { transform: 'translate(0, 10px) scale(0.1)', opacity: 0 } : { transform: 'translate(-95px, -55px)' } },
    { emoji: '🍕', style: fallbackStep >= 2 ? { transform: 'translate(0, 10px) scale(0.1)', opacity: 0 } : { transform: 'translate(95px, -60px)' } },
    { emoji: '🍟', style: fallbackStep >= 3 ? { transform: 'translate(0, 10px) scale(0.1)', opacity: 0 } : { transform: 'translate(-105px, 42px)' } },
    { emoji: '🥟', style: fallbackStep >= 4 ? { transform: 'translate(0, 10px) scale(0.1)', opacity: 0 } : { transform: 'translate(105px, 42px)' } },
  ];

  return (
    <div className={`splash-overlay ${exiting ? 'exiting' : ''}`} role="dialog" aria-label="DROVA Intro">
      {/* Top Controls */}
      <div className="splash-controls">
        <button
          type="button"
          className="splash-pill-btn splash-icon-btn"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute pop sound' : 'Mute pop sound'}
          title={muted ? 'Sound off' : 'Sound on'}
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>

        <button type="button" className="splash-pill-btn" onClick={triggerExit}>
          Skip
        </button>
      </div>

      {/* Logo & Tagline Overlay */}
      <div className="splash-brand-overlay">
        <div
          className={`splash-logo-text ${logoVisible ? 'drop-in' : ''}`}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}
        >
          <img
            src="/images/app-logo.png"
            alt="DROVA logo"
            style={{
              width: 'clamp(48px, 10vw, 68px)',
              height: 'clamp(48px, 10vw, 68px)',
              borderRadius: 16,
              objectFit: 'cover',
              border: '3px solid rgba(255,255,255,0.85)',
              boxShadow: '0 8px 20px rgba(120,40,0,0.28)',
            }}
          />
          <span>DROVA</span>
        </div>
        <div className={`splash-tagline ${taglineVisible ? 'show' : ''}`}>
          One Drop. Better Deals. Together.
        </div>
      </div>

      {/* Three.js Canvas Mount or 2D Fallback */}
      {useFallback ? (
        <div className="splash-fallback-stage">
          <div className="splash-fallback-ring" />
          <div className={`splash-fallback-bag ${fallbackStep >= 1 && fallbackStep <= 5 ? 'bounce' : ''}`}>
            <div className="splash-fallback-handle" />
            <img
              src="/images/app-logo.png"
              alt="DROVA"
              style={{ width: 64, height: 64, borderRadius: 14, objectFit: 'cover' }}
            />
          </div>
          {fallbackFoods.map((f, idx) => (
            <span key={idx} className="splash-fallback-food" style={f.style}>
              {f.emoji}
            </span>
          ))}
        </div>
      ) : (
        <div ref={containerRef} className="splash-canvas" />
      )}

      {/* Confetti Burst Layer */}
      <canvas ref={confettiRef} className="splash-confetti-canvas" />

      {/* Bottom Concept Prototype Label */}
      <div className="splash-footer-label">Concept prototype</div>
    </div>
  );
}
