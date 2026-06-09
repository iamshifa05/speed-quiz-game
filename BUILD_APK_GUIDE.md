# How to Build & Install Your Speed Quiz APK

Your game is now ready to build! Follow these steps to create the APK file and install it on your Android phone.

---

## Option 1: Using Expo Cloud Build (Easiest - Recommended) ⭐

### Step 1: Install Expo CLI
```bash
npm install -g eas-cli
```

### Step 2: Login to Expo
```bash
eas login
```
- Use your Google account or create an Expo account
- Follow the prompts

### Step 3: Configure Your Project
```bash
eas build:configure
```
- Select **"Android"** when asked
- Accept defaults for other options

### Step 4: Build the APK
```bash
eas build --platform android --local
```
- This will build your APK locally
- Wait for it to complete (5-15 minutes depending on your internet)

### Step 5: Download the APK
- The APK will be generated in your project folder
- Look for a file named: `speed-quiz-game-*.apk`
- Download it to your computer

### Step 6: Transfer to Your Phone
- Connect your Android phone via USB
- Or use a file sharing service (Google Drive, WhatsApp, etc.)
- Transfer the APK file to your phone

### Step 7: Install on Your Phone
1. On your phone, go to **Settings** → **Security**
2. Enable **"Unknown Sources"** or **"Install Unknown Apps"**
3. Open your file manager
4. Find the APK file
5. Tap it to install
6. Tap **"Install"**
7. Wait for installation to complete
8. Open the app and start playing! 🎮

---

## Option 2: Using Expo Go (Quick Testing)

If you just want to test quickly without building APK:

### Step 1: Install Expo Go
- Download **"Expo Go"** app from Google Play Store on your phone

### Step 2: Start Dev Server
```bash
npm run dev
```

### Step 3: Scan QR Code
- In Expo Go, tap **"Scan QR code"**
- Scan the QR code shown in your terminal
- Your game will load instantly!

**Note:** This is for testing only. To share with friends, you need the APK from Option 1.

---

## Troubleshooting

### APK won't install
- Make sure you enabled **"Unknown Sources"** in Security settings
- Try clearing your phone's cache
- Restart your phone and try again

### Ads not showing
- Make sure you replaced the test Ad Unit IDs with your real ones
- Wait 24 hours for ads to start appearing in AdMob
- Check AdMob dashboard for any issues

### Game crashes
- Check that all dependencies are installed: `npm install`
- Try rebuilding: `eas build --platform android --local`

---

## After Installation

### Test the Game
1. Open Speed Quiz on your phone
2. Tap **"Play"**
3. Answer 10 questions
4. You should see ads:
   - **Banner ad** at the bottom during gameplay
   - **Interstitial ad** (full screen) when you click "Play Again"

### Share with Friends
1. Send the APK file via WhatsApp, Telegram, or email
2. They can install it the same way
3. Each download = potential earnings! 💰

### Monitor Your Earnings
1. Go to [AdMob.google.com](https://admob.google.com)
2. Check your dashboard for earnings
3. Earnings appear after 24 hours

---

## Next Steps

1. ✅ Update Ad Unit IDs (Done!)
2. ⏭️ **Build APK using Option 1** (you are here)
3. ⏭️ Install on your phone
4. ⏭️ Test the game
5. ⏭️ Share with friends & YouTube
6. ⏭️ Start earning! 💰

---

**Ready to build?** Run this command:
```bash
eas build --platform android --local
```

Let me know when you're done and I'll help with the next steps!
