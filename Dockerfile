FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY bin ./bin
COPY lib ./lib
RUN chmod +x /app/bin/vflow-mcp.mjs /app/bin/vflow-prompts.mjs
ENTRYPOINT ["node", "/app/bin/vflow-mcp.mjs"]
