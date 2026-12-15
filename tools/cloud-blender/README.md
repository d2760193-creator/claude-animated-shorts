# Blender in the Claude cloud container

Tested 2026-12-15 on the real EP01 (Level 0) scene, `level0_v6.blend`, Blender 5.3.1.
The container has 4 Xeon cores (2.1 GHz), 15 GB RAM and **no GPU**.

| Render (1080x1920) | Cloud | Cam's Mac (M-series GPU) |
|---|---|---|
| Eevee, full res, 32 samples | 141-222 s/frame (avg ~170) | ~5.4 s/frame |
| Eevee, half res, 16 samples | ~52 s/frame | ~1-2 s/frame |
| Cycles CPU, 32 samples + OIDN | ~425 s/frame | n/a |
| Full 1905-frame episode (Eevee) | ~90 hours | ~3 hours |

Quality matches: cloud frame 400 vs the Mac's frame 400 is PSNR 56.6 dB (visually identical).
Frame 100 (volumetric haze) differs slightly, PSNR 30 dB.

## Verdict
The cloud is ~30x slower because Eevee runs on a software rasterizer. Use it for:
- building scenes (`build_scene.py`), stickman sequences (`gen_stick.py`, ~2.5 min for EP01),
  textures, voice, captions, audio, and the Remotion composite;
- single preview stills (1-4 min each) to check a shot before the Mac renders it.

Do the frame-sequence render on a GPU: Cam's Mac on the charger (overnight), or a rented
cloud GPU if the Mac should be fully out of the loop.

## Use
```bash
bash tools/cloud-blender/setup.sh
/tmp/bvenv/bin/python tools/cloud-blender/render_frames.py path/to/scene.blend /tmp/out 100,400 100 32
```
