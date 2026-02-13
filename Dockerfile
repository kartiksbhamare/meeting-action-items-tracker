# Build client
FROM node:20-alpine AS client
WORKDIR /app/client
COPY client/package*.json ./
RUN npm ci
COPY client/ ./
RUN npm run build

# Server
FROM node:20-alpine
WORKDIR /app
COPY server/package*.json ./
RUN npm ci --omit=dev
COPY server/ ./
# Place built client at /client/dist so server/src can find ../../client/dist
COPY --from=client /app/client/dist /client/dist

ENV NODE_ENV=production
ENV SERVE_CLIENT=true

EXPOSE 3001

CMD ["node", "src/index.js"]
