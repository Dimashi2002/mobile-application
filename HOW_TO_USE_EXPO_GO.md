# How to Use Expo Go with Your App

## Current Issue: Expo SDK 54 Authentication Prompt

Expo SDK 54 requires you to either:
1. **Log in** with your Expo account, OR
2. **Proceed anonymously**

## Quick Solution

### In Your Terminal:

When you see this prompt:
```
? It is recommended to log in with your Expo account before proceeding.
  » - Use arrow-keys. Return to submit.
>   Log in
    Proceed anonymously
```

**Select "Proceed anonymously"** using arrow keys and press Enter.

This will allow you to use Expo Go without creating an Expo account.

## Steps to Connect Expo Go:

1. **Start Expo Server:**
   ```bash
   cd frontend
   npm start
   ```

2. **When prompted, select "Proceed anonymously"**

3. **Wait for QR code to appear** in your terminal

4. **Open Expo Go app** on your phone

5. **Scan the QR code** with Expo Go:
   - **Android**: Use the "Scan QR code" option in Expo Go
   - **iOS**: Use the Camera app to scan the QR code

6. **The app will load** in Expo Go

## Alternative: Use Tunnel Mode

If you're having network issues:

```bash
cd frontend
npm run start:tunnel
```

Then select "Proceed anonymously" when prompted.

## Alternative: Use Web Version

If Expo Go still doesn't work:

```bash
cd frontend
npm run web
```

Then open `http://localhost:8081` in your browser.

## Troubleshooting

### If QR code doesn't appear:
1. Make sure you selected "Proceed anonymously"
2. Wait for the bundling to complete
3. Check if there are any error messages

### If Expo Go can't connect:
1. Make sure your phone and computer are on the same Wi-Fi
2. Try tunnel mode: `npm run start:tunnel`
3. Update Expo Go app to the latest version
4. Check firewall settings

### If you see "Unverified app" warning:
- This is normal when proceeding anonymously
- Click "Continue" or "Proceed" in Expo Go
- The app will still work

## Quick Commands

```bash
# Start normally (will prompt for login/anonymous)
cd frontend && npm start

# Start with tunnel (works on different networks)
cd frontend && npm run start:tunnel

# Start on web (no phone needed)
cd frontend && npm run web
```

## Important Notes

- **Expo SDK 54** requires authentication or anonymous access
- You can always proceed anonymously - no account needed
- The app will work the same way either way
- If you want to publish to app stores later, you'll need an Expo account

