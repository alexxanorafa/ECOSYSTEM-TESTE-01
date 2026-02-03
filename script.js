// =========================
// 1. DATA & CONFIGURATION
// =========================

const APPS = [
  { name: "Almas Conectadas", url: "https://alexxanorafa.github.io/Almas-Conectadas/" },
  { name: "Alquimia do Tempo", url: "https://alexxanorafa.github.io/Alquimia-do-Tempo/" },
  { name: "Alquimia dos Sentimentos", url: "https://alexxanorafa.github.io/Alquimia-dos-Sentimentos/" },
  { name: "Animais de Poder", url: "https://alexxanorafa.github.io/Animais-de-Poder/" },
  { name: "ANIMA I", url: "https://alexxanorafa.github.io/ANIMA/" },
  { name: "ANIMA II", url: "https://alexxanorafa.github.io/ANIMA-II/" },
  { name: "Anéis da Sabedoria", url: "https://alexxanorafa.github.io/Aneis_da_Sabedoria/" },
  { name: "Anéis | Experiência Erudita", url: "https://alexxanorafa.github.io/Aneis-da-Sabedoria-Experiencia-Erudita/" },
  { name: "Árvore da Vida", url: "https://alexxanorafa.github.io/Arvore-da-Vida/" },
  { name: "Athanor", url: "https://alexxanorafa.github.io/Athanor/" },
  { name: "Biblioteca Onírica", url: "https://alexxanorafa.github.io/Biblioteca-Onirica/" },
  { name: "Búzios", url: "https://alexxanorafa.github.io/Buzios/" },
  { name: "Cartas de Sibila", url: "https://alexxanorafa.github.io/Cartas-de-Sibila/" },
  { name: "Do you love me?", url: "https://alexxanorafa.github.io/Do-you-love-me/" },
  { name: "ECO-SAPIENS", url: "https://alexxanorafa.github.io/ECO-SAPIENS/" },
  { name: "ELIFOOT", url: "https://alexxanorafa.github.io/elifoot/" },
  { name: "Entrecamadas", url: "https://alexxanorafa.github.io/Entrecamadas-Telepatia-Proposito/" },
  { name: "Experiência Sensorial", url: "https://alexxanorafa.github.io/Experiencia-Sensorial/" },
  { name: "I Ching", url: "https://alexxanorafa.github.io/I-Ching/" },
  { name: "Intervalo de Luz", url: "https://alexxanorafa.github.io/Intervalo-de-Luz/" },
  { name: "Jornada Arquetípica", url: "https://alexxanorafa.github.io/Jornada-Arquetipica/" },
  { name: "Jornada Mitológica", url: "https://alexxanorafa.github.io/Jornadas-Mitologica/" },
  { name: "Livro das Sombras", url: "https://alexxanorafa.github.io/Livro-das-Sombras/" },
  { name: "Magia das Cores", url: "https://alexxanorafa.github.io/Magia-das-Cores/" },
  { name: "MBA", url: "https://alexxanorafa.github.io/mba/" },
  { name: "Murmúrios do Destino", url: "https://alexxanorafa.github.io/Murmurios-do-Destino/" },
  { name: "Nexus", url: "https://alexxanorafa.github.io/Nexus/" },
  { name: "O Construtor do Destino", url: "https://alexxanorafa.github.io/O-Construtor-do-Destino/" },
  { name: "Oráculo das Pedras", url: "https://alexxanorafa.github.io/Oraculo-das-Pedras/" },
  { name: "Oráculo dos Deuses", url: "https://alexxanorafa.github.io/Oraculo-dos-Deuses/" },
  { name: "Oráculo Numerológico", url: "https://alexxanorafa.github.io/Oraculo-Numerologico/" },
  { name: "Pêndulo Divinatório", url: "https://alexxanorafa.github.io/Pendulo-Divinatorio/" },
  { name: "Portal das Almas", url: "https://alexxanorafa.github.io/Portal-das-Almas/" },
  { name: "Posicionamento dos Astros", url: "https://alexxanorafa.github.io/posicionamentodosastros/" },
  { name: "Potencial Coletivo", url: "https://alexxanorafa.github.io/Potencial-Coletivo/" },
  { name: "PROJECT AETHER", url: "https://alexxanorafa.github.io/PROJECT-AETHER/" },
  { name: "Quantum Oracle", url: "https://alexxanorafa.github.io/Quantum-Oracle/" },
  { name: "Runas Celtas", url: "https://alexxanorafa.github.io/Runas-Celtas/" },
  { name: "Runas Estelares", url: "https://alexxanorafa.github.io/Runas-Estelares/" },
  { name: "Runas Nórdicas", url: "https://alexxanorafa.github.io/Runas-do-Destino/" },
  { name: "Sibila Cósmica", url: "https://alexxanorafa.github.io/Sibila-Cosmica/" },
  { name: "Simulador Quântico", url: "https://alexxanorafa.github.io/Simulador-Quantico/" },
  { name: "Tabuleiro Ouija", url: "https://alexxanorafa.github.io/Tabuleiro-Ouija/" },
  { name: "Tarô de Marselha", url: "https://alexxanorafa.github.io/TarodeMarselha/" },
  { name: "Tasseografia", url: "https://alexxanorafa.github.io/Tasseografia/" },
  { name: "Tempo e Sonhos", url: "https://alexxanorafa.github.io/Tempo_e_Sonhos/" },
  { name: "The Da Vinci Code", url: "https://alexxanorafa.github.io/The-Da-Vinci-Code/" },
  { name: "Velvet Quantum", url: "https://alexxanorafa.github.io/Velvet-Quantum/" },
  { name: "Vitruvian Resonance I", url: "https://alexxanorafa.github.io/Vitruvian-Resonance/" },
  { name: "Vitruvian Resonance II", url: "https://alexxanorafa.github.io/Vitruvian-Resonance-II/" },
  { name: "Whispering Shadows I", url: "https://alexxanorafa.github.io/Whispering-Shadows/" },
  { name: "Whispering Shadows II", url: "https://alexxanorafa.github.io/Whispering-Shadows-2/" },
  { name: "Whispering Shadows III", url: "https://alexxanorafa.github.io/Whispering-Shadows-3/" },
  { name: "Whispering Shadows IV", url: "https://alexxanorafa.github.io/Whispering-Shadows-IV/" },
  { name: "Xamanismo Animal", url: "https://alexxanorafa.github.io/Xamanismo-Animal/" }
];

