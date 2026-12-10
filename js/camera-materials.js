import * as THREE from "../assets/vendor/three.module.js";

// En lille lokal bump-tekstur giver kamerahuset en fin plaststruktur.
// Den ændrer lysets refleksion i overfladen, ikke modellens geometri eller farve.
export function addBodyTexture(model) {
  const body = model.getObjectByName("cameraBody");
  if (!body?.isMesh || !body.geometry.getAttribute("uv")) return () => {};
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const context = canvas.getContext("2d");
  if (!context) return () => {};

  const image = context.createImageData(256, 256);
  let seed = 41;
  for (let pixel = 0; pixel < image.data.length; pixel += 4) {
    seed = (1664525 * seed + 1013904223) >>> 0;
    const grain = 100 + (seed % 56);
    image.data[pixel] = image.data[pixel + 1] = image.data[pixel + 2] = grain;
    image.data[pixel + 3] = 255;
  }
  context.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  body.material.bumpMap = texture;
  body.material.bumpScale = 0.008;
  body.material.needsUpdate = true;
  return () => texture.dispose();
}
