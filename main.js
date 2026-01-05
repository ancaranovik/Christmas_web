// ==========================================
// Christmas Tree - Optimized by Vandiep
// ==========================================
const MUSIC_URL = "./audio.mp3";
let bgMusic = new Audio(MUSIC_URL);
bgMusic.loop = true;
bgMusic.volume = 1.0;
const loader = new THREE.TextureLoader();
const basePhotoFiles = [
  "./z7341700683641_2e7c18509434a9411eb5fa2517b5221c.jpg",
  "./z7341700684776_3d7a3243be390b5ff63481d51c18f1f3.jpg",
  "./z7341700685769_a2c81d6ae5836be57458e2c56a5fb8b9.jpg",
  "./z7341700688827_a327f271510942b5fdf2b5cd92400f19.jpg",
  "./z7341700689881_75af90e625047fa5c11aa6a75f2451ec.jpg",
  "./z7341700692506_a5263d6753ce660c2289fbc73128f8f8.jpg",
  "./z7341700694149_a731a52e627868797268378ce01e9646.jpg",
  "./z7341700695046_725a674c4cffa47fe79ccea3eed567aa.jpg",
  "./z7341700698611_e8b9bd17aabda6ca157ee2e0b1592165.jpg",
  "./z7341700701084_5919ebe4439536a8d85227f36bab532f.jpg",
  "./z7341700701594_4eeafb1146aa233edee73b567ab0a5e6.jpg",
  "./z7341700703478_dbdef45211cb51b893e88485f3d8c97b.jpg",
  "./z7341700703991_0ad1ae645ed1586e5ff0173dd2302b34.jpg",
  "./z7341700705738_f62545ea2a18244cd8f7785a7b36b5ce.jpg",
  "./z7341700706034_715e58c6fe9e7e50fee2805af1f89d2c.jpg",
  "./z7341700710269_cf3612b01b856aade2e8457fa2c833f8.jpg",
  "./z7341700710647_a2bcad632e1adaed20e8ced670855f41.jpg",
  "./z7341700712453_3f2e914a587458c594ec03c42830cfde.jpg",
  "./z7341700716980_e99698af6e94e33c682987a3eae5198c.jpg",
];
// try to load each candidate; keep only textures that successfully load
const photoFiles = basePhotoFiles.slice(0);
let photoTextures = [];

function loadPhotoTextures(onComplete) {
  photoTextures = [];
  let remaining = photoFiles.length;
  photoFiles.forEach((url, idx) => {
    loader.load(
      url,
      (tex) => {
        photoTextures.push(tex);
        remaining--;
        if (remaining === 0) onComplete && onComplete();
      },
      undefined,
      () => {
        // failed to load, skip
        remaining--;
        if (remaining === 0) onComplete && onComplete();
      }
    );
  });
}

// Texture color configs
const TEXTURE_CONFIGS = {
  gold_glow: {
    stops: [
      [0, "#FFF"],
      [0.2, "#FFFFE0"],
      [0.5, "#FFD700"],
    ],
    radius: 40,
  },
  red_light: {
    stops: [
      [0, "#FFAAAA"],
      [0.3, "#FF0000"],
    ],
    radius: 50,
  },
  green_light: {
    stops: [
      [0, "#AAFFAA"],
      [0.3, "#00FF00"],
    ],
    radius: 50,
  },
  blue_light: {
    stops: [
      [0, "#AAAAFF"],
      [0.3, "#0066FF"],
    ],
    radius: 50,
  },
  purple_light: {
    stops: [
      [0, "#E0AAFF"],
      [0.3, "#8000FF"],
    ],
    radius: 50,
  },
  brown_light: {
    stops: [
      [0, "#A0522D"],
      [0.5, "#8B4513"],
    ],
    radius: 40,
  },
  orange_light: {
    stops: [
      [0, "#FFE8C8"],
      [0.3, "#FF8C00"],
    ],
    radius: 50,
  },
  pink_light: {
    stops: [
      [0, "#FFDDEE"],
      [0.3, "#FF69B4"],
    ],
    radius: 50,
  },
  white_light: {
    stops: [
      [0, "#FFF"],
      [0.5, "#EEE"],
    ],
    radius: 40,
  },
  gray_light: {
    stops: [
      [0, "#EEE"],
      [0.5, "#CCC"],
    ],
    radius: 40,
  },
  cyan_light: {
    stops: [
      [0, "#CCFFFF"],
      [0.3, "#00CED1"],
    ],
    radius: 48,
  },
  lime_light: {
    stops: [
      [0, "#E6FFDA"],
      [0.3, "#7FFF00"],
    ],
    radius: 46,
  },
  magenta_light: {
    stops: [
      [0, "#FFD6FF"],
      [0.3, "#FF00FF"],
    ],
    radius: 46,
  },
  teal_light: {
    stops: [
      [0, "#DFF6F6"],
      [0.3, "#008080"],
    ],
    radius: 46,
  },
  silver_light: {
    stops: [
      [0, "#FFFFFF"],
      [0.5, "#C0C0C0"],
    ],
    radius: 40,
  },
  navy_light: {
    stops: [
      [0, "#DDE6FF"],
      [0.3, "#000080"],
    ],
    radius: 46,
  },
};

function createTexture(type) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d");

  if (type === "gift_red") {
    ctx.fillStyle = "#D32F2F";
    ctx.fillRect(20, 20, 88, 88);
    ctx.fillStyle = "#FFD700";
    ctx.fillRect(54, 20, 20, 88);
    ctx.fillRect(20, 54, 88, 20);
    ctx.strokeStyle = "rgba(0,0,0,0.3)";
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, 88, 88);
  } else {
    const cfg = TEXTURE_CONFIGS[type];
    if (cfg) {
      const grd = ctx.createRadialGradient(64, 64, 0, 64, 64, cfg.radius);
      cfg.stops.forEach(([p, c]) => grd.addColorStop(p, c));
      grd.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, 128, 128);
    }
  }
  return new THREE.CanvasTexture(canvas);
}

