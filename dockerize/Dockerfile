FROM node:22.24.0-alpine3.24
RUN npm install -g http-server
RUN apk update; apk upgrade; apk add nginx
WORKDIR /app
COPY app.js index.html nginx.conf core.sh ./
EXPOSE 80
ENTRYPOINT ["/bin/ash","/app/core.sh"]
