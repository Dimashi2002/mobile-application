# Expo Go Troubleshooting Guide

## Issue: Cannot Open Expo Go

If you're having trouble opening Expo Go, try these solutions:

## Solution 1: Update Expo Go App

1. **Update Expo Go on your device:**
   - **Android**: Go to Google Play Store → Search "Expo Go" → Update
   - **iOS**: Go to App Store → Search "Expo Go" → Update

2. Make sure you have the latest version installed

## Solution 2: Use Tunnel Mode

If you're on different networks or having connection issues:

```bash
cd frontend
npm run start:tunnel
```

Or:
```bash
cd frontend
expo start --tunnel
```

This creates a tunnel that works even if your phone and computer are on different networks.

## Solution 3: Use LAN Mode

If you're on the same network:

```bash
cd frontend
npm run start:lan
```

Or:
```bash
cd frontend
expo start --lan
```

## Solution 4: Use Web Version (Alternative)

If Expo Go still doesn't work, you can test on web:

```bash
cd frontend
npm run web
```

Or:
```bash
cd frontend
expo start --web
```

Then open `http://localhost:8081` in your browser.

## Solution 5: Check Network Connection

1. Make sure your phone and computer are on the same Wi-Fi network
2. Disable VPN if you're using one
3. Check firewall settings - make sure port 8081 is not blocked

## Solution 6: Clear Expo Cache

```bash
cd frontend
npx expo start --clear
```

## Solution 7: Restart Expo Server

1. Stop the current server (Ctrl+C)
2. Clear cache and restart:
```bash
cd frontend
npx expo start --clear
```

## Solution 8: Check Expo SDK Compatibility

If Expo Go still doesn't work with SDK 54, you might need to:
1. Check if your Expo Go app version supports SDK 54
2. Or downgrade to a supported SDK version (like SDK 51 or 52)

## Quick Commands

```bash
# Start with tunnel (works on different networks)
cd frontend && expo start --tunnel

# Start with LAN (same network)
cd frontend && expo start --lan

# Start on web
cd frontend && expo start --web

# Clear cache and start
cd frontend && npx expo start --clear
```

## Still Not Working?

1. Check the Expo Go app version on your device
2. Make sure it supports Expo SDK 54
3. Try using the web version as a temporary solution
4. Consider using Expo Development Build instead of Expo Go

