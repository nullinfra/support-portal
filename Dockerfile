FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY frontend ./frontend
COPY backend ./backend
COPY tsconfig.json ./
RUN npm run build && npm prune --omit=dev

FROM node:24-bookworm-slim
WORKDIR /app
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/frontend/dist ./frontend/dist
COPY backend ./backend
COPY prompts ./prompts
COPY package.json ./
USER node
ENV HOST=0.0.0.0 PORT=4100
EXPOSE 4100
CMD ["node","backend/server.ts"]
