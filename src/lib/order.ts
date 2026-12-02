import type { Photo } from '../types';

/**
 * Deterministic photo order. The same selection + seed always renders the same
 * story, while "Shuffle" walks through different orderings.
 */
export function orderPhotos(photos: Photo[], seed: number) {
  if (photos.length < 2) return photos;

  let state = (seed * 9301 + 49297) % 233280;
  const random = () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };

  const next = [...photos];
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}
