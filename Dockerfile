# Serves the built site with start.mjs: docker build -t virtual-lab . && docker run -p 8080:8080 virtual-lab
FROM node:22-alpine
WORKDIR /site
COPY . .
EXPOSE 8080
CMD ["node", "start.mjs", "--host", "0.0.0.0", "--port", "8080"]
