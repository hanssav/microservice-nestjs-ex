# Development (hot reload):

docker compose -f docker-compose.dev.yml up --build

Code berubah → otomatis restart
Logs langsung keliatan di terminal

# Production:

docker compose up --build

# Build optimized

bun run start:prod → node dist/main

Tips tambahan:
Kalau mau jalankan di background (tidak block terminal):

# Dev

docker compose -f docker-compose.dev.yml up --build -d

# Lihat logs

docker compose -f docker-compose.dev.yml logs -f

# Stop

docker compose -f docker-compose.dev.yml down
