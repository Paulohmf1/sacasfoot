#!/bin/bash
# el.sh <html> <roteiro> [host]
cd /tmp/t/el; GAME=$1 RUN=$2 HOSTN=${3:-sacasfoot} timeout ${T:-120} xvfb-run -a -s "-screen 0 1920x1080x24" node_modules/electron/dist/electron . --no-sandbox --disable-gpu 2>&1 | grep -v 'dbus\|gpu\|GPU\|vaInit\|ERROR:'