const textures = {
  gold: createTexture("gold_glow"),
  red: createTexture("red_light"),
  green: createTexture("green_light"),
  blue: createTexture("blue_light"),
  purple: createTexture("purple_light"),
  brown: createTexture("brown_light"),
  gift: createTexture("gift_red"),
  orange: createTexture("orange_light"),
  pink: createTexture("pink_light"),
  white: createTexture("white_light"),
  gray: createTexture("gray_light"),
  cyan: createTexture("cyan_light"),
  lime: createTexture("lime_light"),
  magenta: createTexture("magenta_light"),
  teal: createTexture("teal_light"),
  silver: createTexture("silver_light"),
  navy: createTexture("navy_light"),
};

// Color hex values lookup
const COLOR_HEX = {
  green: 0x00ff00,
  red: 0xff0000,
  gold: 0xffd700,
  blue: 0x0066ff,
  purple: 0x8000ff,
  orange: 0xff8c00,
  cyan: 0x00ced1,
  pink: 0xff69b4,
  white: 0xffffff,
  gray: 0xcccccc,
  lime: 0x7fff00,
  magenta: 0xff00ff,
  teal: 0x008080,
  silver: 0xc0c0c0,
  navy: 0x000080,
};

// ==========================================
// CONFIG (increased counts for richer tree)
// ==========================================
const CONFIG = {
  goldCount: 3000,
  redCount: 1500,
  giftCount: 150,
  greenCount: 2250,
  blueCount: 450,
  purpleCount: 300,
  orangeCount: 450,
  pinkCount: 450,
  whiteCount: 300,
  // counts for newly added colors
  cyanCount: 450,
  limeCount: 300,
  magentaCount: 450,
  tealCount: 450,
  silverCount: 300,
  navyCount: 300,
  explodeRadius: 65,
  photoOrbitRadius: 25,
  treeHeight: 70,
  treeBaseRadius: 35,
};

let scene,
  camera,
  renderer,
  groups = [],
  photoMeshes = [];
let titleMesh, starMesh, loveMesh, starGlowMesh, starContainer, trunkGroup;
let state = "TREE",
  prevState = "TREE",
  selectedIndex = 0;
let handX = 0.5,
  handY = 0.5,
  prevHandX = 0.5,
  prevHandY = 0.5;
let orbitYaw = 0,
  orbitPitch = 0;
// capture-on-gesture globals
let captureTimeout = null;
let captureCountdownInterval = null;
let capturePending = false;
let captureHoldStart = 0;
const CAPTURE_HOLD_MS = 3000; // hold 3 seconds
let overlayCountdown = null;
// dummy object used for instanced mesh updates
if (typeof instanceDummy === "undefined") {
  var instanceDummy = new THREE.Object3D();
}

function startCaptureCountdown() {
  if (capturePending) return;
  capturePending = true;
  captureHoldStart = Date.now();
  if (!overlayCountdown) {
    overlayCountdown = document.createElement("div");
    overlayCountdown.style.position = "fixed";
    overlayCountdown.style.left = "50%";
    overlayCountdown.style.top = "50%";
    overlayCountdown.style.transform = "translate(-50%,-50%)";
    overlayCountdown.style.padding = "18px 26px";
    overlayCountdown.style.background = "rgba(0,0,0,0.65)";
    overlayCountdown.style.color = "white";
    overlayCountdown.style.fontSize = "34px";
    overlayCountdown.style.borderRadius = "8px";
    overlayCountdown.style.zIndex = "9999";
    document.body.appendChild(overlayCountdown);
  }
  let remaining = Math.ceil(CAPTURE_HOLD_MS / 1000);
  overlayCountdown.textContent = String(remaining);
  captureCountdownInterval = setInterval(() => {
    const elapsed = Date.now() - captureHoldStart;
    const rem = Math.ceil(Math.max(0, CAPTURE_HOLD_MS - elapsed) / 1000);
    overlayCountdown.textContent = String(rem);
    if (elapsed >= CAPTURE_HOLD_MS) {
      clearInterval(captureCountdownInterval);
      captureCountdownInterval = null;
      doCapture();
      cleanupCaptureOverlay();
    }
  }, 200);
}

function cancelCaptureCountdown() {
  if (!capturePending) return;
  capturePending = false;
  if (captureCountdownInterval) {
    clearInterval(captureCountdownInterval);
    captureCountdownInterval = null;
  }
  cleanupCaptureOverlay();
}

function cleanupCaptureOverlay() {
  if (overlayCountdown) {
    try {
      document.body.removeChild(overlayCountdown);
    } catch (e) {}
    overlayCountdown = null;
  }
}

