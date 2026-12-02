import { Linking, Platform } from 'react-native';
import Share from 'react-native-share';
import * as Sharing from 'expo-sharing';

/**
 * Instagram's story camera accepts a background image through the official
 * `instagram-stories://share` handoff. It is not a saved draft inside
 * Instagram — Meta does not expose that — but it opens the composer with the
 * design already attached.
 *
 * A Meta/Facebook app id is sent as the source application. Set your own with
 * EXPO_PUBLIC_INSTAGRAM_APP_ID for production builds.
 */
const INSTAGRAM_APP_ID =
  process.env.EXPO_PUBLIC_INSTAGRAM_APP_ID ?? '123456789012345';

export async function isInstagramAvailable() {
  try {
    if (Platform.OS === 'android') {
      const result = await Share.isPackageInstalled('com.instagram.android');
      return result.isInstalled;
    }
    return await Linking.canOpenURL('instagram-stories://share');
  } catch {
    return false;
  }
}

export async function shareToInstagramStories(fileUri: string) {
  return Share.shareSingle({
    social: Share.Social.INSTAGRAM_STORIES,
    appId: INSTAGRAM_APP_ID,
    backgroundImage: fileUri,
    backgroundTopColor: '#F3EFE7',
    backgroundBottomColor: '#F3EFE7',
  } as Parameters<typeof Share.shareSingle>[0]);
}

export async function shareFallback(fileUri: string) {
  if (!(await Sharing.isAvailableAsync())) {
    throw new Error('Sharing is not available on this device.');
  }
  await Sharing.shareAsync(fileUri, {
    mimeType: 'image/jpeg',
    dialogTitle: 'Share your story',
    UTI: 'public.jpeg',
  });
}

export async function openInstagramProfile(handle: string) {
  const clean = handle.replace(/^@+/, '').trim();
  if (!clean) {
    await Linking.openURL('instagram://app');
    return;
  }
  const appUrl = `instagram://user?username=${encodeURIComponent(clean)}`;
  const webUrl = `https://instagram.com/${encodeURIComponent(clean)}`;
  try {
    const canOpen = await Linking.canOpenURL(appUrl);
    await Linking.openURL(canOpen ? appUrl : webUrl);
  } catch {
    await Linking.openURL(webUrl);
  }
}
