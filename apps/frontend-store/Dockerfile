# ===========================================================================
# Multi-Stage Build for React Frontend
# ===========================================================================
# WHY MULTI-STAGE FOR THE FRONTEND?
# Stage 1 installs Node dependencies and runs `vite build` to produce
# optimized static assets (HTML, CSS, JS). Stage 2 copies ONLY those
# static files into a tiny Nginx Alpine image (~25 MB). The final image
# contains no Node.js, no source code, and no node_modules — just the
# compiled output and a web server.
# ===========================================================================

# --- Stage 1: Build the React app ---
FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# --- Stage 2: Serve with Nginx ---
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