function doCapture() {
  try {
    const mainCanvas = renderer?.domElement;
    if (!mainCanvas) return;

    // create an offscreen canvas matching the renderer buffer size
    const out = document.createElement("canvas");
    out.width = mainCanvas.width;
    out.height = mainCanvas.height;
    const ctx = out.getContext("2d");

    // draw main WebGL canvas
    ctx.drawImage(mainCanvas, 0, 0, out.width, out.height);

    // draw camera preview onto the composite (top-right corner with margin), scaled-up for clarity
    const preview = document.getElementById("camera-preview");
    if (preview) {
      // source preview size
      const pvW = preview.width || preview.clientWidth || 120;
      const pvH = preview.height || preview.clientHeight || 90;

      // prefer scaling preview up for capture, but cap to a portion of the output
      const desiredScale = 2; // increase preview size in the capture
      let destW = Math.round(pvW * desiredScale);
      let destH = Math.round(pvH * desiredScale);
      const maxFraction = 0.36; // don't occupy more than ~36% of capture width
      const maxW = Math.round(out.width * maxFraction);
      if (destW > maxW) {
        const scale = maxW / destW;
        destW = Math.round(destW * scale);
        destH = Math.round(destH * scale);
      }

      const margin = 22;
      const dx = Math.max(margin, out.width - destW - margin);
      const dy = margin;

      try {
        // improve scaling quality
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        // draw a semi-opaque panel behind preview for contrast
        ctx.fillStyle = "rgba(0,0,0,0.45)";
        const pad = 8;
        ctx.fillRect(dx - pad, dy - pad, destW + pad * 2, destH + pad * 2);

        // draw the preview scaled
        ctx.drawImage(preview, 0, 0, pvW, pvH, dx, dy, destW, destH);

        // prominent frame
        ctx.strokeStyle = "rgba(255,255,255,0.95)";
        ctx.lineWidth = Math.max(4, Math.round(destW * 0.03));
        ctx.strokeRect(dx - 2, dy - 2, destW + 4, destH + 4);
      } catch (e) {
        // preview may be tainted or not ready; ignore
      }
    }

    out.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const ts = new Date().toISOString().replace(/[:.]/g, "-");
      a.download = `mr_chup_${ts}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    });
  } catch (e) {
    console.error("Capture failed", e);
  } finally {
    capturePending = false;
  }
}

// ==========================================
// Particle System
// ==========================================
function createParticleSystem(type, count, size) {
  const positions = [],
    explodeTargets = [],
    treeTargets = [],
    heartTargets = [],
    sizes = [],
    phases = [],
    colors = new Float32Array(count * 3),
    colorTypes = [];

  for (let i = 0; i < count; i++) {
    const h = CONFIG.treeHeight * Math.pow(Math.random(), 1.8);
    const y = h - CONFIG.treeHeight / 2;
    const radiusRatio =
      type === "gold" ? Math.sqrt(Math.random()) : 0.9 + Math.random() * 0.1;
    const maxR = (1 - h / CONFIG.treeHeight) * CONFIG.treeBaseRadius;
    const r = maxR * radiusRatio,
      theta = Math.random() * Math.PI * 2;
    treeTargets.push(r * Math.cos(theta), y, r * Math.sin(theta));

    const u = Math.random(),
      v = Math.random();
    const phi = Math.acos(2 * v - 1),
      lam = 2 * Math.PI * u;
    const rad =
      CONFIG.explodeRadius *
      Math.cbrt(Math.random()) *
      (type === "gift" ? 1.2 : 1.0);
    explodeTargets.push(
      rad * Math.sin(phi) * Math.cos(lam),
      rad * Math.sin(phi) * Math.sin(lam),
      rad * Math.cos(phi)
    );

    const tH = Math.random() * Math.PI * 2;
    let hx = 16 * Math.pow(Math.sin(tH), 3);
    let hy =
      13 * Math.cos(tH) -
      5 * Math.cos(2 * tH) -
      2 * Math.cos(3 * tH) -
      Math.cos(4 * tH);
    const rFill = Math.pow(Math.random(), 0.3);
    hx *= rFill;
    hy *= rFill;
    const hz = (Math.random() - 0.5) * 8 * rFill + (Math.random() - 0.5);
    heartTargets.push(
      hx * 2.2 + (Math.random() - 0.5),
      hy * 2.2 + 5 + (Math.random() - 0.5),
      hz
    );

    positions.push(
      treeTargets[i * 3],
      treeTargets[i * 3 + 1],
      treeTargets[i * 3 + 2]
    );
    sizes.push(size);
    phases.push(Math.random() * Math.PI * 2);

    // Assign color type
    let cType = "green";
    const rand = Math.random();
    if (type === "gold")
      cType =
        rand < 0.6
          ? "green"
          : rand < 0.75
          ? "red"
          : rand < 0.88
          ? "gold"
          : rand < 0.94
          ? "blue"
          : "purple";
    else if (type === "red") cType = rand < 0.85 ? "red" : "green";
    else if (type === "gift") cType = "gold";
    else if (type === "green")
      cType =
        rand < 0.85
          ? "green"
          : rand < 0.9
          ? "gold"
          : rand < 0.95
          ? "orange"
          : "white";
    else if (type === "blue") cType = rand < 0.85 ? "blue" : "cyan";
    else if (type === "purple") cType = rand < 0.85 ? "purple" : "pink";
    else if (type === "orange") cType = rand < 0.85 ? "orange" : "gold";
    else if (type === "pink") cType = rand < 0.85 ? "pink" : "red";
    else if (type === "white") cType = rand < 0.9 ? "white" : "gray";
    else if (type === "gray") cType = "gray";

    colorTypes[i] = cType;
    const c = new THREE.Color(COLOR_HEX[cType] || 0xffffff);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("size", new THREE.Float32BufferAttribute(sizes, 1));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.userData = {
    tree: treeTargets,
    explode: explodeTargets,
    heart: heartTargets,
    phases,
    baseSize: size,
    colorTypes,
  };

  const mat = new THREE.PointsMaterial({
    size,
    map: textures[type] || textures.gold,
    transparent: true,
    opacity: 1.0,
    vertexColors: true,
    blending: type === "gift" ? THREE.NormalBlending : THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });

  const points = new THREE.Points(geo, mat);
  scene.add(points);
  return points;
}

function createGroupsFromConfig() {
  groups.forEach((g) => {
    if (g?.points) {
      scene.remove(g.points);
      g.points.geometry?.dispose();
      g.points.material?.dispose();
    }
  });
  groups = [];
  // include additional color groups for richer palette (increased counts)
  const defs = [
    ["green", CONFIG.greenCount, 2.2],
    ["gold", CONFIG.goldCount, 2.0],
    ["red", CONFIG.redCount, 3.5],
    ["blue", CONFIG.blueCount, 2.2],
    ["purple", CONFIG.purpleCount, 2.2],
    ["orange", CONFIG.orangeCount, 2.0],
    ["pink", CONFIG.pinkCount, 2.0],
    ["white", CONFIG.whiteCount, 1.6],
    ["gift", CONFIG.giftCount, 3.0],
    ["cyan", 450, 1.8],
    ["lime", 300, 1.8],
    ["magenta", 240, 1.8],
    ["teal", 240, 1.8],
    ["silver", 200, 2.0],
    ["navy", 160, 1.6],
  ];
  defs.forEach(([type, count, size]) => {
    if (count > 0)
      groups.push({ type, points: createParticleSystem(type, count, size) });
  });
}

// ==========================================
// Tree Trunk
// ==========================================
function createTreeTrunk() {
  if (trunkGroup) {
    scene.remove(trunkGroup);
    trunkGroup.traverse((o) => {
      o.geometry?.dispose();
      o.material?.dispose();
    });
  }
  trunkGroup = new THREE.Group();

  const count = 120,
    geo = new THREE.CylinderGeometry(1, 1, 1, 12);
  const solidMat = new THREE.MeshStandardMaterial({
    color: 0x6a3f24,
    metalness: 0.2,
    roughness: 0.65,
    emissive: 0x442211,
    emissiveIntensity: 0.6,
  });
  const glowMat = new THREE.MeshBasicMaterial({
    color: 0xffbb88,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const instSolid = new THREE.InstancedMesh(geo, solidMat, count);
  const instGlow = new THREE.InstancedMesh(geo, glowMat, count);
  instSolid.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  instGlow.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

  const basePositions = [],
    explodePositions = [],
    currentPositions = [],
    baseHeights = [],
    baseRotY = [];
  const dummy = new THREE.Object3D();

  for (let i = 0; i < count; i++) {
    const yFinal = -CONFIG.treeHeight / 2 - 4 + Math.random() * 12 - 14;
    const r = 2 + Math.random() * 3.5,
      theta = Math.random() * Math.PI * 2;
    const x = r * Math.cos(theta),
      z = r * Math.sin(theta);
    const height = 8 + Math.random() * 12,
      rotY = Math.random() * Math.PI * 2;

    basePositions.push(new THREE.Vector3(x, yFinal, z));
    currentPositions.push(new THREE.Vector3(x, yFinal, z));
    baseHeights.push(height);
    baseRotY.push(rotY);

    const u = Math.random(),
      v = Math.random();
    const phi = Math.acos(2 * v - 1),
      lam = 2 * Math.PI * u;
    const rad = CONFIG.explodeRadius * (1.2 + Math.random() * 0.8);
    explodePositions.push(
      new THREE.Vector3(
        rad * Math.sin(phi) * Math.cos(lam),
        rad * Math.cos(phi) - 10,
        rad * Math.sin(phi) * Math.sin(lam)
      )
    );

    dummy.position.set(x, yFinal, z);
    dummy.scale.set(0.28, height, 0.28);
    dummy.rotation.set(0, rotY, 0);
    dummy.updateMatrix();
    instSolid.setMatrixAt(i, dummy.matrix);
    dummy.scale.set(0.42, height * 1.35, 0.42);
    dummy.updateMatrix();
    instGlow.setMatrixAt(i, dummy.matrix);
  }
  instSolid.instanceMatrix.needsUpdate =
    instGlow.instanceMatrix.needsUpdate = true;
  trunkGroup.userData = {
    basePositions,
    explodePositions,
    currentPositions,
    baseHeights,
    baseRotY,
  };
  trunkGroup.add(instSolid, instGlow);
  scene.add(trunkGroup);
}

// ==========================================
// Decorations
// ==========================================
function createPhotos() {
  // remove previous photo meshes if any
  photoMeshes.forEach((m) => {
    scene.remove(m);
    m.geometry?.dispose();
    m.material?.dispose();
  });
  photoMeshes = [];

  for (let i = 0; i < photoTextures.length; i++) {
    const tex = photoTextures[i];
    // determine aspect from image if available
    const img = tex?.image;
    let w = 8,
      h = 8; // default square
    if (img && img.width && img.height) {
      const aspect = img.width / img.height;
      if (aspect >= 1) {
        // landscape or square
        w = 8 * aspect;
        h = 8;
      } else {
        // portrait
        w = 8;
        h = 8 / aspect;
      }
    }

    const geo = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.visible = false;
    mesh.scale.set(0, 0, 0);
    scene.add(mesh);
    photoMeshes.push(mesh);
  }
}

function createDecorations() {
  // Title
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.font = 'bold italic 90px "Times New Roman"';
  ctx.fillStyle = "#FFD700";
  ctx.textAlign = "center";
  ctx.shadowColor = "#FF0000";
  ctx.shadowBlur = 40;
  ctx.fillText("Mluan gửi Pnhu", 512, 130);
  titleMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(60, 15),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(canvas),
      transparent: true,
      blending: THREE.AdditiveBlending,
    })
  );
  titleMesh.position.set(0, 50, 0);
  scene.add(titleMesh);

  // Star
  if (starContainer) {
    scene.remove(starContainer);
    starContainer.traverse((o) => {
      o.geometry?.dispose();
      o.material?.dispose();
    });
  }

  const outerR = 6,
    innerR = outerR * 0.45,
    starShape = new THREE.Shape();
  // build 10-point star with top point facing up
  for (let i = 0; i < 10; i++) {
    const angle = (i * Math.PI) / 5 + Math.PI / 2; // start at +90deg so first outer point is at top
    const r = i % 2 === 0 ? outerR : innerR;
    if (i === 0) starShape.moveTo(Math.cos(angle) * r, Math.sin(angle) * r);
    else starShape.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
  }
  starShape.closePath();

  const starGeom = new THREE.ExtrudeGeometry(starShape, {
    depth: 2.5,
    bevelEnabled: true,
    bevelThickness: 0.6,
    bevelSize: 0.6,
    bevelSegments: 2,
  });
  starGeom.center();

  starMesh = new THREE.Mesh(
    starGeom,
    new THREE.MeshStandardMaterial({
      color: 0xffff33,
      emissive: 0xffff66,
      emissiveIntensity: 1.2,
      metalness: 0.6,
      roughness: 0.2,
      side: THREE.DoubleSide,
    })
  );
  starMesh.scale.set(0.9, 0.9, 0.9);

  starGlowMesh = new THREE.Mesh(
    starGeom.clone(),
    new THREE.MeshBasicMaterial({
      color: 0xffff66,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  starGlowMesh.scale.set(1.15, 1.15, 1.15);

  starContainer = new THREE.Object3D();
  starContainer.add(starGlowMesh, starMesh);
  // keep an x-offset so the star remains visually centered after we shifted the scene left
  starContainer.userData = {
    explodeLocalOffset: null,
    heartTargetWorld: null,
    offsetX: 8,
  };
  scene.add(starContainer);

  // Love mesh removed (user requested)
  loveMesh = null;
}

// ==========================================
// Update Functions
// ==========================================
const PULSE_CONFIG = {
  red: { freq: 8, bMin: 0.2, bMax: 2.5, sMin: 0.7, sMax: 1.5 },
  gold: { freq: 12, bMin: 0.1, bMax: 4.0, sMin: 0.5, sMax: 2.5 },
  blue: { freq: 10, bMin: 0.2, bMax: 2.0, sMin: 0.7, sMax: 1.2 },
  purple: { freq: 7, bMin: 0.2, bMax: 2.0, sMin: 0.7, sMax: 1.2 },
  green: { freq: 5, bMin: 0.3, bMax: 1.2, sMin: 0.8, sMax: 0.5 },
  orange: { freq: 9, bMin: 0.2, bMax: 2.2, sMin: 0.7, sMax: 1.5 },
  pink: { freq: 11, bMin: 0.2, bMax: 2.5, sMin: 0.7, sMax: 1.8 },
  white: { freq: 15, bMin: 0.1, bMax: 5.0, sMin: 0.4, sMax: 3.0 },
  gray: { freq: 6, bMin: 0.3, bMax: 1.0, sMin: 0.8, sMax: 0.4 },
  cyan: { freq: 9, bMin: 0.25, bMax: 1.8, sMin: 0.7, sMax: 1.2 },
  lime: { freq: 8, bMin: 0.25, bMax: 1.8, sMin: 0.7, sMax: 1.2 },
  magenta: { freq: 10, bMin: 0.2, bMax: 2.0, sMin: 0.7, sMax: 1.3 },
  teal: { freq: 7, bMin: 0.2, bMax: 1.5, sMin: 0.7, sMax: 1.1 },
  silver: { freq: 6, bMin: 0.15, bMax: 2.5, sMin: 0.5, sMax: 1.8 },
  navy: { freq: 5, bMin: 0.2, bMax: 1.2, sMin: 0.6, sMax: 1.0 },
};

function updateParticleGroup(group, type, targetState, speed, time) {
  const pos = group.geometry.attributes.position.array;
  const sizes = group.geometry.attributes.size.array;
  const colors = group.geometry.attributes.color.array;
  const { phases, baseSize, colorTypes } = group.geometry.userData;
  const targets =
    group.geometry.userData[
      targetState === "PHOTO" ? "explode" : targetState.toLowerCase()
    ] || group.geometry.userData.tree;

  for (let i = 0; i < pos.length; i++) pos[i] += (targets[i] - pos[i]) * speed;
  group.geometry.attributes.position.needsUpdate = true;

  const count = pos.length / 3;
  if (targetState === "TREE") {
    group.rotation.y += (orbitYaw - group.rotation.y) * 0.08;
    group.rotation.x += (orbitPitch - group.rotation.x) * 0.03;
    for (let i = 0; i < count; i++) {
      const cfg = PULSE_CONFIG[colorTypes[i]] || {
        freq: 4,
        bMin: 0.85,
        bMax: 0.15,
        sMin: 1,
        sMax: 0,
      };
      const s = Math.sin(time * cfg.freq + phases[i]);
      sizes[i] = baseSize * (cfg.sMin + cfg.sMax * Math.abs(s));
      const brightness = cfg.bMin + cfg.bMax * s;
      const c = new THREE.Color(COLOR_HEX[colorTypes[i]] || 0xffffff);
      colors[i * 3] = c.r * brightness;
      colors[i * 3 + 1] = c.g * brightness;
      colors[i * 3 + 2] = c.b * brightness;
    }
  } else if (targetState === "HEART") {
    group.rotation.y = 0;
    const beat = 1 + Math.abs(Math.sin(time * 3)) * 0.15;
    group.scale.set(beat, beat, beat);
    for (let i = 0; i < count; i++) {
      colors[i * 3] = colors[i * 3 + 1] = colors[i * 3 + 2] = 1;
      sizes[i] = i % 3 === 0 ? baseSize : 0;
    }
  } else {
    group.scale.set(1, 1, 1);
    group.rotation.x += (orbitPitch - group.rotation.x) * 0.12;
    group.rotation.y += (orbitYaw - group.rotation.y) * 0.12;
    for (let i = 0; i < count; i++) {
      sizes[i] = baseSize;
      const brightness =
        type === "gold" || type === "red"
          ? 0.8 + 0.5 * Math.sin(time * 12 + phases[i])
          : 1;
      colors[i * 3] *= brightness;
      colors[i * 3 + 1] *= brightness;
      colors[i * 3 + 2] *= brightness;
    }
  }
  group.geometry.attributes.color.needsUpdate =
    group.geometry.attributes.size.needsUpdate = true;
  // --- Logic Nhấp nháy (Blink) dùng chung cho cả TREE và EXPLODE ---
  for (let i = 0; i < count; i++) {
    const cfg = PULSE_CONFIG[colorTypes[i]] || {
      freq: 4,
      bMin: 0.85,
      bMax: 0.15,
      sMin: 1,
      sMax: 0,
    };

    // Tính toán hiệu ứng nháy dựa trên cấu hình PULSE_CONFIG
    const s = Math.sin(time * cfg.freq + phases[i]);

    // Cập nhật kích thước hạt
    sizes[i] = baseSize * (cfg.sMin + cfg.sMax * Math.abs(s));

    // Cập nhật độ sáng màu sắc
    const brightness = cfg.bMin + cfg.bMax * s;
    const c = new THREE.Color(COLOR_HEX[colorTypes[i]] || 0xffffff);

    colors[i * 3] = c.r * brightness;
    colors[i * 3 + 1] = c.g * brightness;
    colors[i * 3 + 2] = c.b * brightness;
  }
}

// ==========================================
// Animation Loop
// ==========================================
function animate() {
  requestAnimationFrame(animate);
  const time = Date.now() * 0.001;

  // Update orbit from hand movement
  orbitYaw += (handX - prevHandX) * Math.PI * 3;
  orbitPitch += (handY - prevHandY) * Math.PI * 1.8;
  orbitPitch = Math.max(-Math.PI * 0.45, Math.min(Math.PI * 0.45, orbitPitch));
  orbitYaw *= 0.995;
  orbitPitch *= 0.995;
  prevHandX = handX;
  prevHandY = handY;

  // Update trunk
  if (trunkGroup) {
    trunkGroup.rotation.y += (orbitYaw - trunkGroup.rotation.y) * 0.08;
    trunkGroup.rotation.x += (orbitPitch - trunkGroup.rotation.x) * 0.03;

    const [instSolid, instGlow] = trunkGroup.children.filter(
      (c) => c.isInstancedMesh
    );
    const {
      basePositions,
      explodePositions,
      currentPositions,
      baseHeights,
      baseRotY,
    } = trunkGroup.userData;
    if (instSolid && basePositions) {
      const lerpT = state === "EXPLODE" ? 0.12 : 0.08;
      for (let i = 0; i < basePositions.length; i++) {
        currentPositions[i].lerp(
          state === "EXPLODE" ? explodePositions[i] : basePositions[i],
          lerpT
        );
        const h = baseHeights[i] * (state === "EXPLODE" ? 0.6 : 1);
        instanceDummy.position.copy(currentPositions[i]);
        instanceDummy.rotation.set(0, baseRotY[i], 0);
        instanceDummy.scale.set(0.28, h, 0.28);
        instanceDummy.updateMatrix();
        instSolid.setMatrixAt(i, instanceDummy.matrix);
        instanceDummy.scale.set(0.42, h * 1.35, 0.42);
        instanceDummy.updateMatrix();
        instGlow?.setMatrixAt(i, instanceDummy.matrix);
      }
      instSolid.instanceMatrix.needsUpdate = true;
      if (instGlow) instGlow.instanceMatrix.needsUpdate = true;
    }
  }

  // Update particle groups
  groups.forEach(
    (g) => g.points && updateParticleGroup(g.points, g.type, state, 0.08, time)
  );

  // Update star
  if (starContainer) {
    if (state !== prevState) {
      if (state === "EXPLODE") {
        const u = Math.random(),
          v = Math.random();
        const phi = Math.acos(2 * v - 1),
          lam = 2 * Math.PI * u;
        const rad = CONFIG.explodeRadius * (1 + Math.random() * 0.6);
        starContainer.userData.explodeLocalOffset = new THREE.Vector3(
          rad * Math.sin(phi) * Math.cos(lam),
          rad * Math.cos(phi),
          rad * Math.sin(phi) * Math.sin(lam)
        );
      } else if (state === "HEART") {
        const dir = new THREE.Vector3();
        camera.getWorldDirection(dir);
        starContainer.userData.heartTargetWorld = camera.position
          .clone()
          .add(dir.multiplyScalar(28));
      }
    }

    let targetPos = starContainer.position.clone();
    // apply optional X offset (used to compensate scene shift)
    const offsetX = starContainer.userData?.offsetX || 0;
    if (state === "TREE") {
      const apex = new THREE.Vector3(0, CONFIG.treeHeight / 2 + 2.5, 0);
      trunkGroup?.localToWorld(apex);
      targetPos.copy(apex);
    } else if (
      state === "EXPLODE" &&
      starContainer.userData.explodeLocalOffset
    ) {
      const o = starContainer.userData.explodeLocalOffset;
      const cosY = Math.cos(orbitYaw),
        sinY = Math.sin(orbitYaw);
      const x1 = o.x * cosY + o.z * sinY,
        z1 = -o.x * sinY + o.z * cosY;
      const cosP = Math.cos(orbitPitch),
        sinP = Math.sin(orbitPitch);
      targetPos.set(x1, o.y * cosP - z1 * sinP, o.y * sinP + z1 * cosP);
    } else if (state === "HEART" && starContainer.userData.heartTargetWorld) {
      targetPos.copy(starContainer.userData.heartTargetWorld);
    }
    // apply offset in world space (simple translation)
    if (offsetX) targetPos.x += offsetX;

    starContainer.position.lerp(targetPos, state === "EXPLODE" ? 0.12 : 0.08);
    state === "TREE"
      ? starContainer.lookAt(camera.position)
      : starContainer.rotation.set(0, 0, 0);
    starContainer.visible = state !== "PHOTO";

    const glowPulse =
      state === "TREE"
        ? 0.35 + 0.18 * Math.abs(Math.sin(time * 3.5))
        : state === "EXPLODE"
        ? 0.3
        : 0;
    if (starGlowMesh?.material) starGlowMesh.material.opacity = glowPulse;
    if (starMesh?.material) {
      starMesh.material.emissiveIntensity =
        state === "TREE"
          ? 1 + 0.7 * Math.abs(Math.sin(time * 3.5))
          : state === "HEART"
          ? 1.6
          : 0.6;
    }
  }

  // State-based visibility
  if (state === "TREE") {
    titleMesh &&
      (titleMesh.visible = true) &&
      titleMesh.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
    loveMesh && (loveMesh.visible = false);
    photoMeshes.forEach((m) => {
      m.scale.lerp(new THREE.Vector3(0, 0, 0), 0.1);
      m.visible = false;
    });
  } else if (state === "HEART") {
    titleMesh && (titleMesh.visible = false);
    starContainer && (starContainer.visible = false);
    loveMesh &&
      (loveMesh.visible = true) &&
      loveMesh.scale.set(
        1 + Math.abs(Math.sin(time * 3)) * 0.1,
        1 + Math.abs(Math.sin(time * 3)) * 0.1,
        1
      );
    photoMeshes.forEach((m) => (m.visible = false));
  } else if (state === "EXPLODE") {
    titleMesh && (titleMesh.visible = false);
    loveMesh && (loveMesh.visible = false);
    const goldGroup = groups.find((g) => g.type === "gold");
    const baseAngle = goldGroup
      ? 0.2 * goldGroup.points.rotation.y + 0.8 * orbitYaw
      : orbitYaw;
    let bestIdx = 0,
      maxZ = -999;
    photoMeshes.forEach((mesh, i) => {
      mesh.visible = true;
      const angle = baseAngle + i * ((Math.PI * 2) / photoMeshes.length);
      let x = Math.sin(angle) * CONFIG.photoOrbitRadius,
        z = Math.cos(angle) * CONFIG.photoOrbitRadius,
        y = Math.sin(time + i) * 3;
      const cosP = Math.cos(orbitPitch),
        sinP = Math.sin(orbitPitch);
      const z2 = z * cosP - y * sinP,
        y2 = z * sinP + y * cosP;
      mesh.position.lerp(new THREE.Vector3(x, y2, z2), 0.1);
      mesh.rotation.set(-orbitPitch, -angle, 0);
      if (z2 > maxZ) {
        maxZ = z2;
        bestIdx = i;
      }
      mesh.scale.lerp(
        new THREE.Vector3(
          z2 > 5 ? 1 + (z2 / CONFIG.photoOrbitRadius) * 0.8 : 0.6,
          z2 > 5 ? 1 + (z2 / CONFIG.photoOrbitRadius) * 0.8 : 0.6,
          z2 > 5 ? 1 + (z2 / CONFIG.photoOrbitRadius) * 0.8 : 0.6
        ),
        0.1
      );
    });
    selectedIndex = bestIdx;
  } else if (state === "PHOTO") {
    loveMesh && (loveMesh.visible = false);
    photoMeshes.forEach((m, i) => {
      if (i === selectedIndex) {
        m.position.lerp(new THREE.Vector3(0, 0, 60), 0.1);
        m.scale.lerp(new THREE.Vector3(5, 5, 5), 0.1);
        m.lookAt(camera.position);
        m.rotation.z = 0;
      } else m.scale.lerp(new THREE.Vector3(0, 0, 0), 0.1);
    });
  }

  renderer?.render(scene, camera);
  prevState = state;
}

// ==========================================
// Init & Start
// ==========================================
function init3D() {
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x000000, 0.002);
  camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 100;
  // enable preserveDrawingBuffer so canvas.toBlob/capture works reliably
  renderer = new THREE.WebGLRenderer({
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  document.getElementById("canvas-container").appendChild(renderer.domElement);
  // shift whole scene slightly left so we can make room on the right for a larger camera preview
  scene.position.x = -8;
  createGroupsFromConfig();
  createTreeTrunk();
  createDecorations();
  // load photos then create photo meshes and start animation
  loadPhotoTextures(() => {
    createPhotos();
    animate();
  });
}

function startSystem() {
  document.getElementById("btnStart")?.style &&
    (document.getElementById("btnStart").style.display = "none");
  init3D();

  const video = document.getElementsByClassName("input_video")[0];
  const preview = document.getElementById("camera-preview");
  // enlarge preview display so user can see camera feed better
  if (preview) {
    preview.style.width = "240px";
    preview.style.height = "180px";
    // set internal drawing buffer to match display
    preview.width = 240;
    preview.height = 180;
  }
  // ensure canvas internal drawing buffer matches displayed size
  if (preview) {
    // prefer clientWidth/clientHeight set by CSS, fallback to 120x90
    preview.width = preview.clientWidth || preview.width || 120;
    preview.height = preview.clientHeight || preview.height || 90;
  }
  const ctx = preview?.getContext("2d");

  const hands = new Hands({
    locateFile: (f) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${f}`,
  });
  hands.setOptions({
    maxNumHands: 2,
    modelComplexity: 1,
    minDetectionConfidence: 0.5,
    minTrackingConfidence: 0.5,
  });

  hands.onResults((results) => {
    if (ctx && preview) {
      ctx.clearRect(0, 0, preview.width, preview.height);
      if (results.image)
        ctx.drawImage(results.image, 0, 0, preview.width, preview.height);
    }

    if (results.multiHandLandmarks?.length === 2) {
      const [h1, h2] = results.multiHandLandmarks;
      if (
        Math.hypot(h1[8].x - h2[8].x, h1[8].y - h2[8].y) < 0.15 &&
        Math.hypot(h1[4].x - h2[4].x, h1[4].y - h2[4].y) < 0.15
      ) {
        state = "HEART";
        return;
      }
    }

    if (results.multiHandLandmarks?.length > 0) {
      const lm = results.multiHandLandmarks[0];
      // Invert horizontal axis so moving the hand right makes the scene rotate right
      handX = 1 - lm[9].x;
      // Invert vertical axis so moving the hand up tilts the scene up
      handY = 1 - lm[9].y;

      const avgDist =
        [8, 12, 16, 20].reduce(
          (s, i) => s + Math.hypot(lm[i].x - lm[0].x, lm[i].y - lm[0].y),
          0
        ) / 4;

      // pinch between thumb tip (4) and index tip (8)
      const pinch = Math.hypot(lm[4].x - lm[8].x, lm[4].y - lm[8].y);

      // detect two-hand cheek gesture: both hands present and both index tips near mouth area
      let twoHandCheek = false;
      if (results.multiHandLandmarks?.length === 2) {
        const [h1, h2] = results.multiHandLandmarks;
        const idx1 = h1[8],
          idx2 = h2[8];
        // vertical region roughly where mouth is expected in camera space
        const yOK =
          idx1.y > 0.38 && idx1.y < 0.78 && idx2.y > 0.38 && idx2.y < 0.78;
        // ensure they are on opposite sides of center (left/right cheeks)
        const sidesOK =
          (idx1.x < 0.5 && idx2.x > 0.5) || (idx2.x < 0.5 && idx1.x > 0.5);
        twoHandCheek = yOK && sidesOK;
      }

      // state priority: TREE (closed/near) > PHOTO (pinch to view) > EXPLODE
      if (avgDist < 0.25) {
        state = "TREE";
      } else if (pinch < 0.05) {
        // pinch means view photo
        state = "PHOTO";
      } else {
        state = "EXPLODE";
      }

      // Start/cancel capture only with two-hand cheek gesture; do NOT trigger during EXPLODE
      if (twoHandCheek && state !== "EXPLODE") startCaptureCountdown();
      else cancelCaptureCountdown();
    } else {
      state = "TREE";
      cancelCaptureCountdown();
    }
  });

  new Camera(video, {
    onFrame: async () => await hands.send({ image: video }),
    width: 320,
    height: 240,
  }).start();

  // start background music (user already initiated via START button)
  try {
    bgMusic.volume = 0.6;
    bgMusic.play().catch(() => {});
  } catch (e) {
    // ignore play errors (browser autoplay policies)
  }
}

