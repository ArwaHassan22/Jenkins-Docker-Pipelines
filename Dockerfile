
# Stage 1: Build
FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json .

RUN npm install --omit=dev

COPY server.js .

# Stage 2: Production
FROM node:22-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

COPY --from=builder /app/package.json .
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/server.js .

EXPOSE 3000

CMD ["node", "server.js"]

