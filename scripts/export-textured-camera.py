"""Run with Blender in background mode, with EOSR8.blend already opened.

Exports the camera with its packed source textures. Does not save the blend file.
"""
import bpy
import json
import math
from collections import Counter
from pathlib import Path
from mathutils import Vector

output = Path("assets/models/eos-r8-textured.glb").resolve()
temporary = Path("tmp/camera-textures").resolve()
temporary.mkdir(parents=True, exist_ok=True)
camera = bpy.data.objects.get("R8")
if not camera or camera.type != "MESH":
    raise RuntimeError("EOS R8 mesh 'R8' is missing from this blend file.")

textures = []
for material in camera.data.materials:
    if not material or not material.node_tree:
        continue
    for node in material.node_tree.nodes:
        if node.type != "TEX_IMAGE" or not node.image:
            continue
        original = node.image
        is_normal = "normal" in original.name.lower()
        label = "normal" if is_normal else "diffuse"
        if original.source != "TILED" or len(original.tiles) != 1:
            raise RuntimeError("Expected the source camera's single UV tile.")
        if not original.packed_files:
            raise RuntimeError("The source texture is not packed in the blend file.")

        extracted = temporary / (label + "-original.jpg")
        extracted.write_bytes(original.packed_files[0].packed_file.data)
        image = bpy.data.images.load(str(extracted), check_existing=False)
        source_size = list(image.size)
        image.name = "EOSR8_" + label + "_web"
        image.colorspace_settings.name = "Non-Color" if is_normal else "sRGB"
        image.scale(2048, 2048)
        node.image = image
        textures.append({"type": label, "source_size": source_size, "web_size": list(image.size)})

if {item["type"] for item in textures} != {"diffuse", "normal"}:
    raise RuntimeError("Both original diffuse and normal textures are required.")

# The untextured underside fill has no assigned material in the source file.
# Give those faces a neutral dark material, without inventing image details.
missing_faces = 0
material_counts = Counter(p.material_index for p in camera.data.polygons)
for slot_index, slot in enumerate(camera.material_slots):
    if slot.material is None:
        missing_faces += material_counts[slot_index]
        fill = bpy.data.materials.new("EOSR8 underside fill")
        fill.use_nodes = True
        shader = fill.node_tree.nodes.get("Principled BSDF")
        shader.inputs["Base Color"].default_value = (0.008, 0.01, 0.013, 1)
        shader.inputs["Roughness"].default_value = 1
        slot.material = fill

corners = [camera.matrix_world @ Vector(corner) for corner in camera.bound_box]
minimum = Vector(tuple(min(c[i] for c in corners) for i in range(3)))
maximum = Vector(tuple(max(c[i] for c in corners) for i in range(3)))
center = (minimum + maximum) / 2
scale = 3 / max(maximum - minimum)
root = bpy.data.objects.new("EOSR8TexturedRoot", None)
bpy.context.scene.collection.objects.link(root)
camera.parent = root
camera.location -= center
root.scale = (scale, scale, scale)
# Blender uses Z-up; glTF converts to Y-up. This makes the lens point to +Z.
root.rotation_euler.z = -math.pi / 2
bpy.ops.object.select_all(action="DESELECT")
camera.select_set(True)
root.select_set(True)
bpy.context.view_layer.objects.active = camera

bpy.ops.export_scene.gltf(
    filepath=str(output),
    export_format="GLB",
    use_selection=True,
    export_yup=True,
    export_image_format="JPEG",
    export_jpeg_quality=95,
    export_texcoords=True,
    export_normals=True,
    export_materials="EXPORT",
    export_cameras=False,
    export_animations=False,
)
report = {
    "source": bpy.data.filepath,
    "output": str(output),
    "bytes": output.stat().st_size,
    "textures": textures,
    "source_vertices": len(camera.data.vertices),
    "source_polygons": len(camera.data.polygons),
    "underside_faces_without_source_material": missing_faces,
    "source_bounds": {"min": list(minimum), "max": list(maximum)},
}
Path("tmp/textured-camera-export.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
print("TEXTURED_CAMERA_EXPORT", json.dumps(report))
