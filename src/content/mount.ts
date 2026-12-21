import React from 'react';
import { createRoot } from 'react-dom/client';
import type { StorePlatform } from '../adapters/types';
import { BetterFiltersApp } from '../ui/App';
import styles from '../ui/styles.css?inline';
export function mountBetterFilters(platform: StorePlatform): void { const host=document.createElement('div'); host.id='betterfilters-host'; host.style.position='relative'; host.style.zIndex='2147483647'; document.documentElement.append(host); const shadow=host.attachShadow({mode:'open'}); const style=document.createElement('style'); style.textContent=styles; shadow.append(style); const mountPoint=document.createElement('div'); shadow.append(mountPoint); createRoot(mountPoint).render(React.createElement(BetterFiltersApp,{platform})); }