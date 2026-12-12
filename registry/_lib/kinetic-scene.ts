import * as THREE from "three";
import type { Frame, Settings, Setup } from "./kinetic-stage";

type Studio = {
  root: THREE.Group;
  body: THREE.MeshStandardMaterial;
  trim: THREE.MeshStandardMaterial;
};

// A small equirectangular light tent. The long softboxes give curved edges
// continuous highlights, even in scenes rendered without external HDR files.
function lightTent() {
  const map = document.createElement("canvas");
  map.width = 256;
  map.height = 128;
  const ctx = map.getContext("2d")!;
  const sky = ctx.createLinearGradient(0, 0, 0, 128);
  sky.addColorStop(0, "#fcfcff");
  sky.addColorStop(.45, "#6c7187");
  sky.addColorStop(.51, "#141620");
  sky.addColorStop(1, "#87838a");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(14, 21, 32, 63);
  ctx.fillRect(51, 21, 3, 63);
  ctx.fillRect(118, 12, 76, 22);
  ctx.fillRect(159, 73, 58, 5);
  ctx.fillStyle = "#b4caff";
  ctx.fillRect(212, 33, 18, 54);
  const texture = new THREE.CanvasTexture(map);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function sculpture<T extends Settings>(
  build: (studio: Studio) => (frame: Frame, options: T) => void,
  metalness = .67, roughness = .22,
): Setup<T> {
  return (canvas, gl) => {
    const renderer = new THREE.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true });
    renderer.setClearColor(0, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, .1, 40);
    const root = new THREE.Group();
    scene.add(root);
    const body = new THREE.MeshStandardMaterial({ metalness, roughness, side: THREE.DoubleSide });
    const trim = new THREE.MeshStandardMaterial({ metalness: .54, roughness: .18, side: THREE.DoubleSide });
    const tent = lightTent();
    scene.environment = tent;
    scene.environmentIntensity = 1.65;
    const key = new THREE.DirectionalLight(0xfff5e8, 2.3);
    key.position.set(-3, 5, 4);
    const rim = new THREE.DirectionalLight(0xc4ddff, 3.5);
    rim.position.set(3, 2, -2);
    scene.add(key, rim, new THREE.HemisphereLight(0xffffff, 0x948699, .55));
    const animate = build({ root, body, trim });

    return {
      draw(frame, options) {
        const { width, height } = frame;
        if (width !== canvas.width || height !== canvas.height || camera.position.z === 0) {
          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          camera.position.z = 8 / Math.min(1, camera.aspect);
          camera.updateProjectionMatrix();
        }
        body.color.set(options.primary);
        trim.color.set(options.accent);
        animate(frame, options);
        renderer.render(scene, camera);
      },
      dispose() {
        const geometries = new Set<THREE.BufferGeometry>();
        const materials = new Set<THREE.Material>([body, trim]);
        root.traverse(node => {
          if (node instanceof THREE.InstancedMesh) node.dispose();
          if (node instanceof THREE.Mesh || node instanceof THREE.Points || node instanceof THREE.Line) {
            geometries.add(node.geometry);
            for (const material of [node.material].flat()) materials.add(material);
          }
        });
        geometries.forEach(geometry => geometry.dispose());
        materials.forEach(material => material.dispose());
        tent.dispose();
        renderer.dispose();
      },
    };
  };
}
