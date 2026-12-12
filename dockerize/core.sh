#!/bin/ash
node app.js 2>&1 >/tmp/backend.log &
http-server 2>&1 >/tmp/frontend.log &
nginx -c /app/nginx.conf -g "daemon off;"
