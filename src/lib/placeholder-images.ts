import data from './placeholder-images.json';

export type PhotoPlaceholder = {
  id: string;
  type: 'photo';
  description: string;
  imageUrl: string;
  imageHint: string;
};

export type SponsorPlaceholder = {
  id: string;
  type: 'sponsor';
  name: string;
  imageUrl: string;
  imageHint: string;
};

export type ImagePlaceholder = PhotoPlaceholder | SponsorPlaceholder;

export const PlaceHolderImages: ImagePlaceholder[] = data.placeholderImages as ImagePlaceholder[];
