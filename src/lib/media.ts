import {
  Asset,
  AssetField,
  getPermissionsAsync,
  MediaType,
  presentPermissionsPicker,
  Query,
  requestPermissionsAsync,
  type PermissionResponse,
} from 'expo-media-library';
import { addDays, startOfMonth } from 'date-fns';

import type { Photo } from '../types';
import { dayKey, endOfDay, startOfDay } from './date';

const MAX_DAY_PHOTOS = 400;

export async function getPhotoAccess(request = false): Promise<PermissionResponse> {
  let permission = await getPermissionsAsync(false, ['photo']);
  if (!permission.granted && request) {
    permission = await requestPermissionsAsync(false, ['photo']);
  }
  return permission;
}

export async function manageLimitedAccess() {
  await presentPermissionsPicker(['photo']);
}

export const toPhoto = (meta: {
  id: string;
  width: number | null;
  height: number | null;
  creationTime: number | null;
}): Photo => ({
  id: meta.id,
  uri: meta.id,
  width: meta.width,
  height: meta.height,
  creationTime: meta.creationTime,
});

export async function getPhotosForDay(date: Date): Promise<Photo[]> {
  const start = Math.floor(startOfDay(date).getTime() / 1000);
  const end = Math.floor(endOfDay(date).getTime() / 1000);

  const metadata = await new Query()
    .eq(AssetField.MEDIA_TYPE, MediaType.IMAGE)
    .gte(AssetField.CREATION_TIME, start)
    .lt(AssetField.CREATION_TIME, end)
    .orderBy({ key: AssetField.CREATION_TIME, ascending: false })
    .limit(MAX_DAY_PHOTOS)
    .exeForMetadata();

  return metadata.map(toPhoto);
}

export async function getPhotoCountsForMonth(month: Date): Promise<Record<string, number>> {
  const start = Math.floor(startOfMonth(month).getTime() / 1000);
  const end = Math.floor(addDays(startOfMonth(month), 32).getTime() / 1000);

  const metadata = await new Query()
    .eq(AssetField.MEDIA_TYPE, MediaType.IMAGE)
    .gte(AssetField.CREATION_TIME, start)
    .lt(AssetField.CREATION_TIME, end)
    .limit(5000)
    .exeForMetadata();

  const counts: Record<string, number> = {};
  for (const item of metadata) {
    if (!item.creationTime) continue;
    const key = dayKey(new Date(item.creationTime * 1000));
    counts[key] = (counts[key] ?? 0) + 1;
  }
  return counts;
}

/** Finds the closest day with photos within a 3 week window, else the latest day. */
export async function findNearestPhotoDay(date: Date): Promise<Date | null> {
  const target = startOfDay(date).getTime();
  const start = Math.floor(addDays(startOfDay(date), -21).getTime() / 1000);
  const end = Math.floor(addDays(startOfDay(date), 22).getTime() / 1000);

  const metadata = await new Query()
    .eq(AssetField.MEDIA_TYPE, MediaType.IMAGE)
    .gte(AssetField.CREATION_TIME, start)
    .lt(AssetField.CREATION_TIME, end)
    .limit(2000)
    .exeForMetadata();

  let best: { date: Date; distance: number } | null = null;
  for (const item of metadata) {
    if (!item.creationTime) continue;
    const candidate = startOfDay(new Date(item.creationTime * 1000));
    const distance = Math.abs(candidate.getTime() - target);
    if (!best || distance < best.distance) best = { date: candidate, distance };
  }
  if (best) return best.date;

  // Nothing near the default day: fall back to the most recent photo.
  const latest = await new Query()
    .eq(AssetField.MEDIA_TYPE, MediaType.IMAGE)
    .orderBy({ key: AssetField.CREATION_TIME, ascending: false })
    .limit(1)
    .exeForMetadata();
  const item = latest[0];
  return item?.creationTime ? startOfDay(new Date(item.creationTime * 1000)) : null;
}

export async function saveStoryToLibrary(fileUri: string) {
  const permission = await requestPermissionsAsync(true, ['photo']);
  if (!permission.granted) {
    throw new Error('Photo library permission was not granted.');
  }
  await Asset.create(fileUri);
}

export async function isInstagramInstalled() {
  const { Linking } = await import('react-native');
  try {
    return await Linking.canOpenURL('instagram://app');
  } catch {
    return false;
  }
}
