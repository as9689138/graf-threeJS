import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

// Escena
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111827);

// Cámara
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.z = 10;

// Renderizador
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// Geometría base compartida (más grande)
const geometry = new THREE.IcosahedronGeometry(1.4, 0);

// Materiales
const material1 = new THREE.MeshStandardMaterial({ color: 0xff4d4d });
const material2 = new THREE.MeshStandardMaterial({ color: 0x22c55e });
const material3 = new THREE.MeshStandardMaterial({ color: 0x3b82f6 });

// Mallas
const icosahedron1 = new THREE.Mesh(geometry, material1);
const icosahedron2 = new THREE.Mesh(geometry, material2);
const icosahedron3 = new THREE.Mesh(geometry, material3);

// Agregar a la escena
scene.add(icosahedron1, icosahedron2, icosahedron3);

// Luces
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
directionalLight.position.set(2, 3, 5);
scene.add(directionalLight);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
scene.add(ambientLight);

// Velocidades distintas
const speeds = [
    { x: 0.003, y: 0.004 },
    { x: 0.020, y: 0.010 },
    { x: 0.008, y: 0.030 }
];

// Función para adaptar posiciones y escala al tamaño de pantalla
function updateLayout() {
    const aspect = window.innerWidth / window.innerHeight;

    camera.aspect = aspect;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Ajuste de cámara según el tamaño de pantalla
    if (window.innerWidth < 600) {
        camera.position.z = 13;
    } else if (window.innerWidth < 900) {
        camera.position.z = 11;
    } else {
        camera.position.z = 10;
    }

    // Separación horizontal adaptable
    const spacing = aspect < 1 ? 3.0 : 4.2;

    icosahedron1.position.set(-spacing, 0, 0);
    icosahedron2.position.set(0, 0, 0);
    icosahedron3.position.set(spacing, 0, 0);

    // Escala adaptable (más grande)
    let scale = 1.25;
    if (window.innerWidth < 600) {
        scale = 0.95;
    } else if (window.innerWidth < 900) {
        scale = 1.1;
    }

    icosahedron1.scale.set(scale, scale, scale);
    icosahedron2.scale.set(scale, scale, scale);
    icosahedron3.scale.set(scale, scale, scale);
}

// Animación
function animate() {
    icosahedron1.rotation.x += speeds[0].x;
    icosahedron1.rotation.y += speeds[0].y;

    icosahedron2.rotation.x += speeds[1].x;
    icosahedron2.rotation.y += speeds[1].y;

    icosahedron3.rotation.x += speeds[2].x;
    icosahedron3.rotation.y += speeds[2].y;

    renderer.render(scene, camera);
}

updateLayout();
window.addEventListener('resize', updateLayout);
renderer.setAnimationLoop(animate);