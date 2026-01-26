#!/bin/bash
# Workaround script for uv_interface_addresses error on macOS

cd "/Users/jennyvanshtein/Documents/Work/Curser Ai/projects/portfolio"

# Clean cache
rm -rf .next node_modules/.cache .turbo

# Set environment variables to bypass network interface detection
export NODE_OPTIONS="--no-warnings"
export HOSTNAME="127.0.0.1"
export PORT="3000"

# Start the dev server
npm run dev
