// Bedroom Scene - MODULE 1 PA - GATAL

// Scene, Camera, Renderer
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xddeeff);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 6, 10);
camera.lookAt(0, 2, 0);

const renderer = new THREE.WebGLRenderer({
  canvas: document.getElementById("bedroomCanvas"),
  antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);

// Lights
const ambientLight = new THREE.AmbientLight(0x352F66, 3);
scene.add(ambientLight);

// --- ROOM --- //

// Floor
const floorGeometry = new THREE.PlaneGeometry(20, 12);
const floorMaterial = new THREE.MeshStandardMaterial({ color: 0xc2b280 });
const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.position.set(0, 0, 5);
scene.add(floor);

// Back Wall
const backWallGeometry = new THREE.PlaneGeometry(20, 10);
const backWallMaterial = new THREE.MeshStandardMaterial({ color: 0xf2f2f2, side: THREE.DoubleSide });
const backWall = new THREE.Mesh(backWallGeometry, backWallMaterial);
backWall.position.set(0, 5, -1);
scene.add(backWall);

// Left Wall
const leftWallGeometry = new THREE.PlaneGeometry(12, 10);
const leftWallMaterial = new THREE.MeshStandardMaterial({ color: 0xf2f2f2, side: THREE.DoubleSide });
const leftWall = new THREE.Mesh(leftWallGeometry, leftWallMaterial);
leftWall.rotation.y = Math.PI / 2;
leftWall.position.set(-10, 5, 5);
scene.add(leftWall);

// Right Wall
const rightWallGeometry = new THREE.PlaneGeometry(12, 10);
const rightWallMaterial = new THREE.MeshStandardMaterial({ color: 0xf2f2f2, side: THREE.DoubleSide });
const rightWall = new THREE.Mesh(rightWallGeometry, rightWallMaterial);
rightWall.rotation.y = -Math.PI / 2;
rightWall.position.set(10, 5, 5);
scene.add(rightWall);

// Ceiling
const ceilingGeometry = new THREE.PlaneGeometry(20, 12);
const ceilingMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });
const ceiling = new THREE.Mesh(ceilingGeometry, ceilingMaterial);
ceiling.rotation.x = Math.PI / 2;
ceiling.position.set(0, 10, 5);
scene.add(ceiling);

// Window
const windowGeometry = new THREE.PlaneGeometry(6, 4);
const windowMaterial = new THREE.MeshStandardMaterial({
  color: 0x274A73,
  emissive: 0x274A73,
  emissiveIntensity: 0.6
});
const windowFrame = new THREE.Mesh(windowGeometry, windowMaterial);
windowFrame.position.set(0, 6, -.9);
scene.add(windowFrame);


// --- BED --- //

const bedBaseGeometry = new THREE.BoxGeometry(6, 1, 3);
const bedBaseMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
const bedBase = new THREE.Mesh(bedBaseGeometry, bedBaseMaterial);
bedBase.position.set(-6, 0.5, 0);
scene.add(bedBase);

const mattressGeometry = new THREE.BoxGeometry(6, 0.6, 3);
const mattressMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });
const mattress = new THREE.Mesh(mattressGeometry, mattressMaterial);
mattress.position.set(-6, 1.3, 0);
scene.add(mattress);

const pillowGeometry = new THREE.BoxGeometry(1, 0.3, 2);
const pillowMaterial = new THREE.MeshStandardMaterial({ color: 0xeeeeee });
const pillow = new THREE.Mesh(pillowGeometry, pillowMaterial);
pillow.position.set(-8, 1.6, 0);
scene.add(pillow);


// --- STUDY AREA --- //

// Table Top
const tableGeometry = new THREE.BoxGeometry(4, 0.3, 2);
const tableMaterial = new THREE.MeshStandardMaterial({ color: 0x654321 });
const table = new THREE.Mesh(tableGeometry, tableMaterial);
table.position.set(5, 2, 0);
scene.add(table);

// Table Legs
const tableLegGeometry = new THREE.BoxGeometry(0.2, 2, 0.2);
const tableLegMaterial = new THREE.MeshStandardMaterial({ color: 0x654321 });

const tableLeg1 = new THREE.Mesh(tableLegGeometry, tableLegMaterial);
tableLeg1.position.set(3.2, 1, -0.8);
scene.add(tableLeg1);

const tableLeg2 = new THREE.Mesh(tableLegGeometry, tableLegMaterial);
tableLeg2.position.set(6.8, 1, -0.8);
scene.add(tableLeg2);

const tableLeg3 = new THREE.Mesh(tableLegGeometry, tableLegMaterial);
tableLeg3.position.set(3.2, 1, 0.8);
scene.add(tableLeg3);

const tableLeg4 = new THREE.Mesh(tableLegGeometry, tableLegMaterial);
tableLeg4.position.set(6.8, 1, 0.8);
scene.add(tableLeg4);

// Monitor
const monitorGeometry = new THREE.BoxGeometry(2, 1.2, 0.1);
const monitorMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });
const monitor = new THREE.Mesh(monitorGeometry, monitorMaterial);
monitor.position.set(5, 3, -0.6);
scene.add(monitor);

