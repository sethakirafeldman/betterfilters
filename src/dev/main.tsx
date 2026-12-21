import React from 'react';
import ReactDOM from 'react-dom/client';
import { BetterFiltersApp } from '../ui/App';
import '../ui/styles.css';
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><BetterFiltersApp platform="shopify"/></React.StrictMode>);