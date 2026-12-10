# Build the shadcn reference examples, then serve them at /<version>/… .
# The package manifest in extension-packages/ must use the same version and entries.
FROM node:22-alpine AS build
ARG ARVE_EXAMPLE_BASE=
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN ARVE_EXAMPLE_BASE="$ARVE_EXAMPLE_BASE" npm run build

FROM nginx:1.27-alpine
ENV ARVE_EXAMPLE_VERSION=1.0.0
# The Arve origin allowed to frame these examples (frame-ancestors). Set per deployment.
ENV ARVE_EXAMPLE_FRAME_ANCESTOR=http://127.0.0.1:3010
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
