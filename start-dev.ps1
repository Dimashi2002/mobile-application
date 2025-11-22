# PowerShell script to start Expo with network bypass
# This script bypasses SSL certificate validation for development

Write-Host "Starting Expo in offline mode to bypass network issues..." -ForegroundColor Green

# Set environment variable to bypass SSL verification (Windows PowerShell)
$env:NODE_TLS_REJECT_UNAUTHORIZED = "0"

# Start Expo in offline mode
npm run start:offline

