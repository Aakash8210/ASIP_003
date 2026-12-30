FROM node:24-bookworm-slim AS node-build
WORKDIR /build
COPY backend/package.json backend/package-lock.json ./
RUN npm ci --omit=dev

FROM python:3.14-slim-bookworm
WORKDIR /app
RUN apt-get update \
    && apt-get install -y --no-install-recommends libstdc++6 libgomp1 \
    && rm -rf /var/lib/apt/lists/*
COPY --from=node-build /usr/local/bin/node /usr/local/bin/node

COPY ai-service/requirements.txt /app/ai-service/requirements.txt
RUN pip install --no-cache-dir -r /app/ai-service/requirements.txt

COPY --from=node-build /build/node_modules /app/backend/node_modules
COPY backend/package.json backend/server.js /app/backend/
COPY backend/src /app/backend/src
COPY ai-service/app /app/ai-service/app
COPY ai-service/models/face_detection_yunet_2023mar.onnx /app/ai-service/models/face_detection_yunet_2023mar.onnx
COPY deploy/start-render.sh /app/start-render.sh

ENV NODE_ENV=production \
    PYTHONUNBUFFERED=1 \
    AI_SERVICE_ENV=production \
    OPENBLAS_NUM_THREADS=1 \
    OMP_NUM_THREADS=1

RUN useradd --create-home --uid 10001 asip
USER asip
EXPOSE 10000
CMD ["bash", "/app/start-render.sh"]
