#!/usr/bin/env bash
set -e

cmd=$1
lang=$2

if [ "$cmd" = "sdk" ]; then
  if [ "$lang" = "ts" ]; then
    npx @openapitools/openapi-generator-cli generate \
      -i specs/openapi_mvp.yaml -g typescript-axios -o sdk/typescript
  else
    echo "Lenguaje no soportado en este script. Usa openapi-generator para tu target."
  fi
else
  echo "Uso: scripts/dev_setup.sh sdk ts"
fi