const monitorStandGeometry = new THREE.BoxGeometry(0.2, 0.5, 0.2);
const monitorStandMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });
const monitorStand = new THREE.Mesh(monitorStandGeometry, monitorStandMaterial);
monitorStand.position.set(5, 2.6, -0.6);
scene.add(monitorStand);

// Chair
const chairSeatGeometry = new THREE.BoxGeometry(1.5, 0.2, 1.5);
const chairSeatMaterial = new THREE.MeshStandardMaterial({ color: 0x444444 });
const chairSeat = new THREE.Mesh(chairSeatGeometry, chairSeatMaterial);
chairSeat.position.set(5, 1, 2.5);
scene.add(chairSeat);

const chairBackGeometry = new THREE.BoxGeometry(1.5, 1.5, 0.2);
const chairBackMaterial = new THREE.MeshStandardMaterial({ color: 0x444444 });
const chairBack = new THREE.Mesh(chairBackGeometry, chairBackMaterial);
chairBack.position.set(5, 1.75, 3.2);
scene.add(chairBack);

// Chair Legs
const chairLegGeometry = new THREE.BoxGeometry(0.15, 0.9, 0.15);
const chairLegMaterial = new THREE.MeshStandardMaterial({ color: 0x444444 });

// Offsets from the chair seat center (seat is 1.5 x 1.5, so 0.6 keeps legs inset)
const legOffsetX = 0.6;
const legOffsetZ = 0.6;
const legCenterY = 0.45; // half of 0.9 so legs sit on floor y=0

const chairLegFrontLeft = new THREE.Mesh(chairLegGeometry, chairLegMaterial);
chairLegFrontLeft.position.set(5 - legOffsetX, legCenterY, 2.5 + legOffsetZ);
scene.add(chairLegFrontLeft);

const chairLegFrontRight = new THREE.Mesh(chairLegGeometry, chairLegMaterial);
chairLegFrontRight.position.set(5 + legOffsetX, legCenterY, 2.5 + legOffsetZ);
scene.add(chairLegFrontRight);

const chairLegBackLeft = new THREE.Mesh(chairLegGeometry, chairLegMaterial);
chairLegBackLeft.position.set(5 - legOffsetX, legCenterY, 2.5 - legOffsetZ);
scene.add(chairLegBackLeft);

// Rug
const rugGeometry = new THREE.CircleGeometry(3, 32);
const rugMaterial = new THREE.MeshStandardMaterial({ color: 0xaa7744 });
const rug = new THREE.Mesh(rugGeometry, rugMaterial);
rug.rotation.x = -Math.PI / 2;
rug.position.set(-5, 0.01, 0);
scene.add(rug);

// Lamp Base
const lampBaseGeometry = new THREE.CylinderGeometry(0.3, 0.3, 0.2, 16);
const lampBaseMaterial = new THREE.MeshStandardMaterial({ color: 0x222222 });
const lampBase = new THREE.Mesh(lampBaseGeometry, lampBaseMaterial);
lampBase.position.set(6, 2.2, 0.6);
scene.add(lampBase);

// Lamp Pole
const lampPoleGeometry = new THREE.CylinderGeometry(0.1, 0.1, 1, 16);
const lampPoleMaterial = new THREE.MeshStandardMaterial({ color: 0x222222 });
const lampPole = new THREE.Mesh(lampPoleGeometry, lampPoleMaterial);
lampPole.position.set(6, 2.8, 0.6);
scene.add(lampPole);

// Lamp Shade
const lampShadeGeometry = new THREE.ConeGeometry(0.6, 1, 16);
const lampShadeMaterial = new THREE.MeshStandardMaterial({ color: 0xffd27f });
const lampShade = new THREE.Mesh(lampShadeGeometry, lampShadeMaterial);
lampShade.position.set(6, 3.3, 0.6);
scene.add(lampShade);

// Bookshelf Frame
const shelfFrameGeometry = new THREE.BoxGeometry(2, 5, 0.5);
const shelfFrameMaterial = new THREE.MeshStandardMaterial({ color: 0x5b3a29 });
const shelfFrame = new THREE.Mesh(shelfFrameGeometry, shelfFrameMaterial);
shelfFrame.position.set(8, 2.5, 0);
scene.add(shelfFrame);

// Ceiling Lamp
const ceilingLampGeometry = new THREE.SphereGeometry(0.8, 16, 16);
const ceilingLampMaterial = new THREE.MeshStandardMaterial({
  color: 0xffffcc,
  emissive: 0xffff99,
  emissiveIntensity: 0.6
});
const ceilingLamp = new THREE.Mesh(ceilingLampGeometry, ceilingLampMaterial);
ceilingLamp.position.set(0, 9.5, 0);
scene.add(ceilingLamp);

// Ceiling Light Source
const ceilingLight = new THREE.PointLight(0xFFC800, 50, 30);
ceilingLight.position.set(0, 5, 5);
scene.add(ceilingLight);

// Animation Loop
function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}
animate();

// Responsiveness
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
