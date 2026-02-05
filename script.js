// ===============================
// CENA, CÂMARA, RENDERER
// ===============================
const canvas = document.getElementById("canvas");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x1a0028, 0.05);

const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    200
);
camera.position.set(0, 6, 14);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 6;
controls.maxDistance = 22;
controls.maxPolarAngle = Math.PI * 0.48;

// ===============================
// LUZES
// ===============================
const ambient = new THREE.AmbientLight(0x8a4fff, 0.6);
scene.add(ambient);

const directional = new THREE.DirectionalLight(0xffd9a6, 1.2);
directional.position.set(5, 10, 7);
scene.add(directional);

// ===============================
// PARTÍCULAS CÓSMICAS
// ===============================
function createParticles() {
    const geometry = new THREE.BufferGeometry();
    const count = 800;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 60;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
        color: 0xffcc88,
        size: 0.06,
        transparent: true,
        opacity: 0.8
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);
}
createParticles();

// ===============================
// MANDALA CENTRAL (FLUTUANTE)
// ===============================
function createMandala() {
    const geometry = new THREE.CircleGeometry(4, 64);
    const material = new THREE.MeshPhysicalMaterial({
        color: 0xd4a84f,
        emissive: 0x6a00a8,
        emissiveIntensity: 0.35,
        roughness: 0.3,
        metalness: 0.8,
        clearcoat: 1
    });

    const mandala = new THREE.Mesh(geometry, material);
    mandala.rotation.x = -Math.PI / 2;
    mandala.position.y = 0.5;
    mandala.userData.type = "core";

    scene.add(mandala);
    return mandala;
}
const mandala = createMandala();

// ===============================
// PORTAL CENTRAL
// ===============================
function createPortalCentral() {
    const geometry = new THREE.TorusGeometry(1.2, 0.25, 16, 64);
    const material = new THREE.MeshStandardMaterial({
        color: 0xd4a84f,
        emissive: 0x8a00ff,
        emissiveIntensity: 0.6,
        metalness: 0.9,
        roughness: 0.2
    });

    const torus = new THREE.Mesh(geometry, material);
    torus.position.y = 2.2;
    torus.rotation.x = Math.PI / 2;
    torus.userData.type = "portal-central";

    scene.add(torus);
    return torus;
}
const portalCentral = createPortalCentral();

// ===============================
// 4 PORTAIS FLUTUANTES
// ===============================
const portals = [];

function createPortal(angle, color, emissive, type) {
    const geometry = new THREE.TorusGeometry(0.9, 0.18, 16, 64);
    const material = new THREE.MeshStandardMaterial({
        color,
        emissive,
        emissiveIntensity: 0.5,
        metalness: 0.8,
        roughness: 0.25
    });

    const portal = new THREE.Mesh(geometry, material);
    portal.position.set(
        Math.cos(angle) * 6,
        1.8,
        Math.sin(angle) * 6
    );
    portal.rotation.x = Math.PI / 2;
    portal.userData.type = type;

    scene.add(portal);
    portals.push(portal);
}

createPortal(0,        0xd4a84f, 0x6a00a8, "mandala");
createPortal(Math.PI/2,0xd4a84f, 0x9b59ff, "templo");
createPortal(Math.PI,  0xd4a84f, 0x4b0082, "cosmos");
createPortal(3*Math.PI/2,0xd4a84f,0x00ffaa,"campo");

// ===============================
// RAYCASTER PARA CLICAR PORTAIS
// ===============================
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

window.addEventListener("pointerdown", (event) => {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects([...portals, portalCentral]);

    if (intersects.length > 0) {
        const type = intersects[0].object.userData.type;
        enterRealm(type);
    }
});

// ===============================
// SISTEMA DE TRANSIÇÃO ENTRE REALMS
// ===============================
function enterRealm(type) {
    console.log("Entrar no realm:", type);

    // Aqui futuramente colocamos:
    // - fade
    // - warp
    // - mudança de cena
    // - carregamento do realm correspondente
}

// ===============================
// ANIMAÇÃO
// ===============================
function animate() {
    requestAnimationFrame(animate);

    controls.update();

    // Mandala flutua
    mandala.position.y = 0.5 + Math.sin(Date.now() * 0.001) * 0.05;

    // Portal central pulsa
    portalCentral.scale.setScalar(1 + Math.sin(Date.now() * 0.002) * 0.08);
    portalCentral.rotation.z += 0.003;

    // Portais orbitam levemente
    portals.forEach((p, i) => {
        p.rotation.z += 0.004;
        p.position.y = 1.8 + Math.sin(Date.now() * 0.002 + i) * 0.1;
    });

    renderer.render(scene, camera);
}
animate();

// ===============================
// RESIZE
// ===============================
window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
