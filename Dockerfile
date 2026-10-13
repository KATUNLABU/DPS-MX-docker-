# ===================================================================
# STAGE 1: Dependencias completas para compilación (deps)
# ===================================================================
FROM oven/bun:1-alpine AS deps
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# ===================================================================
# STAGE 2: Compilación de la Aplicación Astro (builder)
# ===================================================================
FROM oven/bun:1-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NODE_ENV=production
RUN bun run build

# ===================================================================
# STAGE 3: Dependencias de Runtime puras (prod-deps)
# ===================================================================
FROM oven/bun:1-alpine AS prod-deps
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --production --frozen-lockfile

# ===================================================================
# STAGE 4: Imagen final de Producción (runner)
# ===================================================================
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=4321

COPY --chown=node:node --from=prod-deps /app/node_modules ./node_modules
COPY --chown=node:node --from=builder /app/dist ./dist
COPY --chown=node:node --from=builder /app/package.json ./package.json
COPY --chown=node:node --from=builder /app/src/data/machines.json ./src/data/machines.json

RUN mkdir -p /app/dist/client/uploads && chown -R node:node /app/dist/client/uploads

USER node

EXPOSE 4321

CMD ["node", "./dist/server/entry.mjs"]
