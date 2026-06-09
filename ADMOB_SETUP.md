# AdMob Setup Guide for Speed Quiz

Your game now has AdMob ads integrated! Here's how to set it up with real Ad Unit IDs to start earning money.

---

## Current Status

✅ **AdMob Package Installed**: `expo-ads-admob`  
✅ **Banner Ads**: Integrated at bottom of game screen  
✅ **Interstitial Ads**: Integrated between games (50% frequency)  
✅ **Test Ad Unit IDs**: Currently using Google test IDs

---

## Step 1: Create Google AdMob Account

1. Go to [AdMob.google.com](https://admob.google.com)
2. Sign in with your Google account
3. Click **"Get started"**
4. Follow the setup wizard

---

## Step 2: Create an App in AdMob

1. In AdMob dashboard, click **"Apps"** → **"Add App"**
2. Select **"Android"** as platform
3. Enter app name: **"Speed Quiz"**
4. Accept policies and click **"Create"**
5. You'll get an **App ID** (looks like: `ca-app-pub-xxxxxxxxxxxxxxxx~zzzzzzzzzz`)

---

## Step 3: Create Ad Units

### Banner Ad Unit
1. Click **"Ad units"** → **"Create ad unit"**
2. Select **"Banner"** format
3. Name: **"Game Screen Banner"**
4. Copy the **Ad Unit ID** (looks like: `ca-app-pub-xxxxxxxxxxxxxxxx/yyyyyyyyyy`)

### Interstitial Ad Unit
1. Click **"Ad units"** → **"Create ad unit"**
2. Select **"Interstitial"** format
3. Name: **"Game Over Interstitial"**
4. Copy the **Ad Unit ID**

### Rewarded Ad Unit (Optional)
1. Click **"Ad units"** → **"Create ad unit"**
2. Select **"Rewarded"** format
3. Name: **"Rewarded Second Life"**
4. Copy the **Ad Unit ID**

---

## Step 4: Update Your App with Real Ad Unit IDs

Open this file: `/home/ubuntu/speed-quiz-game/hooks/use-admob-ads.ts`

Replace the test Ad Unit IDs with your real ones:

```typescript
// BEFORE (Test IDs - currently in use)
export const TEST_BANNER_AD_UNIT_ID = "ca-app-pub-3940256099942544/6300978111";
export const TEST_INTERSTITIAL_AD_UNIT_ID = "ca-app-pub-3940256099942544/1033173712";
export const TEST_REWARDED_AD_UNIT_ID = "ca-app-pub-3940256099942544/5224354917";

// AFTER (Your Real IDs - replace with your actual Ad Unit IDs)
export const TEST_BANNER_AD_UNIT_ID = "ca-app-pub-YOUR_BANNER_ID_HERE";
export const TEST_INTERSTITIAL_AD_UNIT_ID = "ca-app-pub-YOUR_INTERSTITIAL_ID_HERE";
export const TEST_REWARDED_AD_UNIT_ID = "ca-app-pub-YOUR_REWARDED_ID_HERE";
```

---

## Step 5: Build APK and Test

1. Build the APK with your real Ad Unit IDs
2. Install on your Android phone
3. Play the game
4. You should see real ads (not test ads)

---

## Important Notes

⚠️ **Do NOT use test Ad Unit IDs in production!**
- Test IDs are for development only
- Using test IDs in production violates AdMob policies
- Your account could be suspended

✅ **Use test IDs ONLY during development**
- Replace with real IDs before publishing

---

## How Ads Work in Your Game

### Banner Ads
- Shows at the bottom of the game screen
- Visible while playing
- Earns money per impression

### Interstitial Ads
- Full-screen ad between games
- Shows 50% of the time when "Play Again" is clicked
- Earns more money than banner ads

### Rewarded Ads (Optional)
- Video ad that users can watch for a reward
- Currently not implemented, but the hook is ready
- Highest paying ad type

---

## Earnings Timeline

| Stage | Ad Unit IDs | Status |
| :--- | :--- | :--- |
| **Development** | Test IDs | ✅ Currently here |
| **Before Publishing** | Replace with real IDs | Next step |
| **After Publishing** | Real IDs | Earning money! |

---

## Troubleshooting

**Ads not showing?**
- Make sure you're using test IDs during development
- Check that AdMob App ID is correct in `app.config.ts`
- Verify Ad Unit IDs are correctly entered

**No earnings?**
- Ensure you're using REAL Ad Unit IDs (not test IDs)
- Wait 24 hours for ads to start showing
- Check AdMob dashboard for earnings

---

## Next Steps

1. ✅ Create AdMob account
2. ✅ Create app in AdMob
3. ✅ Create ad units
4. ⏭️ **Replace test IDs with real IDs** (you are here)
5. ⏭️ Build APK
6. ⏭️ Test on your phone
7. ⏭️ Share with friends and YouTube
8. ⏭️ Start earning! 💰

---

**Questions?** Check [AdMob Help Center](https://support.google.com/admob)
