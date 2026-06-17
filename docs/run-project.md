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

## start

docker compose -f docker-compose.dev.yml up

## build

docker compose -f docker-compose.dev.yml up --build -d

# Lihat logs

docker compose -f docker-compose.dev.yml logs -f

# Stop

docker compose -f docker-compose.dev.yml down

cat > DOCKER_COMMANDS.md << 'EOF'

# Docker Commands

## Start

| Command                                       | Description                           |
| --------------------------------------------- | ------------------------------------- |
| `docker compose up`                           | Start all services (logs in terminal) |
| `docker compose up -d`                        | Start all services in background      |
| `docker compose up --build`                   | Start + rebuild images                |
| `docker compose -f docker-compose.dev.yml up` | Start with dev config                 |

## Stop

| Command                  | Description               |
| ------------------------ | ------------------------- |
| `docker compose down`    | Stop all services         |
| `docker compose down -v` | Stop all + remove volumes |

## Restart

| Command                               | Description          |
| ------------------------------------- | -------------------- |
| `docker compose restart`              | Restart all services |
| `docker compose restart user-service` | Restart one service  |

## Logs

| Command                               | Description               |
| ------------------------------------- | ------------------------- |
| `docker compose logs -f`              | View all logs (real-time) |
| `docker compose logs -f user-service` | View one service logs     |

## Status

| Command        | Description             |
| -------------- | ----------------------- |
| `docker ps`    | List running containers |
| `docker ps -a` | List all containers     |

EOF
