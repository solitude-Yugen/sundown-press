import './catalogue.css';

export const THEMES = [
  { name: 'Royal Emerald', note: 'A regal beginning', paper: '#123d31', dark: '#08271f', foil: '#e8c47d', background: '#0b251c', event: 'A Royal Evening', date: 'SATURDAY · 14 DECEMBER', detail: 'THE JAIPUR PALACE' },
  { name: 'Marigold Haldi', note: 'A golden celebration', paper: '#9b5817', dark: '#63330e', foil: '#f0ca81', background: '#3d2208', event: 'The Haldi', date: 'FRIDAY · 13 DECEMBER', detail: 'AN AFTERNOON OF JOY' },
  { name: 'Midnight Reception', note: 'An evening to remember', paper: '#24202c', dark: '#15121d', foil: '#e5aeac', background: '#12101a', event: 'Under the Stars', date: 'SUNDAY · 15 DECEMBER', detail: 'THE RECEPTION' },
];

const host = document.getElementById('catalogue-root');
const THREE = window.THREE;
const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;

if (host && THREE && gsap && ScrollTrigger) {
  try {
    mountExperience();
  } catch (error) {
    console.error('Invitation scene could not start', error);
    showFallback();
  }
} else if (host) {
  showFallback();
}

function showFallback() {
  host.innerHTML = '<section id="hero" class="invitation-experience invitation-fallback-visible"><div class="invitation-fallback"><h1>Sundown Press</h1><p>Invitations, made personal.</p><a href="invites.html">Explore invitations</a></div></section>';
}

function canvasTexture(width, height, paint) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  paint(ctx, width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.encoding = THREE.sRGBEncoding;
  texture.anisotropy = 4;
  return texture;
}

function ornament(ctx, x, y, scale, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.beginPath();
    ctx.ellipse(0, -22, 9, 24, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function makePaper(theme, kind) {
  const w = 768, h = 1050;
  return canvasTexture(w, h, (ctx) => {
    const gradient = ctx.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, theme.paper);
    gradient.addColorStop(.55, theme.dark);
    gradient.addColorStop(1, theme.paper);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);
    let seed = 31241;
    for (let i = 0; i < 4500; i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const x = seed % w;
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const y = seed % h;
      ctx.fillStyle = i % 3 ? '#ffffff0b' : '#00000012';
      ctx.fillRect(x, y, 2, 2);
    }
    ctx.strokeStyle = theme.foil + 'a8';
    ctx.lineWidth = 3;
    ctx.strokeRect(32, 32, w - 64, h - 64);
    ctx.lineWidth = 1;
    ctx.strokeRect(45, 45, w - 90, h - 90);
    if (kind === 'envelope') {
      ctx.beginPath();
      ctx.moveTo(38, 80); ctx.lineTo(w / 2, h * .56); ctx.lineTo(w - 38, 80);
      ctx.moveTo(38, h - 60); ctx.lineTo(w / 2, h * .56); ctx.lineTo(w - 38, h - 60);
      ctx.stroke();
      ornament(ctx, w / 2, h * .56, 1.2, theme.foil + 'b0');
    } else {
      ornament(ctx, w / 2, 175, kind === 'insert' ? 1.1 : 1.6, theme.foil + 'b0');
      ornament(ctx, w / 2, h - 144, .8, theme.foil + '8a');
      for (const side of [0, 1]) {
        const x = side ? w - 78 : 78;
        ornament(ctx, x, h * .34, .65, theme.foil + '75');
        ornament(ctx, x, h * .67, .65, theme.foil + '75');
      }
      if (kind === 'insert') {
        ctx.fillStyle = theme.foil;
        ctx.textAlign = 'center';
        ctx.font = 'italic 70px Georgia';
        ctx.fillText('Together, always', w / 2, h * .47);
        ctx.font = '28px Georgia';
        ctx.fillText('AN EVENING OF MUSIC, FOOD & MEMORIES', w / 2, h * .57);
        ctx.fillText('KINDLY RSVP BY 01 DECEMBER', w / 2, h * .64);
      }
    }
  });
}

function makeFoil(theme) {
  return canvasTexture(768, 1050, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.font = '24px Georgia';
    ctx.fillText('SUNDOWN PRESS PRESENTS', w / 2, 310);
    ctx.font = 'italic 84px Georgia';
    const words = theme.event.split(' ');
    if (words.length > 2) {
      ctx.fillText(words.slice(0, -1).join(' '), w / 2, 470);
      ctx.fillText(words.at(-1), w / 2, 570);
    } else {
      ctx.fillText(theme.event, w / 2, 510);
    }
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(205, 620); ctx.lineTo(563, 620); ctx.stroke();
    ctx.font = '26px Georgia';
    ctx.fillText(theme.date, w / 2, 690);
    ctx.font = '23px Georgia';
    ctx.fillText(theme.detail, w / 2, 753);
    ctx.font = 'italic 22px Georgia';
    ctx.fillText('You are invited', w / 2, 813);
  });
}

