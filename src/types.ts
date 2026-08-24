export type Theme = 'light' | 'dark';

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  details: string;
  flourNote?: string;
  image: string;
  alt: string;
  badge?: string;
  priceEstimate?: string;
}

export type ModalType = 'menu' | 'story' | 'visit' | 'order' | null;
