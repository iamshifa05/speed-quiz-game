import { useEffect } from "react";
import { AdMobBanner, AdMobInterstitial, AdMobRewarded, setTestDeviceIDAsync } from "expo-ads-admob";

// Test Ad Unit IDs (use these during development)
// Replace with your real Ad Unit IDs from AdMob after getting them
export const TEST_BANNER_AD_UNIT_ID = "ca-app-pub-3940256099942544/6300978111";
export const TEST_INTERSTITIAL_AD_UNIT_ID = "ca-app-pub-3940256099942544/1033173712";
export const TEST_REWARDED_AD_UNIT_ID = "ca-app-pub-3940256099942544/5224354917";

// Initialize AdMob
export function useAdMobInit() {
  useEffect(() => {
    initAdMob();
  }, []);
}

async function initAdMob() {
  try {
    // Set test device ID for development
    await setTestDeviceIDAsync("EMULATOR");
    console.log("AdMob initialized successfully");
  } catch (error) {
    console.error("AdMob initialization error:", error);
  }
}

// Show interstitial ad (full screen ad between games)
export async function showInterstitialAd() {
  try {
    AdMobInterstitial.setAdUnitID(TEST_INTERSTITIAL_AD_UNIT_ID);
    await AdMobInterstitial.requestAdAsync();
    await AdMobInterstitial.showAdAsync();
  } catch (error) {
    console.error("Interstitial ad error:", error);
  }
}

// Show rewarded ad (video ad for second life)
export async function showRewardedAd(): Promise<boolean> {
  try {
    AdMobRewarded.setAdUnitID(TEST_REWARDED_AD_UNIT_ID);
    await AdMobRewarded.requestAdAsync();
    await AdMobRewarded.showAdAsync();
    return true;
  } catch (error) {
    console.error("Rewarded ad error:", error);
    return false;
  }
}
