/* Hero 3D: a pupusa turning slowly on a hot comal, with a bowl of curtido
   and steam rising. Built from primitives — no model files to load.
   Falls back to the hero photo if WebGL or the library is unavailable. */
(function () {
  var canvas = document.getElementById("gl");
  var fallback = document.getElementById("heroFallback");
  function fail() {
    if (canvas) canvas.style.display = "none";
    if (fallback) fallback.style.display = "block";
  }
  if (!canvas || typeof THREE === "undefined") { fail(); return; }

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  } catch (e) { fail(); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 3.4, 6.4);
  camera.lookAt(0, 0.1, 0);

  scene.add(new THREE.HemisphereLight(0xffe9c4, 0x38220f, 0.75));
  var key = new THREE.DirectionalLight(0xfff0d8, 1.15);
  key.position.set(3.5, 6, 2.5);
  scene.add(key);
  var ember = new THREE.PointLight(0xff8a3c, 0.55, 12);
  ember.position.set(-3, 0.8, 2.5);
  scene.add(ember);

  var group = new THREE.Group();
  scene.add(group);

  /* --- masa texture: warm corn colour with toasted comal spots --- */
  function masaTexture() {
    var c = document.createElement("canvas"); c.width = c.height = 512;
    var x = c.getContext("2d");
    x.fillStyle = "#eccf97"; x.fillRect(0, 0, 512, 512);
    var spots = ["rgba(198,138,62,0.35)", "rgba(176,110,44,0.30)", "rgba(150,88,32,0.28)", "rgba(120,66,22,0.22)"];
    for (var i = 0; i < 90; i++) {
      var r = 8 + Math.random() * 42;
      var g = x.createRadialGradient(0, 0, 0, 0, 0, r);
      var col = spots[i % spots.length];
      g.addColorStop(0, col); g.addColorStop(1, "rgba(0,0,0,0)");
      x.save();
      x.translate(Math.random() * 512, Math.random() * 512);
      x.fillStyle = g;
      x.fillRect(-r, -r, r * 2, r * 2);
      x.restore();
    }
    for (var j = 0; j < 2600; j++) {
      x.fillStyle = "rgba(120,84,40," + (Math.random() * 0.08) + ")";
      x.fillRect(Math.random() * 512, Math.random() * 512, 1.6, 1.6);
    }
    var t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding;
    return t;
  }

  /* --- curtido texture: shredded cabbage, carrot and onion --- */
  function curtidoTexture() {
    var c = document.createElement("canvas"); c.width = c.height = 256;
    var x = c.getContext("2d");
    x.fillStyle = "#d9cf9e"; x.fillRect(0, 0, 256, 256);
    var cols = ["#e8e2bc", "#f2f0d8", "#e8933a", "#d9752b", "#b0568f", "#7fae4c"];
    for (var i = 0; i < 420; i++) {
      x.strokeStyle = cols[i % cols.length];
      x.lineWidth = 2 + Math.random() * 2;
      x.beginPath();
      var px = Math.random() * 256, py = Math.random() * 256;
      x.moveTo(px, py);
      x.lineTo(px + (Math.random() - 0.5) * 26, py + (Math.random() - 0.5) * 10);
      x.stroke();
    }
    var t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding;
    return t;
  }

  /* --- the comal: a wide, dark cast-iron griddle --- */
  var iron = new THREE.MeshStandardMaterial({ color: 0x211d1a, roughness: 0.55, metalness: 0.45 });
  var comal = new THREE.Mesh(new THREE.CylinderGeometry(2.45, 2.3, 0.16, 56), iron);
  comal.position.y = -0.32;
  group.add(comal);
  var rim = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.045, 12, 64), iron);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = -0.24;
  group.add(rim);

  /* --- the pupusa: a plump lathe-turned disc of masa --- */
  var profile = [
    new THREE.Vector2(0.0, -0.10),
    new THREE.Vector2(0.9, -0.10),
    new THREE.Vector2(1.42, -0.07),
    new THREE.Vector2(1.58, 0.02),
    new THREE.Vector2(1.55, 0.10),
    new THREE.Vector2(1.30, 0.17),
    new THREE.Vector2(0.7, 0.21),
    new THREE.Vector2(0.0, 0.22)
  ];
  var masaMat = new THREE.MeshStandardMaterial({ map: masaTexture(), roughness: 0.9, metalness: 0.0 });
  var pupusa = new THREE.Mesh(new THREE.LatheGeometry(profile, 48), masaMat);
  pupusa.position.y = -0.14;
  group.add(pupusa);

  /* a second pupusa resting behind, mid-flip angle */
  var pupusa2 = new THREE.Mesh(new THREE.LatheGeometry(profile, 40), masaMat);
  pupusa2.scale.setScalar(0.82);
  pupusa2.position.set(-1.35, -0.16, -0.95);
  pupusa2.rotation.y = 1.2;
  group.add(pupusa2);

  /* --- curtido bowl --- */
  var bowlProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.34, 0.0),
    new THREE.Vector2(0.52, 0.10),
    new THREE.Vector2(0.60, 0.30),
    new THREE.Vector2(0.58, 0.34)
  ];
  var bowl = new THREE.Mesh(
    new THREE.LatheGeometry(bowlProfile, 36),
    new THREE.MeshStandardMaterial({ color: 0xf3ead6, roughness: 0.35, metalness: 0.05, side: THREE.DoubleSide })
  );
  bowl.position.set(1.55, -0.24, 0.75);
  group.add(bowl);
  var curtido = new THREE.Mesh(
    new THREE.CircleGeometry(0.52, 28),
    new THREE.MeshStandardMaterial({ map: curtidoTexture(), roughness: 1 })
  );
  curtido.rotation.x = -Math.PI / 2;
  curtido.position.set(1.55, 0.06, 0.75);
  group.add(curtido);

  /* --- steam: soft sprites drifting up and fading --- */
  function steamSprite() {
    var c = document.createElement("canvas"); c.width = c.height = 64;
    var x = c.getContext("2d");
    var g = x.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, "rgba(255,246,230,0.55)");
    g.addColorStop(1, "rgba(255,246,230,0)");
    x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }
  var steamCount = 42;
  var sPos = new Float32Array(steamCount * 3);
  var sSeed = [];
  for (var i = 0; i < steamCount; i++) {
    sSeed.push({ a: Math.random() * Math.PI * 2, r: 0.3 + Math.random() * 1.1, h: Math.random(), sp: 0.10 + Math.random() * 0.14 });
  }
  var sGeo = new THREE.BufferGeometry();
  sGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
  var steam = new THREE.Points(sGeo, new THREE.PointsMaterial({
    map: steamSprite(), size: 0.7, transparent: true, opacity: 0.34,
    depthWrite: false, color: 0xfff2dd
  }));
  scene.add(steam);

  /* --- sizing --- */
  function resize() {
    var w = canvas.clientWidth || canvas.parentElement.clientWidth;
    var h = canvas.clientHeight || canvas.parentElement.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  /* --- interaction: drag turns the comal; base spin is one direction only --- */
  var dragging = false, lastX = 0, velocity = 0, tiltX = 0, tiltTarget = 0;
  function down(x) { dragging = true; lastX = x; }
  function move(x) {
    if (!dragging) return;
    var dx = x - lastX; lastX = x;
    velocity = dx * 0.005;
    group.rotation.y += velocity;
  }
  function up() { dragging = false; }
  canvas.addEventListener("pointerdown", function (e) { down(e.clientX); });
  window.addEventListener("pointermove", function (e) { move(e.clientX); });
  window.addEventListener("pointerup", up);
  canvas.addEventListener("pointermove", function (e) {
    var r = canvas.getBoundingClientRect();
    tiltTarget = ((e.clientX - r.left) / r.width - 0.5) * 0.14;
  });

  /* --- run only while the hero is on screen --- */
  var visible = true;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }, { threshold: 0.05 }).observe(canvas);
  }
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var clock = new THREE.Clock();

  function tick() {
    requestAnimationFrame(tick);
    if (!visible || document.hidden) return;
    var t = clock.getElapsedTime();
    if (!reduceMotion) {
      if (!dragging) {
        group.rotation.y += 0.0035 + velocity;
        velocity *= 0.95;
      }
      tiltX += (tiltTarget - tiltX) * 0.05;
      group.rotation.x = tiltX * 0.4;
      pupusa.position.y = -0.14 + Math.sin(t * 1.4) * 0.012;
    }
    for (var i = 0; i < steamCount; i++) {
      var s = sSeed[i];
      s.h += 0.0035 * (0.6 + s.sp * 3);
      if (s.h > 1) s.h = 0;
      var y = 0.25 + s.h * 1.9;
      var drift = Math.sin(t * 0.9 + s.a) * 0.12 * s.h;
      sPos[i * 3] = Math.cos(s.a) * s.r * (1 + s.h * 0.5) + drift;
      sPos[i * 3 + 1] = y;
      sPos[i * 3 + 2] = Math.sin(s.a) * s.r * (1 + s.h * 0.5);
    }
    sGeo.attributes.position.needsUpdate = true;
    renderer.render(scene, camera);
  }
  tick();
})();