APPS.sort((a, b) => a.name.localeCompare(b.name));

// =========================
// 2. CHRONO POETRY (Time -> Color)
// =========================

const PALETTES = {
    DAWN: { center: "#2c3e50", edge: "#000000", text: "#a3c2c2", glow: "#80ffff" },    // 05-08
    DAY: { center: "#1a2a6c", edge: "#b21f1f", text: "#ffffff", glow: "#ffd700" },      // 09-16 (Example complex gradient)
    DUSK: { center: "#2b1055", edge: "#7597de", text: "#ffd1dc", glow: "#ff66b2" },     // 17-20
    NIGHT: { center: "#050612", edge: "#000000", text: "#b0c4ff", glow: "#7f8cff" }     // 21-04
};

function updateChronoAtmosphere() {
    const hour = new Date().getHours();
    let theme = PALETTES.NIGHT;

    if (hour >= 5 && hour < 9) theme = PALETTES.DAWN;
    else if (hour >= 9 && hour < 17) theme = PALETTES.DAY; // Simplified for demo
    else if (hour >= 17 && hour < 21) theme = PALETTES.DUSK;

    // Apply colors to CSS Variables
    const root = document.documentElement;
    root.style.setProperty('--bg-center', theme.center);
    root.style.setProperty('--bg-edge', theme.edge);
    root.style.setProperty('--text-color', theme.text);
    root.style.setProperty('--glow-color', theme.glow);
    
    // Update Fog and Lights in Three.js (if scene exists)
    if(scene) {
        scene.fog.color.set(theme.edge);
        if(ambientLight) ambientLight.color.set(theme.glow);
    }
}

// Check time every minute
setInterval(updateChronoAtmosphere, 60000);
updateChronoAtmosphere();


// =========================
// 3. THREE.JS SETUP
// =========================

const container = document.getElementById("ecosystem-container");
const mouseParticle = document.getElementById("mouse-particle");

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x02030a, 0.02); // Fog matches default Night

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 2000);
camera.position.set(0, 0, 300); // Initial pos

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

// Lights
const ambientLight = new THREE.AmbientLight(0x8899ff, 0.8);
scene.add(ambientLight);
const pointLight = new THREE.PointLight(0xffffff, 1, 800);
pointLight.position.set(0, 0, 100);
scene.add(pointLight);


// =========================
// 4. FIBONACCI SPIRAL LAYOUT
// =========================

const appNodes = [];
const appLabels = [];
const labelLayer = document.createElement("div");
labelLayer.style.position = "fixed";
labelLayer.style.inset = "0";
labelLayer.style.pointerEvents = "none";
container.appendChild(labelLayer);

function distributeFibonacci(nodes) {
    const count = nodes.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5)); // ~2.399 radians
    
    // We calculate "spread" dynamically based on screen size in animate(), 
    // but here we set initial base positions normalized.
    
    for (let i = 0; i < count; i++) {
        // Radius increases with square root of index to keep constant density
        const t = i / count; 
        const r = Math.sqrt(i + 1); 
        const theta = i * goldenAngle;

        // Base coordinates (unscaled)
        const x = r * Math.cos(theta);
        const y = r * Math.sin(theta);
        
        // Z-depth: Slight spiral curve in Z for depth, but mostly flat
        // The center is closer, edges slightly further back
        const z = - (r * 0.5); 

        nodes[i].userData.phi = { x, y, z }; // Store normative position
        nodes[i].position.set(0,0,0); // Will be set in animate
    }
}

// Create Nodes
const nodeGeometry = new THREE.SphereGeometry(1.5, 16, 16); // Small anchors
const nodeMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.1 });

