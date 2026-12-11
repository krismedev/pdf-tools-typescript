#!/usr/bin/env bash
set -euo pipefail

echo "1/3 Typechecking TypeScript..."
npm run typecheck

echo "2/3 Running unit tests..."
npm test

echo "3/3 Building dist/ for Cloudflare..."
npm run build

echo "Deploying dist/ to Cloudflare..."
npx wrangler deploy