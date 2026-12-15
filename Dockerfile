# syntax=docker/dockerfile:1
ARG NODE_VERSION=22.23.5
FROM node:${NODE_VERSION}-bookworm-slim AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
RUN apt-get update && apt-get upgrade -y --no-install-recommends \
    && rm -rf /var/lib/apt/lists/*

FROM base AS dependencies
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM dependencies AS build
COPY . .
# Build without access to an installation's database or production secrets.
ARG ARVE_VERIFIED_BUILD
RUN if [ -n "$ARVE_VERIFIED_BUILD" ]; then \
      echo "$ARVE_VERIFIED_BUILD  verified/editorial-build.tar" | sha256sum --check - && \
      tar -xf verified/editorial-build.tar; \
    else \
      PAYLOAD_SECRET=arve-build-placeholder-not-a-runtime-secret \
      DATABASE_URI=postgresql://build:build@127.0.0.1:5432/build npm run build; \
    fi
RUN npm prune --omit=dev --no-audit --no-fund && rm -rf .next/cache

FROM base AS runtime
ARG ARVE_VERSION=development
ARG ARVE_REVISION=unknown
LABEL org.opencontainers.image.title="Arve" \
      org.opencontainers.image.description="UX-Handbuch für Teams und Agenten" \
      org.opencontainers.image.source="https://github.com/benjamindamm/arve" \
      org.opencontainers.image.version="${ARVE_VERSION}" \
      org.opencontainers.image.revision="${ARVE_REVISION}"
ENV NODE_ENV=production PORT=3010
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/.next ./.next
COPY --from=build --chown=node:node /app/public ./public
# Payload initialization and runtime contract/skill reads need these files.
COPY --from=build --chown=node:node /app/src ./src
COPY --from=build --chown=node:node /app/scripts ./scripts
COPY --from=build --chown=node:node /app/.agents ./.agents
COPY --from=build --chown=node:node /app/docs ./docs
COPY --from=build --chown=node:node /app/docker ./docker
COPY --from=build --chown=node:node /app/package.json /app/package-lock.json /app/next.config.mjs /app/tsconfig.json ./
COPY --chmod=755 docker/entrypoint.sh /usr/local/bin/arve-entrypoint
RUN mkdir -p /app/media && chown node:node /app/media
# Builds happen in CI. Do not ship the global package manager and its dependencies.
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack \
    /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack
USER node
EXPOSE 3010
HEALTHCHECK --interval=30s --timeout=10s --start-period=180s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+'/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
ENTRYPOINT ["arve-entrypoint"]
CMD ["node", "node_modules/next/dist/bin/next", "start", "--hostname", "0.0.0.0"]
