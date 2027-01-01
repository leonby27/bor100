#!/bin/zsh
# Start the local site and expose its loopback port only to a USB Quest.
cd "${0:A:h}" || exit 1
export PATH="/usr/local/bin:/opt/homebrew/bin:$HOME/Library/Android/sdk/platform-tools:$PATH"
export PORT=18433
url="http://localhost:$PORT/vr"
if ! command -v node >/dev/null || [[ ! -f dist/project.html ]]; then
  echo 'Не найден Node.js или сборка сайта bor100/dist.'
  exit 1
fi
echo "Бор 108 · Meta Quest 3"
node webgpu/serve.mjs > /dev/null &
server=$!
serial=''
cleanup(){
  if [[ -n "$serial" ]]; then
    adb -s "$serial" reverse --remove "tcp:$PORT" 2>/dev/null
  fi
  kill "$server" 2>/dev/null
  wait "$server" 2>/dev/null
}
trap cleanup EXIT
trap 'exit 0' INT TERM HUP
for attempt in {1..50}; do
  sleep .1
  kill -0 "$server" 2>/dev/null || exit 1
  if /usr/bin/curl --max-time 2 -fsS "http://127.0.0.1:$PORT/project.html" >/dev/null 2>&1; then
    break
  fi
done
echo "Прогулка на Mac и в очках — $url"
echo 'Оставьте это окно открытым. Для остановки нажмите Control+C.'
if ! command -v adb >/dev/null; then
  echo 'Для работы по USB установите Android SDK Platform Tools на Mac.'
  wait "$server"
  exit
fi
echo 'Подключите Quest по USB. В очках включите режим разработчика и разрешите отладку по USB.'
while kill -0 "$server" 2>/dev/null; do
  device=$(adb devices -l | awk '$2=="device" && /model:Quest/ && $1 !~ /:/ {print $1; exit}')
  if [[ -n "$device" ]] && adb -s "$device" reverse --no-rebind "tcp:$PORT" "tcp:$PORT"; then
    serial="$device"
    echo "Quest подключён. В браузере очков откройте $url и нажмите «Войти в VR»."
    wait "$server"
    exit
  fi
  sleep 2
done
