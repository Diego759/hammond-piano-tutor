#!/bin/bash
# Piano Maestro — macOS / Linux launcher.
# Double-click this file in Finder. (If macOS refuses the first time:
# right-click → Open, or run  chmod +x start-piano-maestro.command)
#
# It serves the folder over http://localhost so the MICROPHONE works —
# browsers block mic access on file:// pages, which is the whole reason
# this script exists.

cd "$(dirname "$0")" || exit 1
PORT=7920

PY=""
for c in python3 python; do
  if command -v "$c" >/dev/null 2>&1; then PY="$c"; break; fi
done
if [ -z "$PY" ]; then
  echo "Python 3 is needed to serve the files."
  echo "Install it with:  brew install python3"
  echo "(or open index.html directly — everything works except the microphone)"
  read -r -p "Press return to close."
  exit 1
fi

# if something is already on the port, just open the browser at it
if command -v lsof >/dev/null 2>&1 && lsof -i :$PORT >/dev/null 2>&1; then
  echo "Something is already serving port $PORT — opening that."
else
  "$PY" -m http.server "$PORT" >/dev/null 2>&1 &
  SERVER=$!
  trap 'kill $SERVER 2>/dev/null' EXIT INT TERM
  sleep 1
fi

if command -v open >/dev/null 2>&1; then open "http://localhost:$PORT/index.html"
elif command -v xdg-open >/dev/null 2>&1; then xdg-open "http://localhost:$PORT/index.html"
else echo "Open http://localhost:$PORT/index.html in your browser."
fi

cat <<EOF

  Piano Maestro is running at http://localhost:$PORT/

  To play a real acoustic piano: click the input chip in the top bar
  until it says "Microphone", and allow microphone access.
  Then tune it in Settings -> How you play.

  Chrome or Edge are the safe choice if you use a MIDI keyboard;
  Safari's Web MIDI support is patchy. The microphone works everywhere.

  Keep this window open while you practise. Close it (or press Ctrl-C)
  to stop the server.

EOF

wait
