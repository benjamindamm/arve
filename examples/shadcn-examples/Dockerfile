# Build the shadcn reference examples, then serve them at /<version>/… .
# The package manifest in extension-packages/ must use the same version and entries.
FROM node:22-alpine AS build
ARG ARVE_EXAMPLE_BASE
ARG ARVE_EXAMPLE_VERSION=1.0.0
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN case "$ARVE_EXAMPLE_VERSION" in \
      1.0.0) ARVE_EXAMPLE_BASE="${ARVE_EXAMPLE_BASE:-/1.0.0/}" npm run build ;; \
      2.0.0) test -f .bound/index.js && ARVE_EXAMPLE_BASE="${ARVE_EXAMPLE_BASE:-/2.0.0/}" npx --no-install vite build --config registry/vite.config.mjs && mv dist/2.0.0/* dist/ && rmdir dist/2.0.0 && cp dist/index.html dist/button.html ;; \
      *) exit 1 ;; \
    esac

FROM nginx:1.27-alpine
ARG ARVE_EXAMPLE_VERSION=1.0.0
ENV ARVE_EXAMPLE_VERSION=$ARVE_EXAMPLE_VERSION
# The Arve origin allowed to frame these examples (frame-ancestors). Set per deployment.
ENV ARVE_EXAMPLE_FRAME_ANCESTOR=http://127.0.0.1:3010
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
# Keep the published host port when nginx redirects the origin to the default example.
RUN printf 'absolute_redirect off;\n' > /etc/nginx/conf.d/redirects.conf
EXPOSE 80
