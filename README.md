# That Day

Turn any day in your camera roll into an Instagram story.

That Day reads your photo library, lets you pick one or several dates and a handful of frames,
and lays them out as a finished 1080×1920 story in one of five styles. Pick the design you like,
add a note and a handle, then hand it to Instagram's story composer.

Everything happens on the device. No account, no server, no uploads.

## What's inside

- **Expo SDK 58** / React Native 0.88 / React 19
- **Expo Router** with routes in `src/app/`
- **expo-media-library** (new Query API) for gallery access
- **react-native-view-shot** to rasterize designs at story resolution
- **react-native-share** for the Instagram Stories handoff
- **zustand** + AsyncStorage for persisted preferences
- Google fonts: Playfair Display, DM Sans, Space Mono, Caveat, Bebas Neue

## Run it

That Day uses custom native modules (`react-native-share`, `react-native-view-shot`), so it
does **not** run in Expo Go. Use a development build:

```bash
npm install --legacy-peer-deps
npx expo run:android   # or: npx expo run:ios
```

Once the dev client is installed you can iterate with:

```bash
npx expo start --dev-client
```

Other scripts:

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # expo lint
npx expo-doctor     # dependency/config health check
```

> `--legacy-peer-deps` is needed because the React 19.3.1 / 19.3.0 packages resolved by npm
> trip the peer-dependency check. Expo itself installs and builds fine.

### Instagram app id

Instagram's story handoff requires a Meta/Facebook app id as the source application. Set one
in `.env` for production builds:

```bash
EXPO_PUBLIC_INSTAGRAM_APP_ID=your_meta_app_id
```

The app falls back to a placeholder id in development. Set your own before shipping to avoid
the handoff being rejected.

## How it works

1. **Grant photo access.** The date picker works over your full library; limited access is
   supported, and you can add more photos later.
2. **Pick days.** The home screen opens on the nearest day with photos, offers quick dates,
   and a scrollable calendar with dots for days that have photos. Tap several dates to gather
   photos from all of them; the pinned **Use N days** button confirms the choice.
3. **Choose frames.** Up to six photos from the selected days; four are auto-selected. The photo
   picker shows each frame's date so you can mix days deliberately.
4. **Pick a style.** Editorial, Film, Scrapbook, Minimal or Cut & Paste (a loose torn-paper
   collage), each with three layouts.
5. **Refine and share.** Add a caption and an optional `@handle`, preview the exact image, then
   send it to Instagram, save it to the library, or share it anywhere.

## About Instagram (the honest part)

Instagram has no public API for reading a personal profile, creating persistent story drafts,
or publishing to someone's story on their behalf. That is why That Day:

- keeps your handle locally and prints it on the design — it does not log in as you;
- opens Instagram's story composer with your design attached via the official
  `instagram-stories://share` handoff;
- leaves the final tap to publish to you.

You'll land in Instagram with the image already loaded. Choose **Your Story** and post.

## Permissions

| Platform | Permission | Why |
| --- | --- | --- |
| iOS | Photo Library (read) | Find photos by date |
| iOS | Photo Library (add) | Save finished stories |
| Android | `READ_MEDIA_IMAGES` | Find photos by date |

Text is configured in `app.json` via the `expo-media-library` plugin.

## Project layout

```
src/
  app/                 Expo Router screens (home, designs, share)
  components/
    story/             The five story designs + 9:16 canvas
    ui/                Button, bottom Sheet
    ...                Calendar, photo picker, profile, style card
  lib/
    date.ts            Day keys, month grids, quick dates
    media.ts           Gallery queries, counts, nearest day, save
    styles.ts          Style catalogue and design variants
    order.ts           Seeded photo ordering
    capture.ts         Render-to-JPEG via view-shot
    share.ts           Instagram handoff + fallbacks
  store.ts             zustand state and persistence
  theme.ts             Palette, fonts, radii
```

## Notes

- Designs are captured at a 360×640 point canvas and rasterized by the device, which lands at
  roughly 1080×1920 on a 3× screen.
- Days are grouped by local midnight-to-midnight in the device time zone.
- Expo Go cannot load the native sharing/capture modules; use a dev build.
