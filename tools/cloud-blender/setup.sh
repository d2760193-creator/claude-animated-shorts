#!/usr/bin/env bash
# Headless Blender (bpy from PyPI) for the Claude cloud container. No GPU there:
# Eevee runs on Mesa's software renderer (llvmpipe). Match the Mac's Blender version.
set -euo pipefail
BPY_VERSION="${BPY_VERSION:-5.3.1}"   # Cam's Mac runs Blender 5.3
apt-get install -y -q libegl1 libegl-mesa0 libgl1-mesa-dri mesa-vulkan-drivers \
  libxkbcommon0 libsm6 libxi6 libxxf86vm1 libxfixes3 libxrender1 >/dev/null
uv venv -q -p 3.13 /tmp/bvenv
/tmp/bvenv/bin/python -m ensurepip -q 2>/dev/null || true
uv pip install -q --python /tmp/bvenv/bin/python "bpy==${BPY_VERSION}" pillow numpy
/tmp/bvenv/bin/python -c "import bpy; print('Blender', bpy.app.version_string)"
