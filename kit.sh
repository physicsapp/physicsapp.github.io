#!/bin/sh
# kit.sh old|new <open1.py arguments>: run a cold opening in Safari's older or newer engine
k=$1; shift; export LIBGL_ALWAYS_SOFTWARE=1
if [ "$k" = new ]; then exec chroot /opt/newkit env PROG=$PROG FEAT=${FEAT:-ServiceWorkerInstallEvent} LINGER=$LINGER LIMIT=${LIMIT:-60} LIBGL_ALWAYS_SOFTWARE=1 HOME=/tmp XDG_RUNTIME_DIR=/tmp sh -c 'cd /home/claude/cold && exec xvfb-run -a python3 ${PROG:-open1.py} "$@"' x "$@"
else exec xvfb-run -a /usr/bin/python3.12 ${PROG:-open1.py} "$@"; fi
