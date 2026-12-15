"""Render chosen frames of a .blend headlessly and print seconds per frame.

/tmp/bvenv/bin/python tools/cloud-blender/render_frames.py scene.blend out_dir 100,400 [percent] [samples]
Image paths inside the .blend must be relative (//tex/..., //stick/...).
"""
import sys, time, os
import bpy

blend, out = sys.argv[1], sys.argv[2]
frames = [int(x) for x in sys.argv[3].split(",")]
pct = int(sys.argv[4]) if len(sys.argv) > 4 else 100
samples = int(sys.argv[5]) if len(sys.argv) > 5 else 32
os.makedirs(out, exist_ok=True)
bpy.ops.wm.open_mainfile(filepath=os.path.abspath(blend))
s = bpy.context.scene
s.render.resolution_percentage = pct
if s.render.engine == "BLENDER_EEVEE":
    s.eevee.taa_render_samples = samples
for f in frames:
    s.frame_set(f)
    s.render.filepath = os.path.join(os.path.abspath(out), f"f{f:04d}.png")
    t = time.time()
    bpy.ops.render.render(write_still=True)
    print(f"TIME frame={f} seconds={time.time() - t:.1f}", flush=True)