APPS.forEach((app, idx) => {
    // 3D Anchor
    const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
    node.userData = { 
        app, 
        velocity: new THREE.Vector3(),
        randomOffset: Math.random() * 100 // For floating animation
    };
    scene.add(node);
    appNodes.push(node);

    // DOM Label
    const label = document.createElement("div");
    label.className = "app-label";
    
    const titleEl = document.createElement("div");
    titleEl.className = "app-title";
    titleEl.textContent = app.name;
    
    label.appendChild(titleEl);
    
    label.addEventListener("click", (e) => {
        e.stopPropagation();
        window.location.href = app.url;
    });

    labelLayer.appendChild(label);
    appLabels.push(label);
});

distributeFibonacci(appNodes);


// =========================
// 5. BACKGROUND PARTICLES
// =========================

const particleCount = 1200;
const pGeo = new THREE.BufferGeometry();
const pPos = new Float32Array(particleCount * 3);

for(let i=0; i<particleCount*3; i++) {
    pPos[i] = (Math.random() - 0.5) * 800; // Wide spread
}
pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
const pMat = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 1.5,
    transparent: true,
    opacity: 0.3,
    blending: THREE.AdditiveBlending
});
const bgParticles = new THREE.Points(pGeo, pMat);
scene.add(bgParticles);


// =========================
// 6. INTERACTION & ANIMATION
// =========================

const mouse = new THREE.Vector2(0, 0);
const raycaster = new THREE.Raycaster();
const planeZ = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
const mouse3D = new THREE.Vector3();

window.addEventListener("mousemove", (event) => {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    mouseParticle.style.left = event.clientX + "px";
    mouseParticle.style.top = event.clientY + "px";
    
    // Calculate Mouse in World Space (Z=0 plane)
    raycaster.setFromCamera(mouse, camera);
    raycaster.ray.intersectPlane(planeZ, mouse3D);
});

// RESIZE HANDLER - THE "NO SCROLL" LOGIC
function handleResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    
    // Adjust camera distance based on screen density to ensure fit
    // Smaller screens need camera further back or scale smaller
    const minDim = Math.min(window.innerWidth, window.innerHeight);
    // Base scale logic:
    const scaleFactor = minDim < 800 ? 1.5 : 1.0; 
    camera.position.z = 250 * scaleFactor;
}
window.addEventListener("resize", handleResize);
handleResize(); // Init

// ANIMATION LOOP
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const time = clock.getElapsedTime();
    const delta = clock.getDelta();

    // 1. Calculate Spiral Scale factor based on Viewport
    // This ensures the spiral always fits 90% of the screen min-dimension
    const vHeight = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
    const vWidth = vHeight * camera.aspect;
    const safeZone = Math.min(vWidth, vHeight) * 0.40; // 40% radius
    const maxR = Math.sqrt(appNodes.length + 1); 
    const spacing = safeZone / maxR; // Dynamic spacing

    // 2. Animate Nodes
    appNodes.forEach((node, idx) => {
        const u = node.userData;
        
        // Base Spiral Position (Dynamic Spacing)
        const targetX = u.phi.x * spacing;
        const targetY = u.phi.y * spacing;
        const targetZ = u.phi.z * 1; // Flatten Z slightly

        // Floating Motion (Organic)
        const floatX = Math.sin(time * 0.5 + u.randomOffset) * 2;
        const floatY = Math.cos(time * 0.3 + u.randomOffset) * 2;

        // Mouse Repulsion / Attraction (Magnetism)
        const toMouse = new THREE.Vector3().subVectors(mouse3D, node.position);
        const dist = toMouse.length();
        const hoverRadius = 60;
        
        const repulse = new THREE.Vector3();
        if (dist < hoverRadius) {
            // Push gently away to make room for label zoom
            const force = (1 - dist / hoverRadius) * 10;
            repulse.copy(toMouse).normalize().multiplyScalar(-force);
        }

        // Apply Forces
        node.position.x += (targetX + floatX + repulse.x - node.position.x) * 0.05;
        node.position.y += (targetY + floatY + repulse.y - node.position.y) * 0.05;
        node.position.z += (targetZ - node.position.z) * 0.05;

        // 3. Sync HTML Labels
        const projected = node.position.clone();
        projected.project(camera);

        const label = appLabels[idx];
        const lx = (projected.x * 0.5 + 0.5) * window.innerWidth;
        const ly = -(projected.y * 0.5 - 0.5) * window.innerHeight;

        label.style.transform = `translate(-50%, -50%)`;
        label.style.left = `${lx}px`;
        label.style.top = `${ly}px`;

        // Check hover for CSS class
        const dx = lx - ((mouse.x + 1) * 0.5 * window.innerWidth);
        const dy = ly - (-(mouse.y - 1) * 0.5 * window.innerHeight);
        const d2 = Math.sqrt(dx*dx + dy*dy);

        if (d2 < 40) { // Hover Threshold
            if (!label.classList.contains('hovered')) label.classList.add('hovered');
        } else {
            if (label.classList.contains('hovered')) label.classList.remove('hovered');
        }
    });

    // Rotate Background Particles slowly
    bgParticles.rotation.y = time * 0.05;
    bgParticles.rotation.z = time * 0.02;

    renderer.render(scene, camera);
}

updateChronoAtmosphere(); // Set initial colors
animate();