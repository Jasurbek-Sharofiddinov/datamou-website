// Hero scene: scattered data points flow together into a 3D bar chart.
// Loaded lazily by script.js only when WebGL is available and the device can take it.
import * as THREE from './vendor/three-0.169.0/three.module.min.js';

const VALUES = [455, 470, 462, 481, 479, 412]; // example monthly revenue, mln soʻm
const FOCUS = 5;

const clamp01 = v => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = v => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);

// Deterministic pseudo-random so the scene looks the same on every load.
let seed = 7;
const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
};

function glowTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, 'rgba(255,255,255,1)');
    grd.addColorStop(0.35, 'rgba(255,255,255,0.35)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

export function startScene(host, { lite = false, translate = key => key } = {}) {
    const canvas = document.createElement('canvas');
    canvas.className = 'scene-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    host.appendChild(canvas);

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: !lite, alpha: true, powerPreference: 'low-power' });
    } catch (e) {
        canvas.remove();
        host.dataset.scene = 'static';
        host.dataset.reason = 'no-webgl';
        return null;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    const group = new THREE.Group();
    scene.add(group);

    // --- Target layout: each bar is a stack of small cubes -------------------
    const n = lite ? 3 : 4; // cubes per side of a bar's footprint
    const hMax = lite ? 12 : 17; // cubes in the tallest bar
    const cell = lite ? 0.36 : 0.27;
    const pitch = n * cell + (lite ? 0.62 : 0.6);
    const MAX_BARS = 6;
    // A layout is one chart: cube targets plus where its highlighted bar is.
    function layout(values, focus) {
        values = values.slice(0, MAX_BARS);
        const max = Math.max(...values);
        const targets = [];
        values.forEach((v, b) => {
            const h = Math.max(1, Math.round((v / max) * hMax));
            const x0 = (b - (values.length - 1) / 2) * pitch;
            for (let y = 0; y < h; y++)
                for (let ix = 0; ix < n; ix++)
                    for (let iz = 0; iz < n; iz++)
                        targets.push({ x: x0 + (ix - (n - 1) / 2) * cell, y: y * cell + cell / 2, z: (iz - (n - 1) / 2) * cell, bar: b, level: y / hMax });
        });
        const tops = values.map(v => Math.max(1, Math.round((v / max) * hMax)) * cell);
        return { key: values.join(',') + '|' + focus, targets, focus, tops, focusX: (focus - (values.length - 1) / 2) * pitch, focusTop: tops[focus] };
    }
    let L = layout(VALUES, FOCUS);
    const targets = L.targets;
    const cap = MAX_BARS * hMax * n * n; // enough cubes for any layout
    host.dataset.points = String(targets.length);

    // Shuffle which scattered point goes to which target, so the flow crosses.
    const scatter = Array.from({ length: cap }, () => ({
        x: (rand() - 0.5) * (lite ? 9 : 15),
        y: rand() * (lite ? 6 : 7) + 0.3,
        z: (rand() - 0.5) * 7 - 0.5,
        ph: rand() * Math.PI * 2,
        sp: 0.4 + rand() * 0.6,
        rx: rand() * Math.PI,
        ry: rand() * Math.PI
    }));
    const delay = scatter.map((_, i) => 0.7 * (targets[i] ? targets[i].level : 1) + 0.3 * rand());

    const geo = new THREE.BoxGeometry(cell * 0.78, cell * 0.78, cell * 0.78);
    const mat = new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0.08 });
    const mesh = new THREE.InstancedMesh(geo, mat, cap);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const base = new THREE.Color('#9aa39f');
    const top = new THREE.Color('#d9dfdb');
    const accent = new THREE.Color('#2fd49a');
    const accentDeep = new THREE.Color('#0e6b4f');
    const c = new THREE.Color();
    const colorFor = (tg, focus, out) => {
        if (!tg) return out.copy(base);
        if (tg.bar === focus) return out.copy(accentDeep).lerp(accent, 0.35 + tg.level * 0.65);
        return out.copy(base).lerp(top, tg.level);
    };
    for (let i = 0; i < cap; i++) mesh.setColorAt(i, colorFor(targets[i], FOCUS, c));
    group.add(mesh);

    // --- Floor, light and the glow under the answer bar ----------------------
    const grid = new THREE.GridHelper(30, 60, 0x24302b, 0x161c19);
    grid.material.transparent = true;
    grid.material.opacity = 0.75;
    group.add(grid);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x0a0c0b, 1.15));
    const key = new THREE.DirectionalLight(0xffffff, 1.7);
    key.position.set(6, 11, 8);
    scene.add(key);
    let focusX = L.focusX;
    let focusTop = L.focusTop;
    const accentLight = new THREE.PointLight(0x2fd49a, 0, 7, 1.6);
    accentLight.position.set(focusX, focusTop + 0.8, 1.2);
    group.add(accentLight);

    const glow = new THREE.Mesh(
        new THREE.PlaneGeometry(4.2, 4.2),
        new THREE.MeshBasicMaterial({ map: glowTexture(), color: 0x2fd49a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    glow.rotation.x = -Math.PI / 2;
    glow.position.set(focusX, 0.01, 0);
    group.add(glow);

    // --- Camera framing --------------------------------------------------------
    const chartW = MAX_BARS * pitch;
    const lookAt = new THREE.Vector3(0, hMax * cell * 0.42, 0);
    function resize() {
        const w = host.clientWidth || 1;
        const h = host.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        const hfov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect);
        const fit = lite ? 1.22 : camera.aspect < 1 ? 1.25 : 1.42;
        const dist = ((chartW * 0.5) / Math.tan(hfov / 2)) * fit;
        camera.userData.dist = Math.max(dist, hMax * cell * (lite ? 1.9 : 2.4));
        camera.updateProjectionMatrix();
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    // --- Input: mouse parallax and scroll progress ----------------------------
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = e => {
        mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
        mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!lite) window.addEventListener('pointermove', onMove, { passive: true });

    const tag = host.querySelector('.scene-tag');
    let tagW = tag ? tag.offsetWidth : 0;
    const tagRo = tag ? new ResizeObserver(() => (tagW = tag.offsetWidth)) : null;
    if (tagRo) tagRo.observe(tag);
    // Point the caption / tag at a translation key; the language switch then keeps them current.
    const setText = (el, key) => {
        if (!el || !key) return;
        el.setAttribute('data-i18n', key);
        el.textContent = translate(key);
    };
    const dummy = new THREE.Object3D();
    const tagPos = new THREE.Vector3();
    const t0 = performance.now();
    let running = false;
    let raf = 0;
    let frames = 0;
    let onScreen = true;

    // Last drawn position/scale of every cube, so a morph starts where it is.
    const pos = new Float32Array(cap * 3);
    const scl = new Float32Array(cap);
    function put(i, x, y, z, s, rx, ry) {
        pos[i * 3] = x;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = z;
        scl[i] = s;
        dummy.position.set(x, y, z);
        dummy.rotation.set(rx, ry, 0);
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
    }

    // mode: 'intro' (scattered -> first chart), 'morph' (chart -> chart), 'still'
    let mode = 'intro';
    let pending = null; // next {values, focus, tagKey, capKey} from the live demo
    let nextTagKey = null;
    let morph = null;
    let settled = 0;
    const MORPH = 0.9; // seconds each cube spends in flight
    const capEl = host.querySelector('.scene-caption');

    function startMorph(d, now) {
        const next = layout(d.values, d.focus);
        nextTagKey = d.tagKey || null;
        setText(capEl, d.capKey);
        if (next.key === L.key) {
            setText(tag, nextTagKey);
            return;
        }
        const from = [], fromS = new Float32Array(cap), to = [], toS = new Float32Array(cap);
        const fromC = [], toC = [], d0 = new Float32Array(cap), lift = new Float32Array(cap);
        for (let i = 0; i < cap; i++) {
            const tg = next.targets[i];
            const was = scl[i] > 0.01;
            const fx = pos[i * 3], fy = pos[i * 3 + 1], fz = pos[i * 3 + 2];
            if (tg) {
                to.push(tg.x, tg.y, tg.z);
                toS[i] = 1;
                // New cubes drop in from above their spot.
                if (was) from.push(fx, fy, fz);
                else from.push(tg.x, tg.y + 2.5 + rand() * 2, tg.z);
                fromS[i] = was ? scl[i] : 0;
            } else {
                // Spare cubes drift up and fade out.
                from.push(fx, fy, fz);
                to.push(fx, fy + 2 + rand(), fz);
                fromS[i] = was ? scl[i] : 0;
                toS[i] = 0;
            }
            mesh.getColorAt(i, c);
            fromC.push(c.clone());
            toC.push(colorFor(tg, next.focus, new THREE.Color()));
            d0[i] = 0.45 * (tg ? tg.level : 0.5) + 0.25 * rand();
            lift[i] = 0.4 + rand() * 0.8;
        }
        morph = { t0: now, from, fromS, to, toS, fromC, toC, d0, lift, next };
        mode = 'morph';
        if (tag) tag.classList.remove('is-shown');
    }

    function endMorph() {
        L = morph.next;
        focusX = L.focusX;
        focusTop = L.focusTop;
        accentLight.position.set(focusX, focusTop + 0.8, 1.2);
        glow.position.x = focusX;
        setText(tag, nextTagKey);
        host.dataset.layout = L.key;
        morph = null;
        mode = 'still';
    }

    const onData = () => {
        pending = host.sceneData || null;
    };
    host.addEventListener('scene:data', onData);
    onData();

    function frame(now) {
        raf = 0;
        if (!running) return;
        const time = (now - t0) / 1000;
        let p = 1;

        if (mode === 'intro') {
            // Load assembles the whole chart; scrolling only speeds it up.
            const loadP = ease(clamp01((time - 0.5) / 2.8));
            const scrollP = clamp01(window.scrollY / (window.innerHeight * 0.55));
            p = Math.max(loadP, scrollP);
            for (let i = 0; i < cap; i++) {
                const s = scatter[i];
                const tg = targets[i];
                if (!tg) {
                    put(i, s.x, s.y, s.z, 0, 0, 0);
                    continue;
                }
                const e = ease(clamp01((p - delay[i] * 0.55) / 0.45));
                const free = 1 - e;
                const dx = Math.sin(time * s.sp + s.ph) * 0.45 * free;
                const dy = Math.cos(time * s.sp * 0.8 + s.ph) * 0.35 * free;
                const dz = Math.sin(time * s.sp * 0.6 + s.ph * 1.7) * 0.4 * free;
                put(i, s.x + dx + (tg.x - s.x) * e, s.y + dy + (tg.y - s.y) * e, s.z + dz + (tg.z - s.z) * e,
                    0.55 + 0.45 * e, (s.rx + time * 0.6) * free, (s.ry + time * 0.4) * free);
            }
            mesh.instanceMatrix.needsUpdate = true;
            settled = clamp01((p - 0.8) / 0.2);
            if (p >= 1) mode = 'still';
        } else if (mode === 'morph') {
            const tm = (now - morph.t0) / 1000;
            let done = true;
            for (let i = 0; i < cap; i++) {
                const k = clamp01((tm - morph.d0[i]) / MORPH);
                if (k < 1) done = false;
                const e = ease(k);
                const arc = Math.sin(Math.PI * e);
                const f = morph.from, t = morph.to, j = i * 3;
                const s = morph.fromS[i] + (morph.toS[i] - morph.fromS[i]) * e;
                put(i, f[j] + (t[j] - f[j]) * e, f[j + 1] + (t[j + 1] - f[j + 1]) * e + arc * morph.lift[i], f[j + 2] + (t[j + 2] - f[j + 2]) * e,
                    s * (1 - 0.3 * arc), arc * 1.2, arc * 0.8);
                mesh.setColorAt(i, c.copy(morph.fromC[i]).lerp(morph.toC[i], e));
            }
            mesh.instanceMatrix.needsUpdate = true;
            mesh.instanceColor.needsUpdate = true;
            settled = Math.max(0, settled - 0.08);
            if (done) endMorph();
        } else {
            settled = Math.min(1, settled + 0.04);
        }
        if (mode === 'still' && pending) {
            const d = pending;
            pending = null;
            startMorph(d, now);
        }

        glow.material.opacity = 0.55 * settled;
        accentLight.intensity = 5 * settled;

        mouse.x += (mouse.tx - mouse.x) * 0.05;
        mouse.y += (mouse.ty - mouse.y) * 0.05;
        group.rotation.y = -0.42 + mouse.x * 0.16 + Math.sin(time * 0.15) * 0.03;
        const dist = camera.userData.dist;
        camera.position.set(0, lookAt.y + dist * 0.34 - mouse.y * 0.6, dist);
        camera.lookAt(lookAt);

        renderer.render(scene, camera);

        if (tag) {
            const W = host.clientWidth, H = host.clientHeight;
            // Bar top, then a point clear of the neighbouring bars for the label itself.
            tagPos.set(focusX, focusTop + 0.08, 0).applyMatrix4(group.matrixWorld).project(camera);
            const bx = ((tagPos.x + 1) / 2) * W, by = ((1 - tagPos.y) / 2) * H;
            // How many bars the label spans at this size; float it above the tallest of them.
            tagPos.set(focusX + pitch, focusTop, 0).applyMatrix4(group.matrixWorld).project(camera);
            const pitchPx = Math.max(1, Math.abs(((tagPos.x + 1) / 2) * W - bx));
            const span = Math.ceil((tagW / 2 + 8) / pitchPx);
            let clearTop = focusTop;
            for (let b = Math.max(0, L.focus - span); b <= Math.min(L.tops.length - 1, L.focus + span); b++) clearTop = Math.max(clearTop, L.tops[b]);
            tagPos.set(focusX, clearTop + 0.55, 0).applyMatrix4(group.matrixWorld).project(camera);
            const ty = Math.min(((1 - tagPos.y) / 2) * H, by - 14);
            const x = Math.min(Math.max(bx, tagW / 2 + 10), W - tagW / 2 - 10); // stay inside the frame
            tag.style.transform = `translate(${x}px, ${ty}px) translate(-50%, -100%)`;
            tag.style.setProperty('--lead', `${Math.max(0, by - ty)}px`);
            tag.style.setProperty('--lead-x', `${bx - x + tagW / 2}px`);
            tag.classList.toggle('is-shown', mode === 'still' && settled > 0.6);
        }

        frames++;
        if (frames === 1) host.dataset.scene = 'live';
        if (frames % 15 === 0) host.dataset.progress = p.toFixed(2);
        host.dataset.mode = mode;
        raf = requestAnimationFrame(frame);
    }

    function setRunning() {
        const should = onScreen && !document.hidden;
        if (should && !running) {
            running = true;
            raf = requestAnimationFrame(frame);
        } else if (!should && running) {
            running = false;
            if (raf) cancelAnimationFrame(raf);
            raf = 0;
        }
        host.dataset.running = String(running);
    }

    const io = new IntersectionObserver(entries => {
        onScreen = entries.some(e => e.isIntersecting);
        setRunning();
    });
    io.observe(host);
    document.addEventListener('visibilitychange', setRunning);

    canvas.addEventListener('webglcontextlost', e => {
        e.preventDefault();
        running = false;
        host.dataset.scene = 'static';
        host.dataset.reason = 'context-lost';
        canvas.remove();
    });

    setRunning();
    return {
        stop() {
            running = false;
            io.disconnect();
            ro.disconnect();
            window.removeEventListener('pointermove', onMove);
            host.removeEventListener('scene:data', onData);
            if (tagRo) tagRo.disconnect();
            renderer.dispose();
        }
    };
}
