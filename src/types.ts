/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'en' | 'np';

export interface Product {
  id: string;
  name: string;
  nameNp: string;
  category: 'utensils' | 'deities-decor' | 'offerings' | 'aromatic' | 'cosmetic' | 'accessories' | 'packages';
  description: string;
  descriptionNp: string;
  price: number;
  rating: number;
  image: string;
  isPackage: boolean;
  includedItems?: string[];
  includedItemsNp?: string[];
  usageInstructions: string;
  usageInstructionsNp: string;
  pujaSuited: string[];
  pujaSuitedNp: string[];
}

export interface Priest {
  id: string;
  name: string;
  location: string;
  locationNp: string;
  rating: number;
  experience: number;
  pricePerDay: number;
  languages: string[];
  specialties: string[];
  specialtiesNp: string[];
  availableDates: string[];
  image: string;
  bio: string;
  bioNp: string;
}

export interface BlogPost {
  id: string;
  title: string;
  titleNp: string;
  category: 'how-tos' | 'myths' | 'where-when';
  categoryNp: string;
  excerpt: string;
  excerptNp: string;
  content: string;
  contentNp: string;
  date: string;
  readTime: string;
  image: string;
}

export interface CalendarEvent {
  id: string;
  date: string; // YYYY-MM-DD
  tithi: string;
  tithiNp: string;
  nakshatra: string;
  nakshatraNp: string;
  goodFor: string;
  goodForNp: string;
  festivals: string[];
  festivalsNp: string[];
  isSpecial: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface PriestBooking {
  priest: Priest;
  pujaType: string;
  date: string;
  location: string;
  specialRequest: string;
  estimatedFee: number;
  includePackageId: string | null;
}