window.addEventListener("resize", () => {
  if (camera) {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
});

window.applySettings = window.setParticleCounts = (settings) => {
  if (settings)
    ["green", "gold", "red", "blue", "purple", "gift"].forEach(
      (k) =>
        settings[k + "Count"] !== undefined &&
        (CONFIG[k + "Count"] = parseInt(settings[k + "Count"]) || 0)
    );
  scene && createGroupsFromConfig();
};
window.startSystem = startSystem;

// ==============================
// SCREENSHOT CAPTURE
// ==============================
function doCapture() {
  try {
    const mainCanvas = renderer?.domElement;
    if (!mainCanvas) return;

    // create an offscreen canvas matching the renderer buffer size
    const out = document.createElement("canvas");
    out.width = mainCanvas.width;
    out.height = mainCanvas.height;
    const ctx = out.getContext("2d");

    // draw main WebGL canvas
    ctx.drawImage(mainCanvas, 0, 0, out.width, out.height);

    // draw camera preview onto the composite (top-right corner with margin), scaled-up for clarity
    const preview = document.getElementById("camera-preview");
    if (preview) {
      // source preview size
      const pvW = preview.width || preview.clientWidth || 120;
      const pvH = preview.height || preview.clientHeight || 90;

      // prefer scaling preview up for capture, but cap to a portion of the output
      const desiredScale = 2; // increase preview size in the capture
      let destW = Math.round(pvW * desiredScale);
      let destH = Math.round(pvH * desiredScale);
      const maxFraction = 0.36; // don't occupy more than ~36% of capture width
      const maxW = Math.round(out.width * maxFraction);
      if (destW > maxW) {
        const scale = maxW / destW;
        destW = Math.round(destW * scale);
        destH = Math.round(destH * scale);
      }

      const margin = 22;
      const dx = Math.max(margin, out.width - destW - margin);
      const dy = margin;

      try {
        // improve scaling quality
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        // draw a semi-opaque panel behind preview for contrast
        ctx.fillStyle = "rgba(0,0,0,0.45)";
        const pad = 8;
        ctx.fillRect(dx - pad, dy - pad, destW + pad * 2, destH + pad * 2);

        // draw the preview scaled
        ctx.drawImage(preview, 0, 0, pvW, pvH, dx, dy, destW, destH);

        // prominent frame
        ctx.strokeStyle = "rgba(255,255,255,0.95)";
        ctx.lineWidth = Math.max(4, Math.round(destW * 0.03));
        ctx.strokeRect(dx - 2, dy - 2, destW + 4, destH + 4);
      } catch (e) {
        // preview may be tainted or not ready; ignore
      }
    }

    out.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const ts = new Date().toISOString().replace(/[:.]/g, "-");
      a.download = `mr_chup_${ts}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    });
  } catch (e) {
    console.error("Capture failed", e);
  } finally {
    capturePending = false;
  }
}

// Integrate with hands.onResults: when state === 'PHOTO' start countdown, otherwise cancel
