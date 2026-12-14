# 华羽先翔官网 · 一体化部署镜像
# 构建前端 + 零依赖 Node 服务器（含内容管理 API）

FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production \
    PORT=3000 \
    DATA_DIR=/app/data
# ADMIN_PASSWORD 请在运行时通过 -e ADMIN_PASSWORD=你的密码 传入
COPY --from=build /app/dist ./dist
COPY server ./server
RUN mkdir -p /app/data
EXPOSE 3000
VOLUME ["/app/data"]
CMD ["node", "server/index.mjs"]
