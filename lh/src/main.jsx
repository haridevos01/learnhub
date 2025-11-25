
import { createRoot } from 'react-dom/client';
import React from 'react';
import { store } from './redux/store.js';
import './index.css'
import App from './App.jsx'
import {Provider} from 'react-redux'
import { ThemeProvider } from './context/ThemeContext.jsx'


createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
    
        <ThemeProvider>
          <App/>
        </ThemeProvider>
      
    </Provider>
  </React.StrictMode>
)
