Coba langkah ini urut:

1. Force quit Docker:

bash
killall -9 Docker

# 2. Buka Docker lagi:

bash
open /Applications/Docker.app
Tunggu 60 detik.

Kalau masih crash, bersihkan Docker socket:

bash
rm -f ~/Library/Containers/com.docker.docker/Data/vms/0/docker.sock
open /Applications/Docker.app

Kalau masih crash, reset dari terminal:

bash

# Stop semua proses Docker

killall -9 Docker DockerHelper com.docker.backend

# Hapus state yang corrupt

rm -rf ~/Library/Containers/com.docker.docker/Data/vms/0
rm -rf ~/Library/Group\ Containers/group.com.docker/pki

# Buka lagi

open /Applications/Docker.app

Kalau semua gagal — uninstall & reinstall:

bash

# Uninstall bersih

/Applications/Docker.app/Contents/MacOS/uninstall

# Download ulang

open https://www.docker.com/products/docker-desktop
