/* eslint-disable */
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';

function createLeatheretteTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#555555';
  ctx.fillRect(0, 0, size, size);

  // Deterministic pseudo-random pebble grain
  let seed = 42;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 2200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 1.6 + rand() * 2.4;
    const shade = Math.floor(135 + rand() * 95);

    const drawDot = (dx: number, dy: number) => {
      const grad = ctx.createRadialGradient(dx - r * 0.25, dy - r * 0.25, 0.2, dx, dy, r);
      grad.addColorStop(0, `rgb(${shade}, ${shade}, ${shade})`);
      grad.addColorStop(0.75, `rgb(${Math.floor(shade * 0.65)}, ${Math.floor(shade * 0.65)}, ${Math.floor(shade * 0.65)})`);
      grad.addColorStop(1, 'rgba(40,40,40,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(dx, dy, r, 0, Math.PI * 2);
      ctx.fill();
    };

    drawDot(x, y);
    if (x < r * 2) drawDot(x + size, y);
    if (x > size - r * 2) drawDot(x - size, y);
    if (y < r * 2) drawDot(x, y + size);
    if (y > size - r * 2) drawDot(x, y - size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 3);
  return tex;
}

function createKnurlTexture(ridges = 96): THREE.CanvasTexture {
  const w = 512;
  const h = 64;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const step = w / ridges;
  for (let i = 0; i < ridges; i++) {
    const x = i * step;
    const grad = ctx.createLinearGradient(x, 0, x + step, 0);
    grad.addColorStop(0, '#222222');
    grad.addColorStop(0.45, '#e8e8e8');
    grad.addColorStop(0.55, '#f5f5f5');
    grad.addColorStop(1, '#222222');
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, step + 0.5, h);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createFrontBezelTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = '#141518';
  ctx.fillRect(0, 0, size, size);

  // Subtle concentric machined grooves
  for (let r = 340; r < 505; r += 3) {
    ctx.strokeStyle = r % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Thin accent hairline circle
  ctx.strokeStyle = '#c8a97e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 468, 0, Math.PI * 2);
  ctx.stroke();

  const drawArcText = (text: string, radius: number, startAngle: number, stepAngle: number, invert = false) => {
    ctx.save();
    ctx.fillStyle = '#dcd9d0';
    ctx.font = '600 28px "Helvetica Neue", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const totalAngle = (text.length - 1) * stepAngle;
    const base = startAngle - totalAngle / 2;

    for (let i = 0; i < text.length; i++) {
      const angle = base + i * stepAngle;
      ctx.save();
      ctx.translate(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
      ctx.rotate(angle + (invert ? -Math.PI / 2 : Math.PI / 2));
      ctx.fillText(text[i], 0, 0);
      ctx.restore();
    }
    ctx.restore();
  };

  drawArcText('SHOTSBYELI  •  LENS & LIGHT', 420, -Math.PI / 2, 0.068, false);
  drawArcText('85mm  1:1.4  PRIME  Ø77mm', 420, Math.PI / 2, -0.068, true);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLensScaleTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#18191c';
  ctx.fillRect(0, 0, w, h);

  // Center around U = 0.5 (x = 512)
  const stops = ['1.4', '2', '2.8', '4', '5.6', '8', '11', '16', 'A'];
  ctx.font = '700 28px "Helvetica Neue", Arial, sans-serif';
  ctx.textAlign = 'center';

  stops.forEach((label, idx) => {
    const px = 330 + idx * 46;
    ctx.fillStyle = label === 'A' ? '#d97742' : label === '1.4' ? '#e8c896' : '#e4e4e6';
    ctx.fillText(label, px, 95);

    ctx.fillStyle = '#cfcfd4';
    ctx.fillRect(px - 1.5, 118, 3, 24);
  });

  // Index line & focal mark
  ctx.fillStyle = '#c8a97e';
  ctx.fillRect(0, 22, w, 5);

  ctx.fillStyle = '#e5e5e5';
  ctx.font = '700 34px "Helvetica Neue", Arial, sans-serif';
  ctx.fillText('85mm', 210, 102);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createModeDialTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 250);
  grad.addColorStop(0, '#2a2c30');
  grad.addColorStop(0.85, '#191a1d');
  grad.addColorStop(1, '#101113');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 225, 0, Math.PI * 2);
  ctx.stroke();

  const modes = ['M', 'A', 'S', 'P', 'AUTO', 'C1', 'C2', 'C3'];
  ctx.font = '700 36px "Helvetica Neue", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  modes.forEach((mode, idx) => {
    const angle = (idx / modes.length) * Math.PI * 2;
    const r = 168;
    ctx.save();
    ctx.translate(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
    ctx.rotate(angle + Math.PI / 2);
    ctx.fillStyle = mode === 'M' ? '#e8c896' : mode === 'AUTO' ? '#6ec488' : '#ebebef';
    ctx.fillText(mode, 0, 0);
    ctx.restore();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTopOledTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 160;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#07080a';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#252830';
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, w - 8, h - 8);

  ctx.fillStyle = '#eef4ff';
  ctx.font = '700 40px "Helvetica Neue", Arial, sans-serif';
  ctx.fillText('1/500', 16, 52);
  ctx.fillText('F1.4', 152, 52);

  ctx.font = '600 22px "Helvetica Neue", Arial, sans-serif';
  ctx.fillStyle = '#b4c2d8';
  ctx.fillText('ISO 100', 16, 92);
  ctx.fillText('RAW', 168, 92);

  // Exposure meter bar
  ctx.fillStyle = '#8fa0b8';
  for (let i = -6; i <= 6; i++) {
    const bx = 128 + i * 15;
    const bh = i % 3 === 0 ? 12 : 7;
    ctx.fillRect(bx - 1.5, 132 - bh, 3, bh);
  }
  ctx.fillStyle = '#e8c896';
  ctx.fillRect(125, 136, 6, 8);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRearLcdTexture(): THREE.CanvasTexture {
  const w = 640;
  const h = 440;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Warm editorial studio portrait live-view tone
  const bg = ctx.createRadialGradient(w * 0.48, h * 0.42, 30, w * 0.5, h * 0.5, 360);
  bg.addColorStop(0, '#3e332c');
  bg.addColorStop(0.55, '#221d1b');
  bg.addColorStop(1, '#0d0c0e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle portrait subject silhouette in live view
  ctx.fillStyle = 'rgba(235, 205, 175, 0.14)';
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.37, 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.78, 128, 108, 0, Math.PI, 0, false);
  ctx.fill();

  // Top & bottom telemetry bars
  ctx.fillStyle = 'rgba(8, 9, 12, 0.78)';
  ctx.fillRect(0, 0, w, 52);
  ctx.fillRect(0, h - 62, w, 62);

  // Rule of thirds grid
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(w / 3, 52);
  ctx.lineTo(w / 3, h - 62);
  ctx.moveTo((w * 2) / 3, 52);
  ctx.lineTo((w * 2) / 3, h - 62);
  ctx.moveTo(0, 52 + (h - 114) / 3);
  ctx.lineTo(w, 52 + (h - 114) / 3);
  ctx.moveTo(0, 52 + ((h - 114) * 2) / 3);
  ctx.lineTo(w, 52 + ((h - 114) * 2) / 3);
  ctx.stroke();

  // Active Eye-AF green focus box
  const fx = w * 0.52;
  const fy = h * 0.35;
  const fs = 24;
  ctx.strokeStyle = '#5ce085';
  ctx.lineWidth = 3;
  ctx.strokeRect(fx - fs, fy - fs, fs * 2, fs * 2);

  // Top HUD text
  ctx.fillStyle = '#e8c896';
  ctx.font = '700 22px "Helvetica Neue", Arial, sans-serif';
  ctx.fillText('M', 22, 34);

  ctx.fillStyle = '#f0f2f5';
  ctx.font = '600 20px "Helvetica Neue", Arial, sans-serif';
  ctx.fillText('AF-C   [ EYE ]   RAW+L   AWB', 64, 34);
  ctx.fillText('SHOTSBYELI', 485, 34);

  // Bottom HUD exposure telemetry
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 26px "Helvetica Neue", Arial, sans-serif';
  ctx.fillText('1/500', 24, h - 22);
  ctx.fillText('F1.4', 132, h - 22);
  ctx.fillText('ISO 100', 228, h - 22);

  // Exposure level ticks
  ctx.fillStyle = '#aeb6c4';
  ctx.font = '600 18px "Helvetica Neue", Arial, sans-serif';
  ctx.fillText('-2  ·  1  ·  0  ·  1  ·  +2', 375, h - 24);

  // Battery indicator
  ctx.strokeStyle = '#e2e6ec';
  ctx.lineWidth = 2;
  ctx.strokeRect(580, h - 40, 38, 20);
  ctx.fillStyle = '#5ce085';
  ctx.fillRect(583, h - 37, 29, 14);
  ctx.fillStyle = '#e2e6ec';
  ctx.fillRect(618, h - 34, 3, 8);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function Custom3d() {
  const textures = useMemo(() => {
    return {
      leatherette: createLeatheretteTexture(),
      knurlFine: createKnurlTexture(120),
      knurlMedium: createKnurlTexture(72),
      frontBezel: createFrontBezelTexture(),
      lensScale: createLensScaleTexture(),
      modeDial: createModeDialTexture(),
      topOled: createTopOledTexture(),
      rearLcd: createRearLcdTexture(),
    };
  }, []);

  const geometries = useMemo(() => {
    // 1. Ergonomic Right-Hand Grip (2D XZ profile extruded vertically along Y)
    // Note: rotated [-Math.PI/2, 0, 0] -> shape X stays X, shape Y maps to -Z, extrude Z maps to +Y
    const gripShape = new THREE.Shape();
    gripShape.moveTo(-0.37, -0.18);
    gripShape.bezierCurveTo(-0.38, -0.34, -0.42, -0.45, -0.54, -0.46);
    gripShape.bezierCurveTo(-0.66, -0.46, -0.71, -0.37, -0.71, -0.22);
    gripShape.lineTo(-0.71, 0.16);
    gripShape.bezierCurveTo(-0.71, 0.21, -0.66, 0.21, -0.58, 0.21);
    gripShape.lineTo(-0.37, 0.16);
    gripShape.closePath();

    const gripGeo = new THREE.ExtrudeGeometry(gripShape, {
      depth: 0.78,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.032,
      bevelSegments: 6,
      curveSegments: 24,
    });

    // Upper grip magnesium crown (holds angled shutter button)
    const crownShape = new THREE.Shape();
    crownShape.moveTo(-0.37, -0.16);
    crownShape.bezierCurveTo(-0.38, -0.32, -0.42, -0.43, -0.54, -0.44);
    crownShape.bezierCurveTo(-0.65, -0.44, -0.695, -0.35, -0.695, -0.20);
    crownShape.lineTo(-0.695, 0.15);
    crownShape.lineTo(-0.37, 0.15);
    crownShape.closePath();

    const gripCrownGeo = new THREE.ExtrudeGeometry(crownShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.024,
      bevelSegments: 5,
      curveSegments: 24,
    });

    // 2. Pentaprism / EVF Housing (XY profile extruded along +Z)
    const evfShape = new THREE.Shape();
    evfShape.moveTo(-0.26, 0.40);
    evfShape.lineTo(-0.23, 0.56);
    evfShape.quadraticCurveTo(-0.21, 0.65, -0.13, 0.665);
    evfShape.lineTo(0.13, 0.665);
    evfShape.quadraticCurveTo(0.21, 0.65, 0.23, 0.56);
    evfShape.lineTo(0.26, 0.40);
    evfShape.closePath();

    const evfGeo = new THREE.ExtrudeGeometry(evfShape, {
      depth: 0.41,
      bevelEnabled: true,
      bevelThickness: 0.032,
      bevelSize: 0.025,
      bevelSegments: 6,
    });

    // 3. Stepped Outer Portrait Prime Lens Barrel (Lathe around local Y -> rotated to +Z)
    // Local Y = distance along Z from camera front face (z = 0.21)
    const barrelPoints = [
      new THREE.Vector2(0.34, 0.0),
      new THREE.Vector2(0.362, 0.0),
      new THREE.Vector2(0.362, 0.09),
      new THREE.Vector2(0.378, 0.105),
      new THREE.Vector2(0.378, 0.23),
      new THREE.Vector2(0.392, 0.245),
      new THREE.Vector2(0.392, 0.37),
      new THREE.Vector2(0.412, 0.39),
      new THREE.Vector2(0.412, 0.72),
      new THREE.Vector2(0.436, 0.75),
      new THREE.Vector2(0.436, 0.87),
      new THREE.Vector2(0.422, 0.87),
      new THREE.Vector2(0.412, 0.845),
      new THREE.Vector2(0.412, 0.83),
      new THREE.Vector2(0.345, 0.825),
      new THREE.Vector2(0.325, 0.65),
      new THREE.Vector2(0.295, 0.52),
      new THREE.Vector2(0.295, 0.0),
    ];
    const lensBarrelGeo = new THREE.LatheGeometry(barrelPoints, 72);

    // 4. Convex Spherical Front Glass Element (f/1.4 large meniscus)
    const frontGlassPoints: THREE.Vector2[] = [];
    const glassRadius = 0.348;
    const curvatureR = 0.82;
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const r = t * glassRadius;
      const sag = Math.sqrt(curvatureR * curvatureR - r * r) - Math.sqrt(curvatureR * curvatureR - glassRadius * glassRadius);
      frontGlassPoints.push(new THREE.Vector2(r, 0.755 + sag));
    }
    const frontGlassGeo = new THREE.LatheGeometry(frontGlassPoints, 64);

    // 5. Inner Secondary Glass Element (adds realistic multi-coated depth)
    const innerGlassPoints: THREE.Vector2[] = [];
    const innerR = 0.305;
    const innerCurv = 0.62;
    for (let i = 0; i <= 20; i++) {
      const r = (i / 20) * innerR;
      const sag = Math.sqrt(innerCurv * innerCurv - r * r) - Math.sqrt(innerCurv * innerCurv - innerR * innerR);
      innerGlassPoints.push(new THREE.Vector2(r, 0.58 + sag * 0.85));
    }
    const innerGlassGeo = new THREE.LatheGeometry(innerGlassPoints, 48);

    // 6. Single Iris Aperture Blade Shape (extruded thin wedge)
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0.185, -0.02);
    bladeShape.quadraticCurveTo(0.22, 0.14, 0.31, 0.18);
    bladeShape.lineTo(0.32, 0.04);
    bladeShape.quadraticCurveTo(0.25, -0.02, 0.185, -0.02);
    bladeShape.closePath();

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.004,
      bevelEnabled: false,
    });

    return {
      gripGeo,
      gripCrownGeo,
      evfGeo,
      lensBarrelGeo,
      frontGlassGeo,
      innerGlassGeo,
      bladeGeo,
    };
  }, []);

  // Lens & EVF optical axis offset (shifted +X away from right-hand grip at -X)
  const opticalX = 0.06;
  const opticalY = -0.02;

  return (
    <group position={[0, -0.04, -0.3]}>
      {/* ==================== MAIN CAMERA CHASSIS ==================== */}
      {/* Top & Bottom Magnesium-Alloy Main Frame */}
      <RoundedBox args={[1.38, 0.92, 0.42]} radius={0.048} smoothness={6}>
        <meshStandardMaterial
          name="cameraMagnesiumChassis"
          color="#1d1e22"
          metalness={0.65}
          roughness={0.38}
        />
      </RoundedBox>

      {/* Mid-Body Pebbled Leatherette Wrap */}
      <RoundedBox
        args={[1.392, 0.65, 0.428]}
        radius={0.042}
        smoothness={5}
        position={[0, -0.045, 0]}
      >
        <meshStandardMaterial
          name="bodyLeatheretteWrap"
          color="#18191c"
          roughness={0.78}
          metalness={0.08}
          bumpMap={textures.leatherette}
          bumpScale={0.014}
        />
      </RoundedBox>

      {/* Bottom Baseplate Pad & Tripod Socket */}
      <RoundedBox
        args={[1.3, 0.03, 0.36]}
        radius={0.01}
        smoothness={3}
        position={[0, -0.462, 0]}
      >
        <meshStandardMaterial
          name="cameraBaseplate"
          color="#141518"
          roughness={0.6}
          metalness={0.4}
        />
      </RoundedBox>
      <mesh position={[opticalX, -0.478, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.035, 0.068, 32]} />
        <meshStandardMaterial
          name="tripodSocketSteel"
          color="#c8ccd2"
          metalness={0.92}
          roughness={0.22}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* ==================== ERGONOMIC RIGHT-HAND GRIP (-X) ==================== */}
      <group>
        {/* Leatherette Lower Sculpted Grip */}
        <mesh
          geometry={geometries.gripGeo}
          position={[0, -0.42, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <meshStandardMaterial
            name="ergonomicLeatheretteGrip"
            color="#17181b"
            roughness={0.76}
            metalness={0.08}
            bumpMap={textures.leatherette}
            bumpScale={0.016}
          />
        </mesh>

        {/* Magnesium Upper Grip Crown */}
        <mesh
          geometry={geometries.gripCrownGeo}
          position={[0, 0.32, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <meshStandardMaterial
            name="gripMagnesiumCrown"
            color="#1f2024"
            metalness={0.65}
            roughness={0.36}
          />
        </mesh>

        {/* Subtle Crimson Pro Grip Accent Stripe */}
        <RoundedBox
          args={[0.018, 0.56, 0.035]}
          radius={0.008}
          smoothness={3}
          position={[-0.388, -0.04, 0.24]}
          rotation={[0, 0.18, 0]}
        >
          <meshStandardMaterial
            name="proGripAccentStripe"
            color="#b8322a"
            roughness={0.35}
            metalness={0.3}
          />
        </RoundedBox>

        {/* Front Sub-Command Knurled Finger Wheel */}
        <mesh
          position={[-0.535, 0.26, 0.428]}
          rotation={[0, 0, 0.08]}
        >
          <cylinderGeometry args={[0.088, 0.088, 0.038, 48]} />
          <meshStandardMaterial
            name="frontCommandWheel"
            color="#25272c"
            metalness={0.78}
            roughness={0.32}
            bumpMap={textures.knurlMedium}
            bumpScale={0.015}
          />
        </mesh>

        {/* Rear Thumb Rest Bolster */}
        <RoundedBox
          args={[0.16, 0.28, 0.07]}
          radius={0.028}
          smoothness={4}
          position={[-0.58, 0.21, -0.215]}
          rotation={[0, -0.15, -0.12]}
        >
          <meshStandardMaterial
            name="rearThumbBolster"
            color="#16171a"
            roughness={0.82}
            metalness={0.05}
            bumpMap={textures.leatherette}
            bumpScale={0.012}
          />
        </RoundedBox>

        {/* Rear Knurled Thumb Command Dial */}
        <mesh position={[-0.48, 0.37, -0.195]}>
          <cylinderGeometry args={[0.095, 0.095, 0.04, 48]} />
          <meshStandardMaterial
            name="rearCommandWheel"
            color="#26282e"
            metalness={0.78}
            roughness={0.32}
            bumpMap={textures.knurlMedium}
            bumpScale={0.015}
          />
        </mesh>
      </group>

      {/* ==================== TOP DECK CONTROLS & SHUTTER ==================== */}
      {/* Angled Shutter Release Assembly */}
      <group position={[-0.54, 0.47, 0.31]} rotation={[0.34, 0, 0]}>
        {/* Power Switch Collar Base */}
        <mesh>
          <cylinderGeometry args={[0.092, 0.104, 0.036, 40]} />
          <meshStandardMaterial
            name="powerSwitchCollar"
            color="#2a2c32"
            metalness={0.8}
            roughness={0.28}
          />
        </mesh>
        {/* Power Lever Tab */}
        <RoundedBox
          args={[0.042, 0.03, 0.065]}
          radius={0.01}
          position={[0.072, 0.002, 0.065]}
          rotation={[0, 0.72, 0]}
        >
          <meshStandardMaterial
            name="powerSwitchLever"
            color="#2f3238"
            metalness={0.8}
            roughness={0.28}
          />
        </RoundedBox>
        {/* Brushed Metallic Shutter Button */}
        <mesh position={[0, 0.028, 0]}>
          <cylinderGeometry args={[0.066, 0.07, 0.032, 40]} />
          <meshStandardMaterial
            name="shutterReleaseButton"
            color="#d2d5dc"
            metalness={0.92}
            roughness={0.18}
          />
        </mesh>
      </group>

      {/* Dedicated Red Record / Custom Function Buttons on Top Right */}
      <mesh position={[-0.41, 0.468, 0.21]} rotation={[0.12, 0, 0]}>
        <cylinderGeometry args={[0.028, 0.03, 0.022, 28]} />
        <meshStandardMaterial
          name="recordButtonHousing"
          color="#26282e"
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[-0.41, 0.481, 0.211]} rotation={[0.12, 0, 0]}>
        <cylinderGeometry args={[0.017, 0.017, 0.008, 24]} />
        <meshStandardMaterial
          name="recordRedDot"
          color="#cc2929"
          roughness={0.25}
          metalness={0.2}
        />
      </mesh>

      <mesh position={[-0.56, 0.468, 0.14]}>
        <cylinderGeometry args={[0.028, 0.03, 0.024, 28]} />
        <meshStandardMaterial
          name="isoTopButton"
          color="#282a30"
          metalness={0.65}
          roughness={0.35}
        />
      </mesh>

      {/* Top Shoulder Status OLED Display */}
      <group position={[-0.32, 0.463, -0.02]}>
        <RoundedBox args={[0.24, 0.018, 0.16]} radius={0.006}>
          <meshStandardMaterial
            name="topOledBezel"
            color="#111215"
            metalness={0.5}
            roughness={0.4}
          />
        </RoundedBox>
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.215, 0.135]} />
          <meshPhysicalMaterial
            name="topOledScreen"
            map={textures.topOled}
            emissiveMap={textures.topOled}
            emissive="#ffffff"
            emissiveIntensity={0.55}
            roughness={0.08}
            metalness={0.05}
            clearcoat={1}
            clearcoatRoughness={0.05}
          />
        </mesh>
      </group>

      {/* Left Shoulder Knurled Mode Dial (+X) */}
      <group position={[0.49, 0.495, 0.01]}>
        <mesh>
          <cylinderGeometry args={[0.125, 0.13, 0.078, 64]} />
          <meshStandardMaterial
            name="modeDialKnurledRing"
            color="#23252a"
            metalness={0.78}
            roughness={0.3}
            bumpMap={textures.knurlMedium}
            bumpScale={0.018}
          />
        </mesh>
        {/* Mode Dial Printed Face */}
        <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.12, 48]} />
          <meshStandardMaterial
            name="modeDialScaleFace"
            map={textures.modeDial}
            metalness={0.45}
            roughness={0.32}
          />
        </mesh>
        {/* Mode Dial Center Lock Pin */}
        <mesh position={[0, 0.048, 0]}>
          <cylinderGeometry args={[0.028, 0.03, 0.02, 32]} />
          <meshStandardMaterial
            name="modeDialLockButton"
            color="#363940"
            metalness={0.85}
            roughness={0.22}
          />
        </mesh>
      </group>

      {/* Stainless Steel Camera Strap Lugs (Left & Right Sides) */}
      {[-0.71, 0.71].map((lx, idx) => (
        <group key={idx} position={[lx, 0.3, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.032, 0.038, 0.045, 24]} />
            <meshStandardMaterial
              name="strapLugStainless"
              color="#cfd3da"
              metalness={0.94}
              roughness={0.18}
            />
          </mesh>
          <mesh position={[lx < 0 ? -0.025 : 0.025, -0.02, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.036, 0.006, 12, 28]} />
            <meshStandardMaterial
              name="strapSplitRing"
              color="#dcdfe6"
              metalness={0.95}
              roughness={0.15}
            />
          </mesh>
        </group>
      ))}

      {/* ==================== EVF / PENTAPRISM & HOT SHOE ==================== */}
      <group position={[opticalX, 0, 0]}>
        <mesh geometry={geometries.evfGeo} position={[0, 0, -0.22]}>
          <meshStandardMaterial
            name="evfPentaprismHousing"
            color="#1c1d21"
            metalness={0.62}
            roughness={0.38}
          />
        </mesh>

        {/* Stainless Hot Shoe Mount */}
        <group position={[0, 0.702, -0.02]}>
          {/* Hot Shoe Base Plate */}
          <RoundedBox args={[0.17, 0.012, 0.18]} radius={0.004}>
            <meshStandardMaterial
              name="hotShoeBasePlate"
              color="#222428"
              metalness={0.75}
              roughness={0.3}
            />
          </RoundedBox>
          {/* Left, Right, and Front Retaining Rails */}
          <RoundedBox args={[0.024, 0.024, 0.175]} radius={0.004} position={[-0.076, 0.014, 0]}>
            <meshStandardMaterial
              name="hotShoeLeftRail"
              color="#c8ccd4"
              metalness={0.92}
              roughness={0.2}
            />
          </RoundedBox>
          <RoundedBox args={[0.024, 0.024, 0.175]} radius={0.004} position={[0.076, 0.014, 0]}>
            <meshStandardMaterial
              name="hotShoeRightRail"
              color="#c8ccd4"
              metalness={0.92}
              roughness={0.2}
            />
          </RoundedBox>
          <RoundedBox args={[0.175, 0.024, 0.022]} radius={0.004} position={[0, 0.014, 0.078]}>
            <meshStandardMaterial
              name="hotShoeFrontStop"
              color="#c8ccd4"
              metalness={0.92}
              roughness={0.2}
            />
          </RoundedBox>
          {/* Center Flash Sync Pin */}
          <mesh position={[0, 0.008, 0.005]}>
            <cylinderGeometry args={[0.016, 0.016, 0.006, 20]} />
            <meshStandardMaterial
              name="hotShoeSyncContact"
              color="#dfc088"
              metalness={0.92}
              roughness={0.2}
            />
          </mesh>
        </group>

        {/* Rear Rubberized Viewfinder Eyecup & Ocular Glass */}
        <group position={[0, 0.535, -0.265]}>
          <RoundedBox args={[0.26, 0.18, 0.065]} radius={0.03} smoothness={4}>
            <meshStandardMaterial
              name="evfRubberEyecup"
              color="#121315"
              roughness={0.88}
              metalness={0.04}
            />
          </RoundedBox>
          <RoundedBox args={[0.18, 0.115, 0.02]} radius={0.012} position={[0, 0, -0.026]}>
            <meshStandardMaterial
              name="evfInnerBaffle"
              color="#07080a"
              roughness={0.9}
              metalness={0.1}
            />
          </RoundedBox>
          <mesh position={[0, 0, -0.037]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[0.165, 0.1]} />
            <meshPhysicalMaterial
              name="evfOcularLens"
              color="#132235"
              metalness={0.15}
              roughness={0.04}
              clearcoat={1}
              clearcoatRoughness={0.03}
              iridescence={0.65}
              iridescenceIOR={1.35}
            />
          </mesh>
        </group>
      </group>

      {/* ==================== REAR PANEL: LCD & TACTILE CONTROLS ==================== */}
      <group position={[0, 0, -0.215]}>
        {/* Articulating 3.2" Rear LCD Display Housing */}
        <group position={[0.11, -0.055, -0.018]}>
          <RoundedBox args={[0.84, 0.59, 0.032]} radius={0.018} smoothness={4}>
            <meshStandardMaterial
              name="rearLcdFrame"
              color="#17181c"
              metalness={0.6}
              roughness={0.38}
            />
          </RoundedBox>
          {/* Active Live-View Screen */}
          <mesh position={[0, 0, -0.017]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[0.78, 0.535]} />
            <meshPhysicalMaterial
              name="rearLcdDisplayGlass"
              map={textures.rearLcd}
              emissiveMap={textures.rearLcd}
              emissive="#ffffff"
              emissiveIntensity={0.42}
              roughness={0.07}
              metalness={0.05}
              clearcoat={1}
              clearcoatRoughness={0.04}
            />
          </mesh>
        </group>

        {/* AF Joystick Multi-Controller */}
        <group position={[-0.38, 0.14, -0.012]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.04, 0.044, 0.025, 28]} />
            <meshStandardMaterial
              name="afJoystickCollar"
              color="#23252a"
              metalness={0.6}
              roughness={0.4}
            />
          </mesh>
          <mesh position={[0, 0, -0.015]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.028, 0.024, 0.018, 28]} />
            <meshStandardMaterial
              name="afJoystickCap"
              color="#18191c"
              roughness={0.75}
              metalness={0.2}
              bumpMap={textures.knurlFine}
              bumpScale={0.01}
            />
          </mesh>
        </group>

        {/* Rear D-Pad Control Wheel */}
        <group position={[-0.44, -0.11, -0.01]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.105, 0.108, 0.022, 40]} />
            <meshStandardMaterial
              name="rearDpadWheel"
              color="#222428"
              metalness={0.55}
              roughness={0.4}
            />
          </mesh>
          <mesh position={[0, 0, -0.013]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.042, 0.042, 0.012, 28]} />
            <meshStandardMaterial
              name="rearOkCenterButton"
              color="#2e3137"
              metalness={0.65}
              roughness={0.32}
            />
          </mesh>
        </group>

        {/* Rear Menu / AF-ON / Playback Tactile Buttons */}
        {[
          [-0.36, 0.28],
          [-0.48, 0.28],
          [-0.38, 0.02],
          [-0.44, -0.28],
          [0.57, 0.29],
          [0.57, 0.18],
        ].map(([bx, by], idx) => (
          <mesh key={idx} position={[bx, by, -0.01]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.026, 0.028, 0.02, 24]} />
            <meshStandardMaterial
              name="rearTactileButton"
              color="#282a30"
              metalness={0.5}
              roughness={0.42}
            />
          </mesh>
        ))}
      </group>

      {/* ==================== LENS RELEASE BUTTON ON FRONT BODY ==================== */}
      <mesh
        position={[opticalX + 0.39, opticalY - 0.12, 0.215]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <cylinderGeometry args={[0.036, 0.04, 0.042, 28]} />
        <meshStandardMaterial
          name="lensReleaseButton"
          color="#2c2e34"
          metalness={0.75}
          roughness={0.28}
        />
      </mesh>

      {/* ==================== 85mm f/1.4 PORTRAIT PRIME LENS ==================== */}
      <group position={[opticalX, opticalY, 0.21]}>
        {/* Brushed Stainless Steel Bayonet Mount Flange */}
        <mesh position={[0, 0, 0.014]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.368, 0.372, 0.028, 64]} />
          <meshStandardMaterial
            name="lensBayonetMountSteel"
            color="#d2d5dc"
            metalness={0.94}
            roughness={0.2}
          />
        </mesh>

        {/* Lens Mount Index Dot */}
        <mesh position={[0.25, 0.25, 0.03]}>
          <sphereGeometry args={[0.012, 16, 16]} />
          <meshStandardMaterial
            name="lensMountAlignmentDot"
            color="#d1382e"
            roughness={0.3}
            metalness={0.2}
          />
        </mesh>

        {/* Main Multi-Stepped Anodized Aluminum Lens Barrel */}
        <mesh geometry={geometries.lensBarrelGeo} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial
            name="anodizedLensBarrel"
            color="#191a1e"
            metalness={0.72}
            roughness={0.32}
          />
        </mesh>

        {/* Aperture Ring Scale Band (85mm  1.4 .. 16  A) */}
        <mesh position={[0, 0, 0.168]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.38, 0.38, 0.105, 72, 1, true]} />
          <meshStandardMaterial
            name="apertureScaleBand"
            map={textures.lensScale}
            metalness={0.55}
            roughness={0.36}
          />
        </mesh>

        {/* Knurled Aperture Control Grip Ring */}
        <mesh position={[0, 0, 0.095]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.381, 0.381, 0.042, 72]} />
          <meshStandardMaterial
            name="apertureKnurledGrip"
            color="#1e2024"
            metalness={0.6}
            roughness={0.45}
            bumpMap={textures.knurlFine}
            bumpScale={0.016}
          />
        </mesh>

        {/* Champagne-Gold Anodized Prime Accent Ring */}
        <mesh position={[0, 0, 0.382]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.404, 0.404, 0.016, 72]} />
          <meshStandardMaterial
            name="primeLensGoldAccentRing"
            color="#c8a97e"
            metalness={0.88}
            roughness={0.22}
          />
        </mesh>

        {/* AF / MF Focus Mode Switch Housing on Side of Lens */}
        <group position={[0.388, 0.08, 0.305]} rotation={[0, 0, -0.2]}>
          <RoundedBox args={[0.032, 0.095, 0.105]} radius={0.01}>
            <meshStandardMaterial
              name="afMfSwitchPlate"
              color="#222429"
              metalness={0.65}
              roughness={0.35}
            />
          </RoundedBox>
          <RoundedBox args={[0.022, 0.038, 0.045]} radius={0.006} position={[0.01, 0.018, 0]}>
            <meshStandardMaterial
              name="afMfToggleSlider"
              color="#34373e"
              metalness={0.5}
              roughness={0.45}
            />
          </RoundedBox>
        </group>

        {/* Wide Tactile Rubberized Focus Ring */}
        <mesh position={[0, 0, 0.555]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.418, 0.418, 0.31, 96]} />
          <meshStandardMaterial
            name="rubberizedFocusRing"
            color="#151619"
            roughness={0.72}
            metalness={0.12}
            bumpMap={textures.knurlFine}
            bumpScale={0.022}
          />
        </mesh>

        {/* Front Filter Thread Inner Ribbed Bezel */}
        <mesh position={[0, 0, 0.852]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.418, 0.418, 0.032, 72, 1, true]} />
          <meshStandardMaterial
            name="frontFilterThreads"
            color="#111214"
            metalness={0.6}
            roughness={0.38}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Engraved Front Retaining Bezel ("SHOTSBYELI • LENS & LIGHT • 85mm 1:1.4") */}
        <mesh position={[0, 0, 0.832]}>
          <ringGeometry args={[0.344, 0.414, 72]} />
          <meshStandardMaterial
            name="frontEngravedBezel"
            map={textures.frontBezel}
            metalness={0.5}
            roughness={0.36}
          />
        </mesh>

        {/* ==================== INTERNAL OPTICS & 9-BLADE IRIS ==================== */}
        {/* Deep Matte Black Anti-Reflective Optical Chamber Back */}
        <mesh position={[0, 0, 0.36]}>
          <circleGeometry args={[0.295, 48]} />
          <meshStandardMaterial
            name="deepOpticalChamberBack"
            color="#030406"
            roughness={0.95}
            metalness={0.05}
          />
        </mesh>

        {/* Deep Rear Doublet Coated Optical Element */}
        <mesh position={[0, 0, 0.42]}>
          <circleGeometry args={[0.285, 48]} />
          <meshPhysicalMaterial
            name="rearOpticalElement"
            color="#0a1622"
            metalness={0.15}
            roughness={0.04}
            clearcoat={1}
            clearcoatRoughness={0.02}
            iridescence={0.85}
            iridescenceIOR={1.45}
          />
        </mesh>

        {/* 9-Blade Overlapping Rounded Iris Diaphragm (Wide-Open f/1.4) */}
        <group position={[0, 0, 0.51]}>
          {Array.from({ length: 9 }).map((_, idx) => {
            const angle = (idx / 9) * Math.PI * 2;
            return (
              <mesh
                key={idx}
                geometry={geometries.bladeGeo}
                rotation={[0.028, -0.02, angle]}
              >
                <meshStandardMaterial
                  name="apertureIrisBlade"
                  color="#16181c"
                  metalness={0.55}
                  roughness={0.48}
                />
              </mesh>
            );
          })}
        </group>

        {/* Middle Multi-Coated Meniscus Optical Glass Element */}
        <mesh geometry={geometries.innerGlassGeo} rotation={[Math.PI / 2, 0, 0]}>
          <meshPhysicalMaterial
            name="innerCoatedLensElement"
            color="#122c28"
            transparent
            opacity={0.34}
            roughness={0.03}
            metalness={0.1}
            ior={1.72}
            reflectivity={0.95}
            iridescence={0.9}
            iridescenceIOR={1.38}
            clearcoat={1}
            clearcoatRoughness={0.02}
            depthWrite={false}
          />
        </mesh>

        {/* Large Spherical Front Multi-Coated Glass Element (85mm f/1.4) */}
        <mesh geometry={geometries.frontGlassGeo} rotation={[Math.PI / 2, 0, 0]}>
          <meshPhysicalMaterial
            name="frontPortraitLensGlass"
            color="#162436"
            transparent
            opacity={0.28}
            roughness={0.02}
            metalness={0.08}
            ior={1.8}
            reflectivity={1}
            iridescence={0.85}
            iridescenceIOR={1.42}
            clearcoat={1}
            clearcoatRoughness={0.015}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  );
}

export default Custom3d;
