import type { Product } from '../core/product';
export type StorePlatform = 'shopify' | 'woocommerce' | 'unknown';
export interface StoreAdapter { platform: Exclude<StorePlatform, 'unknown'>; isCollectionPage(): boolean; extractProducts(): Product[]; }