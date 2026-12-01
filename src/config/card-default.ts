import type { CardDesign } from '@/data/types';

/** Factory defaults stay independent of the operator's published design. */
export const factoryCard: CardDesign = {
  layout: 'classic',
  imageFit: 'cover',
  imageRatio: 'landscape',
  accent: '#3cf0b0',
  background: '#0f241f',
  radius: 24,
  padding: 24,
  align: 'start',
  blocks: ['brand', 'title', 'description', 'fields', 'price', 'delivery', 'button'].map(id => ({ id, visible: true })),
};
