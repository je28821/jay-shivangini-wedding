export type EventIconType =
  | 'ganesha'
  | 'geet'
  | 'kalash'
  | 'thali'
  | 'dandiya'
  | 'procession';

export interface EventDetail {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  location?: string;
  address?: string;
  startingLocation?: string;
  destination?: string;
  hosts: string[];
  iconType: EventIconType;
  dayTag: string;
  accentGradient: string;
  badgeStyle: string;
}

export interface LocationDetail {
  id: string;
  tag: string;
  name: string;
  shortDescription: string;
  details: string;
  googleMapsUrl: string;
  iconType: 'residence' | 'destination';
}

export interface GalleryPhoto {
  id: string;
  url: string;
  title: string;
  category: 'portraits' | 'ceremony' | 'moments' | 'decor';
  aspectRatio?: 'tall' | 'wide' | 'square';
  caption?: string;
}

export interface WeddingConfig {
  couple: {
    groom: {
      name: string;
      fullName: string;
      avatar: string;
      portrait: string;
      role: string;
    };
    bride: {
      name: string;
      fullName: string;
      avatar: string;
      portrait: string;
      role: string;
    };
    combinedName: string;
    weddingDate: string;
    weddingDateFull: string;
    weddingCity: string;
    tagline: string;
    subTagline: string;
    quote: string;
    dancingCoupleAvatar: string;
    mainCouplePhoto: string;
  };
  events: EventDetail[];
  locations: LocationDetail[];
  gallery: GalleryPhoto[];
}
