# syntax=docker/dockerfile:1
# OpenHarness product site: a static Next.js export served by nginx.
FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Baked into the static HTML (see src/config.ts).
ARG SITE_URL=https://openharness.tech
ARG APP_URL=https://app.openharness.tech
ARG OPENHARNESS_GA_ID=
ENV SITE_URL=$SITE_URL APP_URL=$APP_URL OPENHARNESS_GA_ID=$OPENHARNESS_GA_ID NEXT_TELEMETRY_DISABLED=1
RUN npm run lint && npm run typecheck && npm run build

FROM nginxinc/nginx-unprivileged:1.31.7-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build/security-headers.conf /etc/nginx/security-headers.conf
COPY --from=build /app/build/canonical.conf /etc/nginx/canonical.conf
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
