import React from 'react';
import { createRoot } from 'react-dom/client';

import './App.css';
import AppRoutes from './Routes';

const root = createRoot(document.getElementById('root')!);
root.render(
    <AppRoutes />
);