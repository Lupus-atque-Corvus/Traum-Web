FROM node:22-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY package.json lib.js server.js admin.js ./
COPY public ./public
RUN mkdir -p /app/data && chown -R node:node /app
USER node
ENV DATA_DIR=/app/data PORT=3000 HOST=0.0.0.0
VOLUME ["/app/data"]
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s CMD wget -qO- http://127.0.0.1:3000/healthz || exit 1
CMD ["node", "--disable-warning=ExperimentalWarning", "server.js"]
