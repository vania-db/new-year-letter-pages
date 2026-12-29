import * as THREE from './three.module.js';

try {
  const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('sky'), alpha: true });
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(0, 1, 1, 0, -10, 10);
  const names = ['balloons', 'glasses', 'gifts', 'champagne', 'bow', 'clock', 'hats', 'candles', 'streamers'];
  const sprites = names.map(name => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true }));
    s.visible = false;
    new THREE.TextureLoader().load(`assets/3d/${name}-3d.png`, tex => {
      tex.colorSpace = THREE.SRGBColorSpace;
      s.material.map = tex;
      s.material.needsUpdate = true;
      s.userData.ok = true;
    });
    scene.add(s);
    return s;
  });

  const N = 4 * 60, pos = new Float32Array(N * 3), confetti = new Float32Array(80 * 3);
  const points = (array, size, color) => {
    const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(array, 3));
    const p = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true }));
    scene.add(p);
    return p;
  };
  const fire = points(pos, 4, 0x8a6417), rain = points(confetti, 6, 0xb98d35);

  let w, h;
  const resize = () => {
    w = innerWidth; h = innerHeight;
    renderer.setSize(w, h, false);
    cam.right = w; cam.top = h; cam.updateProjectionMatrix();
  };
  addEventListener('resize', resize);
  resize();

  renderer.setAnimationLoop(ms => {
    // Si la pestaña está oculta, evitamos trabajo innecesario de GPU
    if (document.hidden) return;
    const calm = document.documentElement.classList.contains('calm'), t = calm ? 0 : ms;
    sprites.forEach((s, i) => {
      s.visible = !!s.userData.ok && w > 900;
      const size = Math.min(110, w * .08);
      s.scale.set(size, size, 1);
      s.position.set(w * (i % 2 ? .93 : .07), h * (.1 + Math.floor(i / 2) * .19) + Math.sin(t / 900 + i) * 10, 0);
    });
    fire.visible = rain.visible = !calm;
    for (let i = 0; i < N; i++) {
      const b = Math.floor(i / 60), p = (t / 3200 + b / 4) % 1, a = i * .105, r = p * (60 + (i % 3) * 30);
      pos.set([w * [.18, .82, .28, .72][b] + Math.cos(a) * r, h * [.75, .8, .3, .25][b] + Math.sin(a) * r - p * p * 40, 0], i * 3);
    }
    for (let i = 0; i < 80; i++) confetti.set([(i * 97) % w + Math.sin(t / 700 + i) * 20, h - ((t / 25 + i * 53) % h), 0], i * 3);
    fire.geometry.attributes.position.needsUpdate = rain.geometry.attributes.position.needsUpdate = true;
    renderer.render(scene, cam);
  });
} catch (e) { console.warn('WebGL no disponible', e); }
