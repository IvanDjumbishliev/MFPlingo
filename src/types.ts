export type StyleId = 'editorial' | 'film' | 'scrapbook' | 'minimal' | 'collage';

export type Photo = {
  id: string;
  uri: string;
  width: number | null;
  height: number | null;
  creationTime: number | null;
};

export type StoryData = {
  photos: Photo[];
  days: string[];
  date: Date;
  caption: string;
  handle: string;
  showHandle: boolean;
  seed: number;
};

export type DesignSpec = {
  id: string;
  styleId: StyleId;
  variant: number;
  name: string;
};

export type StoryStyle = {
  id: StyleId;
  name: string;
  tagline: string;
  palette: [string, string, string];
  ink: string;
  font: 'serif' | 'mono' | 'hand' | 'sans';
};
