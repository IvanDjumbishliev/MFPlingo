import type { StoryStyle, StyleId } from '../types';

export const STYLES: StoryStyle[] = [
  {
    id: 'editorial',
    name: 'Editorial',
    tagline: 'Paper, ink & warm light',
    palette: ['#F6F0E4', '#17140F', '#F0532D'],
    ink: '#17140F',
    font: 'serif',
  },
  {
    id: 'film',
    name: 'Film',
    tagline: 'Grain, sprockets & flash',
    palette: ['#12100D', '#E8E1D2', '#E9A44C'],
    ink: '#E8E1D2',
    font: 'mono',
  },
  {
    id: 'scrapbook',
    name: 'Scrapbook',
    tagline: 'Tape, doodles & keepsakes',
    palette: ['#F4C7AC', '#322219', '#FBF8F2'],
    ink: '#322219',
    font: 'hand',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    tagline: 'Just the date, nothing else',
    palette: ['#FBF8F2', '#17140F', '#F0532D'],
    ink: '#17140F',
    font: 'sans',
  },
  {
    id: 'collage',
    name: 'Cut & Paste',
    tagline: 'Torn paper, tape & chaos',
    palette: ['#F7EDE0', '#2B2118', '#E4573D'],
    ink: '#2B2118',
    font: 'hand',
  },
];

const DESIGN_NAMES: Record<StyleId, string[]> = {
  editorial: ['The Cover', 'Mosaic', 'Love Letter'],
  film: ['Contact Sheet', 'The Strip', 'After Dark'],
  scrapbook: ['Polaroids', 'Taped Up', 'Pocket Page'],
  minimal: ['Date First', 'Full Bleed', 'Quiet Grid'],
  collage: ['Scrap Pile', 'Cutouts', 'Torn Diary'],
};

export const styleById = (id: StyleId) => STYLES.find((style) => style.id === id) ?? STYLES[0];

export const designsForStyle = (styleId: StyleId) =>
  [0, 1, 2].map((variant) => ({
    id: `${styleId}-${variant}`,
    styleId,
    variant,
    name: DESIGN_NAMES[styleId][variant],
  }));