function makeVellum(theme) {
  return canvasTexture(768, 1050, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = theme.foil + 'bc';
    ctx.lineWidth = 4;
    ctx.strokeRect(45, 45, w - 90, h - 90);
    ctx.lineWidth = 2;
    ctx.strokeRect(61, 61, w - 122, h - 122);
    for (const x of [85, w - 85]) for (const y of [90, h - 90]) ornament(ctx, x, y, .7, theme.foil + 'a0');
    ctx.fillStyle = theme.foil + 'cf';
    ctx.textAlign = 'center';
    ctx.font = 'italic 35px Georgia';
    ctx.fillText('a moment to remember', w / 2, 110);
  });
}

function environment(renderer) {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 512, 256);
  gradient.addColorStop(0, '#ece3cf');
  gradient.addColorStop(.28, '#3f454a');
  gradient.addColorStop(.52, '#ffffff');
  gradient.addColorStop(.68, '#434b57');
  gradient.addColorStop(1, '#d9c4a5');
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = '#fff'; ctx.fillRect(64, 40, 90, 45); ctx.fillRect(362, 55, 78, 105);
  const source = new THREE.CanvasTexture(canvas);
  source.mapping = THREE.EquirectangularReflectionMapping;
  const generator = new THREE.PMREMGenerator(renderer);
  const target = generator.fromEquirectangular(source);
  source.dispose();
  generator.dispose();
  return target;
}

