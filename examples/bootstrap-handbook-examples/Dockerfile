# Static Bootstrap reference examples, served at /<version>/… without runtime dependencies.
FROM node:22-alpine AS build
# Kept for the shared static-artifact contract; this package uses relative asset URLs.
ARG ARVE_EXAMPLE_BASE=
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts
COPY site ./site
RUN mkdir -p dist/vendor \
    && cp -r site/. dist/ \
    && cp node_modules/bootstrap/dist/css/bootstrap.min.css dist/vendor/ \
    && cp node_modules/bootstrap/dist/js/bootstrap.bundle.min.js dist/vendor/ \
    && cp node_modules/bootstrap/LICENSE dist/vendor/BOOTSTRAP-LICENSE \
    && mkdir -p dist/vendor/icons \
    && cp node_modules/bootstrap-icons/icons/download.svg node_modules/bootstrap-icons/icons/x-lg.svg node_modules/bootstrap-icons/icons/check-circle.svg node_modules/bootstrap-icons/icons/heart.svg node_modules/bootstrap-icons/icons/heart-fill.svg dist/vendor/icons/ \
    && cp node_modules/bootstrap-icons/LICENSE dist/vendor/BOOTSTRAP-ICONS-LICENSE

FROM nginx:1.27-alpine
ENV ARVE_EXAMPLE_VERSION=1.1.0
ENV ARVE_EXAMPLE_FRAME_ANCESTOR=http://127.0.0.1:3010
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
