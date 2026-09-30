# ===================================================================
# STAGE 1: Build (builder)
# ===================================================================
FROM oven/bun:1-alpine AS builder
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
ENV NODE_ENV=production
RUN bun run build

# ===================================================================
# STAGE 2: Production Server (runner)
# ===================================================================
FROM nginx:alpine AS runner

# Copiar archivos estáticos compilados desde la fase builder
COPY --from=builder /app/dist /usr/share/nginx/html

# Modificar el puerto por defecto de Nginx al 4321 para que Caddy pueda enrutar correctamente
RUN sed -i 's/listen  *80;/listen 4321;/' /etc/nginx/conf.d/default.conf

# Puerto expuesto (acorde al Caddyfile del VPS)
EXPOSE 4321

CMD ["nginx", "-g", "daemon off;"]
