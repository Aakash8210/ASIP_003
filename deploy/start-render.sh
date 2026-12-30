#!/usr/bin/env bash
set -euo pipefail

# Refuse deployment with missing production configuration.
: "${MONGODB_URI:?Set the hosted MongoDB connection string in Render}"
: "${JWT_SECRET:?Set a strong secret in Render}"
: "${ALLOWED_ORIGINS:?Set the exact Vercel frontend origin in Render}"

export PORT="${PORT:-10000}"
# Never expose the internal, unauthenticated inference API to the internet.
export AI_SERVICE_URL=http://127.0.0.1:8000
export AI_SERVICE_HOST=127.0.0.1
export AI_SERVICE_PORT=8000

ai_pid=
api_pid=
cleanup() {
  if [[ -n "$api_pid" ]]; then kill -TERM "$api_pid" 2>/dev/null || true; fi
  if [[ -n "$ai_pid" ]]; then kill -TERM "$ai_pid" 2>/dev/null || true; fi
  wait || true
}
trap cleanup EXIT
trap 'exit 143' TERM
trap 'exit 130' INT

cd /app/ai-service
python -m uvicorn app.main:app --host "$AI_SERVICE_HOST" --port "$AI_SERVICE_PORT" &
ai_pid=$!

cd /app/backend
node server.js &
api_pid=$!

# If either application exits, stop its peer and let Render restart the container.
wait -n "$api_pid" "$ai_pid"
