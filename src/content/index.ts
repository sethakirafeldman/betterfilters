import { detectStorePlatform } from '../adapters/detect-store';
import { mountBetterFilters } from './mount';
function isLikelyCollectionPage(): boolean { const path = window.location.pathname; return /collections|category|product-category|\/shop\/?$/i.test(path) || Boolean(document.querySelector('.products, .product-grid, [data-testid*="product-grid"]')); }
function start(): void { if (document.getElementById('betterfilters-host')) return; const platform = detectStorePlatform(); if (platform === 'unknown' || !isLikelyCollectionPage()) return; mountBetterFilters(platform); }
start();