# Build from the repository root. All registry sources are pinned by prepare.mjs.
FROM node:22-alpine AS registry
WORKDIR /arve/examples/shadcn-examples
COPY examples/shadcn-examples/package*.json ./
RUN npm ci --no-audit --no-fund
COPY examples/shadcn-examples/src ./src
COPY examples/shadcn-examples/registry ./registry
COPY examples/shadcn-handbook/site-1.0.0 ../shadcn-handbook/site-1.0.0
COPY examples/shadcn-accordion/Inter-LICENSE.txt ../shadcn-accordion/Inter-LICENSE.txt
COPY extension-packages/dev.arve.shadcn-examples/2.0.0 ../../extension-packages/dev.arve.shadcn-examples/2.0.0
COPY src/contracts/libraries/shadcn/30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90/package/library ../../src/contracts/libraries/shadcn/30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90/package/library
COPY src/docs/*.css ../../src/docs/
COPY src/docs/comparisons/*.css ../../src/docs/comparisons/
RUN npm run build:registry && npm run build:comparisons && npm run build:spacing && npm run build:motion && npm run build:interaction

FROM node:22-alpine AS loading
WORKDIR /app
COPY examples/loading-patterns/package*.json ./
RUN npm ci --ignore-scripts --no-audit --no-fund
COPY examples/loading-patterns/src ./src
COPY examples/loading-patterns/index.html examples/loading-patterns/tsconfig.json examples/loading-patterns/vite.config.ts ./
RUN ARVE_EXAMPLE_BASE=/loading/1.0.0/ npm run build

FROM nginx:1.27-alpine
ENV ARVE_EXAMPLE_FRAME_ANCESTOR=http://127.0.0.1:3010
COPY examples/shadcn-examples/nginx/reference.conf.template /etc/nginx/templates/default.conf.template
COPY --from=registry /arve/examples/shadcn-examples/dist /srv/examples/
COPY --from=loading /app/dist /srv/examples/loading/1.0.0/
COPY examples/shadcn-accordion/site-1.0.0 /srv/studies/shadcn-accordion/1.0.0/
COPY examples/shadcn-icons/site-1.0.0 /srv/studies/shadcn-icons/1.0.0/
COPY examples/shadcn-shape-layers/site /srv/studies/shadcn-form-und-ebenen/1.0.2/
COPY examples/shadcn-typography/site-1.0.2 /srv/studies/shadcn-typografie/1.0.2/
EXPOSE 80 8080
