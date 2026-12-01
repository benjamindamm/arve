#!/bin/sh
set -eu

: "${PAYLOAD_SECRET:?Set a stable, private PAYLOAD_SECRET before starting Arve.}"

if [ "${#PAYLOAD_SECRET}" -lt 32 ]; then
  echo 'PAYLOAD_SECRET must contain at least 32 characters.' >&2
  exit 1
fi

if [ -z "${DATABASE_URI:-}" ]; then
  DATABASE_URI="$(node docker/database-uri.mjs)"
  export DATABASE_URI
fi

# Existing reference content is preserved. Existing schemas are not upgraded here.
node --import tsx scripts/setup-reference.ts
exec "$@"
