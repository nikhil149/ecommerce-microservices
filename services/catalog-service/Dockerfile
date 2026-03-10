# ===========================================================================
# Multi-Stage Build for Catalog Service
# ===========================================================================
# WHY MULTI-STAGE?
# Stage 1 (builder) installs ALL dependencies including devDependencies and
# any native build toolchains. Stage 2 copies only the production artifacts
# into a minimal Alpine image, dramatically reducing the final image size
# (often 5-10x smaller) and shrinking the attack surface.
# ===========================================================================

# --- Stage 1: Build ---
FROM node:20-alpine AS builder
WORKDIR /app

# Copy package files first to leverage Docker layer caching.
# If dependencies haven't changed, Docker reuses the cached layer
# and skips `npm install`, making rebuilds much faster.
COPY package*.json ./
RUN npm install --production

COPY . .

# --- Stage 2: Production ---
FROM node:20-alpine
WORKDIR /app

# Run as a non-root user for security
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

COPY --from=builder /app .

USER appuser

EXPOSE 3001

CMD ["node", "src/index.js"]
