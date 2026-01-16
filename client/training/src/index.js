import React from 'react';
import ReactDOM from 'react-dom/client';
import {HelmetProvider} from "react-helmet-async";
import './index.css';
import { BrowserRouter } from 'react-router-dom';
import RouterPage from './Component/RouterPage';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <HelmetProvider>
    <BrowserRouter>
      <RouterPage />
    </BrowserRouter>
  </HelmetProvider>

);
