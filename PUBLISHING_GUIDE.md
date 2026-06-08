# Speed Quiz - Publishing Guide

This guide will walk you through the process of integrating AdMob ads and publishing your Speed Quiz game to the Google Play Store.

---

## Phase 1: AdMob Setup (5-10 minutes)

### Step 1.1: Create a Google AdMob Account

1. Go to [AdMob.google.com](https://admob.google.com)
2. Sign in with your Google account (create one if needed)
3. Click **"Get started"** and follow the setup wizard
4. Provide your app information and accept the terms

### Step 1.2: Create an AdMob App

1. In AdMob dashboard, click **"Apps"** → **"Add App"**
2. Select **"Android"** as the platform
3. Enter your app name: **"Speed Quiz"**
4. Accept Google Play policies and click **"Create"**

### Step 1.3: Create Ad Units

You'll need to create three types of ad units for monetization:

#### Banner Ads (Bottom of Game Screen)
1. Click **"Ad units"** → **"Create ad unit"**
2. Select **"Banner"** as the ad format
3. Name: **"Game Screen Banner"**
4. Copy the **Ad Unit ID** (looks like: `ca-app-pub-xxxxxxxxxxxxxxxx/yyyyyyyyyy`)

#### Interstitial Ads (Between Games)
1. Click **"Ad units"** → **"Create ad unit"**
2. Select **"Interstitial"** as the ad format
3. Name: **"Game Over Interstitial"**
4. Copy the **Ad Unit ID**

#### Rewarded Video Ads (Second Life)
1. Click **"Ad units"** → **"Create ad unit"**
2. Select **"Rewarded"** as the ad format
3. Name: **"Rewarded Second Life"**
4. Copy the **Ad Unit ID**

### Step 1.4: Get Your App ID

1. In AdMob dashboard, go to **"Apps"**
2. Find your "Speed Quiz" app
3. Copy the **App ID** (looks like: `ca-app-pub-xxxxxxxxxxxxxxxx~zzzzzzzzzz`)

---

## Phase 2: Integrate AdMob into Your App (15-20 minutes)

### Step 2.1: Install Google Mobile Ads Package

```bash
cd /home/ubuntu/speed-quiz-game
npx expo install google-mobile-ads-react-native
```

### Step 2.2: Update app.config.ts

Add your AdMob App ID to `app.config.ts`:

```typescript
// In the plugins array, add:
[
  "google-mobile-ads-react-native",
  {
    androidAppId: "ca-app-pub-xxxxxxxxxxxxxxxx~zzzzzzzzzz",
  },
]
```

### Step 2.3: Create an AdMob Hook

Create a new file: `hooks/use-admob.ts`

```typescript
import { useEffect } from "react";
import { mobileAds, BannerAd, BannerAdSize, InterstitialAd, AdEventType, RewardedAd } from "google-mobile-ads-react-native";

// Initialize Mobile Ads SDK
export function useAdMobInit() {
  useEffect(() => {
    mobileAds()
      .initialize()
      .catch((error) => console.error("AdMob initialization error:", error));
  }, []);
}

// Banner Ad IDs (replace with your Ad Unit IDs)
export const BANNER_AD_UNIT_ID = "ca-app-pub-3940256099942544/6300978111"; // Test ID
export const INTERSTITIAL_AD_UNIT_ID = "ca-app-pub-3940256099942544/1033173712"; // Test ID
export const REWARDED_AD_UNIT_ID = "ca-app-pub-3940256099942544/5224354917"; // Test ID

// Load and show interstitial ads
export async function loadAndShowInterstitialAd() {
  try {
    const interstitialAd = InterstitialAd.createForAdRequest(INTERSTITIAL_AD_UNIT_ID);
    await interstitialAd.load();
    await interstitialAd.show();
  } catch (error) {
    console.error("Interstitial ad error:", error);
  }
}

// Load and show rewarded ads
export async function loadAndShowRewardedAd() {
  try {
    const rewardedAd = RewardedAd.createForAdRequest(REWARDED_AD_UNIT_ID);
    await rewardedAd.load();
    await rewardedAd.show();
  } catch (error) {
    console.error("Rewarded ad error:", error);
  }
}
```

### Step 2.4: Add Banner Ads to Game Screen

Update `app/(tabs)/game-screen.tsx`:

```typescript
import { BannerAd, BannerAdSize } from "google-mobile-ads-react-native";
import { BANNER_AD_UNIT_ID } from "@/hooks/use-admob";

// Add this at the bottom of the game screen (before closing ScreenContainer):
<View className="mt-4">
  <BannerAd
    unitId={BANNER_AD_UNIT_ID}
    size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
    requestOptions={{
      requestNonPersonalizedAdsOnly: false,
    }}
  />
</View>
```

### Step 2.5: Show Interstitial Ads Between Games

Update `app/(tabs)/game-over-screen.tsx`:

```typescript
import { loadAndShowInterstitialAd } from "@/hooks/use-admob";

const handlePlayAgainPress = async () => {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  
  // Show ad 50% of the time
  if (Math.random() > 0.5) {
    await loadAndShowInterstitialAd();
  }
  
  startGame();
};
```

---

## Phase 3: Build for Google Play Store (10-15 minutes)

### Step 3.1: Create a Google Play Developer Account

1. Go to [Google Play Console](https://play.google.com/console)
2. Click **"Create account"** and sign in with your Google account
3. Pay the **$25 one-time registration fee**
4. Complete your developer profile

### Step 3.2: Create an App on Google Play Console

1. Click **"Create app"**
2. Enter app name: **"Speed Quiz"**
3. Select "Games" as the app type
4. Accept policies and click **"Create app"**

### Step 3.3: Fill in App Details

1. **App access**: Select "Full app"
2. **Category**: Select "Trivia" or "Puzzle"
3. **Content rating**: Complete the questionnaire
4. **Target audience**: Select "Teens and up"

### Step 3.4: Build the APK

In your terminal:

```bash
cd /home/ubuntu/speed-quiz-game

# Build for Android
eas build --platform android --profile preview

# This will generate an APK file
```

### Step 3.5: Upload to Google Play Console

1. In Google Play Console, go to **"Release"** → **"Production"**
2. Click **"Create new release"**
3. Upload your APK file
4. Add release notes: "Initial release of Speed Quiz - a fast-paced trivia game!"
5. Review and publish

---

## Phase 4: Replace Test Ad IDs with Real Ad IDs (Important!)

**⚠️ CRITICAL**: Before publishing to Google Play Store, replace the test Ad Unit IDs with your real ones:

In `hooks/use-admob.ts`, replace:

```typescript
// OLD (Test IDs)
export const BANNER_AD_UNIT_ID = "ca-app-pub-3940256099942544/6300978111";
export const INTERSTITIAL_AD_UNIT_ID = "ca-app-pub-3940256099942544/1033173712";
export const REWARDED_AD_UNIT_ID = "ca-app-pub-3940256099942544/5224354917";
```

With your real Ad Unit IDs from AdMob:

```typescript
// NEW (Your Real IDs)
export const BANNER_AD_UNIT_ID = "ca-app-pub-xxxxxxxxxxxxxxxx/yyyyyyyyyy";
export const INTERSTITIAL_AD_UNIT_ID = "ca-app-pub-xxxxxxxxxxxxxxxx/yyyyyyyyyy";
export const REWARDED_AD_UNIT_ID = "ca-app-pub-xxxxxxxxxxxxxxxx/yyyyyyyyyy";
```

---

## Phase 5: Monitor Your Earnings

1. Go to [AdMob.google.com](https://admob.google.com)
2. Check your **"Earnings"** dashboard
3. View daily, weekly, and monthly revenue
4. Earnings are typically paid monthly via AdSense

---

## Monetization Tips

### Maximize Revenue

1. **Frequency Capping**: Don't show ads too frequently (users will uninstall)
2. **Strategic Placement**: Show interstitial ads between games, not during gameplay
3. **Rewarded Ads**: Offer a "second life" for watching a rewarded video
4. **Banner Ads**: Keep them at the bottom to minimize distraction

### Recommended Ad Strategy for Speed Quiz

- **Banner Ads**: Always visible at bottom of game screen (low impact)
- **Interstitial Ads**: Show after every 2-3 games (medium frequency)
- **Rewarded Ads**: Offer as optional "second life" when game ends (high engagement)

---

## Troubleshooting

### Ads Not Showing?

1. Check that you're using **test Ad Unit IDs** during development
2. Verify AdMob App ID is correct in `app.config.ts`
3. Check that `google-mobile-ads-react-native` is installed
4. Review console logs for errors

### Low Earnings?

1. Ensure ads are properly integrated
2. Check that you're not using test Ad IDs in production
3. Increase user base (more users = more ad impressions)
4. Optimize ad placement for better user engagement

### App Rejected by Google Play?

1. Ensure your app complies with Google Play policies
2. No misleading content or fake ratings
3. Proper privacy policy required
4. No excessive ads that harm user experience

---

## Next Steps

1. ✅ Complete AdMob setup
2. ✅ Integrate ads into your app
3. ✅ Build and test locally
4. ✅ Create Google Play Developer account
5. ✅ Build APK and upload to Play Store
6. ✅ Monitor earnings and optimize

**Congratulations!** You're now ready to earn money from your Speed Quiz game! 🎉

---

## Support Resources

- [Google AdMob Documentation](https://admob.google.com/home)
- [Google Play Console Help](https://support.google.com/googleplay/android-developer)
- [Expo Documentation](https://docs.expo.dev)
- [React Native Documentation](https://reactnative.dev)

---

**Questions?** Reach out to Google Play support or AdMob support for assistance.
