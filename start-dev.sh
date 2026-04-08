#!/usr/bin/env bash
export PATH="/Users/user/.nvm/versions/node/v20.18.3/bin:$PATH"
export NODE="/Users/user/.nvm/versions/node/v20.18.3/bin/node"
cd /Users/user/AfriTrustFinance
exec /Users/user/.nvm/versions/node/v20.18.3/bin/node node_modules/next/dist/bin/next dev --port 3000
