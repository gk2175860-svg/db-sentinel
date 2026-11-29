#!/bin/sh
# Entrypoint script for production nginx
# Substitutes environment variables in nginx config

set -e

# Substitute API_PROXY_TARGET in nginx config
envsubst '${API_PROXY_TARGET}' < /etc/nginx/conf.d/default.conf.template > /etc/nginx/conf.d/default.conf

# Start nginx
exec nginx -g "daemon off;"