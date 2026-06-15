import * as THREE from "three";
import { OrbitControls } from "jsm/controls/OrbitControls.js"

//Render - camera - seen

const w = window.innerWidth;
const h = window.innerHeight;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, w / h, 0.1 , 1000);
camera.position.z = 2;

const renderer = new THREE.WebGLRenderer({ antialias : true})
renderer.setSize(w, h);
document.body.appendChild(renderer.domElement);

new OrbitControls(camera, renderer.domElement);
const loader = new THREE.TextureLoader() 

const geometry = new THREE.IcosahedronGeometry(1,12);
const material = new THREE.MeshStandardMaterial({
    map: loader.load("./textures/earthmap4k.jpg")
})

const earthMesh = new THREE.Mesh(geometry, material)
scene.add(earthMesh)


const hemiLight = new THREE.HemisphereLight(0x0099ff, 0xaa5500);
scene.add(hemiLight);

function animate(t = 0){   
    requestAnimationFrame(animate);
    
    earthMesh.rotation.x += 0.001;
    earthMesh.rotation.y += 0.002;
    renderer.render(scene, camera);
}

animate();