function mountExperience() {
  gsap.registerPlugin(ScrollTrigger);
  const photos = ['garden.jpg', 'lantern.jpg', 'velvet.jpg', 'letter.jpg', 'royal-courtyard.jpg', 'confetti.jpg', 'royal-festivity.jpg'];
  const photoTiles = Array.from({ length: 20 }, (_, index) =>
    `<div class="invitation-photo-tile"><img src="${import.meta.env.BASE_URL}images/invites/${photos[index % photos.length]}" alt="" loading="lazy"></div>`
  ).join('');
  host.innerHTML = `<section id="hero" class="invitation-experience" aria-label="Interactive invitation collection">
    <div class="invitation-stage">
      <div class="invitation-photo-grid" aria-hidden="true">${photoTiles}</div>
      <div class="invitation-heading"><span class="invitation-number">01 / 03</span><h1 class="invitation-theme-name">Royal Emerald</h1><p class="invitation-theme-note">A regal beginning</p></div>
      <canvas class="invitation-webgl" aria-label="Three dimensional invitation suite"></canvas>
      <div class="invitation-wash" aria-hidden="true"></div>
      <div class="invitation-hud">
        <p class="invitation-eyebrow">SUNDOWN PRESS / THE INVITATION ATELIER</p>
        <div class="invitation-footer"><span class="invitation-cue">SCROLL TO EXPLORE</span><a href="invites.html">EXPLORE INVITATIONS <span aria-hidden="true">↗</span></a></div>
        <div class="invitation-dots" aria-label="Collection progress"><span class="is-active"></span><span></span><span></span></div>
      </div>
      <div class="invitation-callouts" aria-hidden="true">
        <span class="invitation-callout">Wax Seal</span><span class="invitation-callout">Frosted Vellum</span><span class="invitation-callout">Foil Cardstock</span><span class="invitation-callout">RSVP Insert</span><span class="invitation-callout">Envelope</span>
      </div>
    </div>
  </section>`;
  const section = host.querySelector('#hero');
  const stage = section.querySelector('.invitation-stage');
  const canvas = section.querySelector('canvas');
  const title = section.querySelector('.invitation-theme-name');
  const note = section.querySelector('.invitation-theme-note');
  const number = section.querySelector('.invitation-number');
  const dots = [...section.querySelectorAll('.invitation-dots span')];
  const callouts = [...section.querySelectorAll('.invitation-callout')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(stage.clientWidth, stage.clientHeight, false);
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.24;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, stage.clientWidth / stage.clientHeight, .1, 60);
  camera.position.z = 8.6;
  const envTarget = environment(renderer);
  scene.environment = envTarget.texture;
  scene.add(new THREE.AmbientLight(0xe6d5bd, .7));
  const key = new THREE.DirectionalLight(0xffdcad, 2.2);
  key.position.set(-3, 4, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0x96b8d5, 1.7);
  rim.position.set(4, 2, -4); scene.add(rim);

  const hover = new THREE.Group();
  scene.add(hover);
  const suite = new THREE.Group();
  hover.add(suite);
  const textureSets = THEMES.map(theme => ({
    core: makePaper(theme, 'core'), insert: makePaper(theme, 'insert'),
    envelope: makePaper(theme, 'envelope'), foil: makeFoil(theme), vellum: makeVellum(theme),
  }));
  const edge = new THREE.MeshStandardMaterial({ color: 0xc2a980, metalness: .6, roughness: .32, envMapIntensity: 1.1 });
  const layers = [];
  const assembled = [.15, .09, .02, -.08, -.15];
  const addLayer = (mesh, index) => {
    const group = new THREE.Group();
    group.position.z = assembled[index];
    group.add(mesh);
    suite.add(group);
    layers.push(group);
    return group;
  };
  const faceMaterial = map => new THREE.MeshPhysicalMaterial({ map, roughness: .64, metalness: .06, clearcoat: .2, envMapIntensity: .7 });
  const foilMaterial = map => new THREE.MeshStandardMaterial({ map, color: THEMES[0].foil, metalness: .85, roughness: .2, transparent: true, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.8 });
  const box = (w, h, depth, map) => new THREE.Mesh(new THREE.BoxGeometry(w, h, depth),
    [edge, edge, edge, edge, faceMaterial(map), faceMaterial(map)]);

  // Layer 1: ribbon and embossed seal.
  const ribbon = new THREE.Mesh(new THREE.BoxGeometry(2.36, .16, .018),
    new THREE.MeshPhysicalMaterial({ color: 0xe8c47d, metalness: .85, roughness: .21, clearcoat: .7, envMapIntensity: 2 }));
  ribbon.position.y = .59;
  const front = addLayer(ribbon, 0);
  const seal = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .075, 64),
    new THREE.MeshPhysicalMaterial({ color: 0x83382d, metalness: .18, roughness: .28, clearcoat: .75 }));
  seal.rotation.x = Math.PI / 2; seal.position.set(0, .59, .071); front.add(seal);
  const emboss = new THREE.Mesh(new THREE.TorusGeometry(.12, .012, 8, 48),
    new THREE.MeshStandardMaterial({ color: 0xf1c887, metalness: .9, roughness: .19, envMapIntensity: 2 }));
  emboss.position.set(0, .59, .113); front.add(emboss);
  const embossCross = new THREE.Mesh(new THREE.BoxGeometry(.13, .012, .008), emboss.material);
  embossCross.position.set(0, .59, .118); embossCross.rotation.z = Math.PI / 4; front.add(embossCross);

  // Layer 2: translucent vellum and its independent filigree.
  const vellum = new THREE.Mesh(new THREE.PlaneGeometry(2.25, 3.09),
    new THREE.MeshPhysicalMaterial({ color: 0xfff5dc, transmission: .7, roughness: .25, thickness: .035, transparent: true, opacity: .55, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.2 }));
  const vellumLayer = addLayer(vellum, 1);
  const filigree = new THREE.Mesh(new THREE.PlaneGeometry(2.25, 3.09), foilMaterial(textureSets[0].vellum));
  filigree.position.z = .008; vellumLayer.add(filigree);

  // Layer 3: textured cardstock plus an actual metallic foil typography plane.
  const core = box(2.36, 3.2, .055, textureSets[0].core);
  const coreLayer = addLayer(core, 2);
  const type = new THREE.Mesh(new THREE.PlaneGeometry(2.34, 3.18), foilMaterial(textureSets[0].foil));
  type.position.z = .031; coreLayer.add(type);

  // Layer 4: itinerary insert; layer 5: outer envelope.
  const insert = box(2.04, 2.77, .035, textureSets[0].insert);
  addLayer(insert, 3);
  const envelope = box(2.53, 3.39, .05, textureSets[0].envelope);
  addLayer(envelope, 4);

  let current = 0;
  function applyTheme(index) {
    if (index === current) return;
    current = index;
    const theme = THEMES[index], maps = textureSets[index];
    core.material[4].map = maps.core; core.material[5].map = maps.core;
    insert.material[4].map = maps.insert; insert.material[5].map = maps.insert;
    envelope.material[4].map = maps.envelope; envelope.material[5].map = maps.envelope;
    type.material.map = maps.foil; filigree.material.map = maps.vellum;
    type.material.color.set(theme.foil); filigree.material.color.set(theme.foil);
    ribbon.material.color.set(theme.foil);
    for (const material of [core.material[4], core.material[5], insert.material[4], insert.material[5], envelope.material[4], envelope.material[5], type.material, filigree.material, ribbon.material]) material.needsUpdate = true;
    title.textContent = theme.name;
    note.textContent = theme.note;
    number.textContent = `0${index + 1} / 03`;
    dots.forEach((dot, dotIndex) => dot.classList.toggle('is-active', dotIndex === index));
    section.style.setProperty('--invitation-accent', theme.foil);
  }
  document.body.style.backgroundColor = THEMES[0].background;
  section.style.setProperty('--invitation-accent', THEMES[0].foil);

  const timeline = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: {
    trigger: section, start: 'top top', end: 'bottom bottom', pin: stage, pinSpacing: false, scrub: .45,
  } });
  const finalZ = [.8, .4, 0, -.4, -.8];
  const finalY = [.75, .38, 0, -.38, -.75];
  const assembledY = [0, 0, 0, 0, 0];
  const moveLayers = (depths, heights, start, duration) => layers.forEach((layer, index) => {
    timeline.to(layer.position, { z: depths[index], y: heights[index], duration }, start);
  });

  // Fix the timeline at one unit so these positions map directly to scroll percentages.
  timeline.to({ position: 0 }, { position: 1, duration: 1 }, 0);

  // Emerald: open, label, close, then flip to Marigold.
  timeline.to(suite.rotation, { y: -.45, x: .25, duration: .095 }, .02);
  moveLayers(finalZ, finalY, .02, .095);
  timeline.to(callouts, { autoAlpha: 1, duration: .04, stagger: .006 }, .075);
  timeline.to(callouts, { autoAlpha: 0, duration: .025 }, .17);
  moveLayers(assembled, assembledY, .18, .05);
  timeline.to(suite.rotation, { y: 0, x: 0, duration: .05 }, .18);
  timeline.to(suite.rotation, { y: Math.PI * 2, duration: .06 }, .23);
  timeline.to(document.body, { backgroundColor: THEMES[1].background, duration: .04 }, .24);

  // Marigold: show its materials and callouts before the second full spin.
  timeline.to(suite.rotation, { y: Math.PI * 2 - .45, x: .25, duration: .075 }, .31);
  moveLayers(finalZ, finalY, .31, .075);
  timeline.to(callouts, { autoAlpha: 1, duration: .04, stagger: .006 }, .35);
  timeline.to(callouts, { autoAlpha: 0, duration: .025 }, .46);
  moveLayers(assembled, assembledY, .47, .05);
  timeline.to(suite.rotation, { y: Math.PI * 2, x: 0, duration: .05 }, .47);
  timeline.to(suite.rotation, { y: Math.PI * 4, duration: .06 }, .52);
  timeline.to(document.body, { backgroundColor: THEMES[2].background, duration: .04 }, .53);

  // Midnight remains open at the end so every layer can be inspected.
  timeline.to(suite.rotation, { y: Math.PI * 4 - .45, x: .25, duration: .1 }, .62);
  moveLayers(finalZ, finalY, .65, .29);
  timeline.to(callouts, { autoAlpha: 1, duration: .09, stagger: .01 }, .77);
  timeline.eventCallback('onUpdate', () => {
    const progress = timeline.progress();
    applyTheme(progress < .26 ? 0 : progress < .55 ? 1 : 2);
  });

  const pointer = { x: 0, y: 0 };
  stage.addEventListener('pointermove', event => {
    const rect = stage.getBoundingClientRect();
    pointer.x = (event.clientX - rect.left) / rect.width * 2 - 1;
    pointer.y = (event.clientY - rect.top) / rect.height * 2 - 1;
  });
  stage.addEventListener('pointerleave', () => { pointer.x = 0; pointer.y = 0; });
  function resize() {
    const width = stage.clientWidth, height = stage.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.z = width < 650 ? 11.5 : 8.6;
    camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize);
  resize();

  const projected = new THREE.Vector3();
  let inView = true;
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    section.dataset.inView = String(inView);
  });
  observer.observe(section);
  const clock = new THREE.Clock();
  function draw() {
    requestAnimationFrame(draw);
    if (!inView) return;
    const paused = reduced.matches || document.body.classList.contains('motion-paused');
    const time = clock.getElapsedTime();
    hover.position.y = paused ? 0 : Math.sin(time * .85) * .045;
    hover.rotation.x += ((paused ? 0 : -pointer.y * .045) - hover.rotation.x) * .065;
    hover.rotation.y += ((paused ? 0 : pointer.x * .065) - hover.rotation.y) * .065;
    scene.updateMatrixWorld(true);
    const rect = stage.getBoundingClientRect();
    layers.forEach((layer, index) => {
      layer.getWorldPosition(projected);
      projected.project(camera);
      const side = index % 2 ? 1 : -1;
      callouts[index].style.left = `calc(${(projected.x * .5 + .5) * 100}% + ${side * (rect.width < 650 ? 55 : 160)}px)`;
      callouts[index].style.top = `${(-projected.y * .5 + .5) * 100}%`;
    });
    renderer.render(scene, camera);
  }
  draw();
  ScrollTrigger.refresh();
}
