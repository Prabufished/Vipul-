export interface Product {
  id: string;
  name: string;
  category: 'neon-sign' | 'lightbox' | 'channel-letters' | 'accessory';
  basePrice: number;
  salePrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  description: string;
  details?: string[];
  tags?: string[];
}

export type SignType = 'neon-text' | 'neon-logo' | 'channel-letter' | 'lightbox';

export interface CustomSign {
  type: SignType;
  text: string;
  font: string; // Font key or name
  size: string; // e.g., "Small (20 inches)"
  sizeCode: string; // e.g., "S", "M", "L"
  color: string; // Color name
  colorHex: string; // Main color hex values for glowing preview
  colorGlowHex: string; // Glow color hex
  backingType: string; // e.g., "Cut to Shape", "Full Acrylic Backing", etc.
  backingColor: string; // e.g., "Clear", "Glossy Black", "Silver Mirror"
  mounting: string; // e.g., "Wall Mounting Kit", "Hanging Chain"
  dimmerRemote: boolean; // toggle remote control
  placement: 'Indoor' | 'Outdoor';
  plugType: string; // US, UK, EU, AU
  customNotes?: string;
  price: number;
}

export interface CartItem {
  id: string;
  product?: Product;
  customConfig?: CustomSign;
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
  replied?: boolean;
}
