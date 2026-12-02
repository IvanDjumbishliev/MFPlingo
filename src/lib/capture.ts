import { captureRef } from 'react-native-view-shot';
import type { RefObject } from 'react';
import type { ViewInstance } from 'react-native';

/** Viewshot returns a bare path on iOS and a file URI on Android. */
export const toFileUri = (path: string) => {
  if (
    path.startsWith('file://') ||
    path.startsWith('content://') ||
    path.startsWith('ph://') ||
    path.startsWith('assets-library://')
  ) {
    return path;
  }
  return `file://${path}`;
};

/**
 * Renders the story view to a JPEG on disk. The view is captured at its own
 * point size; iOS and Android rasterize it at the device pixel ratio, so a
 * 360×640 design lands close to Instagram's 1080×1920 story canvas.
 */
export async function captureStory(ref: RefObject<ViewInstance | null>) {
  const view = ref.current;
  if (!view) {
    throw new Error('The design is still rendering. Give it a moment and try again.');
  }

  // Let the last paint and any image decodes settle before snapshotting.
  await new Promise((resolve) => setTimeout(resolve, 180));

  const path = await captureRef(view, {
    format: 'jpg',
    quality: 0.95,
    result: 'tmpfile',
  });

  return toFileUri(path);
}
