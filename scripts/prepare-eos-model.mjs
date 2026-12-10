import fs from "node:fs/promises";
import * as THREE from "three";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const source = process.argv[2];
if (!source) throw new Error("Angiv stien til EOSR8.obj som argument.");

// GLTFExporter bruger browserens FileReader; her gives samme lille API i Node.
globalThis.FileReader = class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((result) => {
      this.result = result;
      this.onloadend?.();
    });
  }
  readAsDataURL(blob) {
    blob.arrayBuffer().then((result) => {
      this.result = `data:${blob.type};base64,${Buffer.from(result).toString("base64")}`;
      this.onloadend?.();
    });
  }
};

const model = new OBJLoader().parse(await fs.readFile(source, "utf8"));
const bounds = new THREE.Box3().setFromObject(model);
const center = bounds.getCenter(new THREE.Vector3());
const size = bounds.getSize(new THREE.Vector3());
model.scale.setScalar(3 / Math.max(size.x, size.y, size.z));
model.position.copy(center).multiplyScalar(-model.scale.x);
model.traverse((object) => {
  if (!object.isMesh) return;
  // Del identiske vertices uden at fjerne trekanter eller ændre kameraets form.
  object.geometry = mergeVertices(object.geometry, 0.000001);
  object.material = new THREE.MeshPhysicalMaterial({
    color: "#20242a",
    metalness: 0.07,
    roughness: 0.6,
    clearcoat: 0.06,
    side: THREE.DoubleSide,
  });
});

const root = new THREE.Group();
root.name = "EOSR8Root";
root.add(model);
// OBJ'ens objektiv peger mod +X; introens front skal pege mod +Z.
root.rotation.y = -Math.PI / 2;
const binary = await new GLTFExporter().parseAsync(root, { binary: true });
await fs.writeFile("assets/models/eos-r8-web.glb", Buffer.from(binary));
console.log(
  `EOS R8-webmodel: ${binary.byteLength} byte. Originalen er uændret.`,
);
