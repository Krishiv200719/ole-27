import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/fonts.css';
import './styles/global.css';
import './styles/animations.css';
import './styles/sections/navbar.css';
import './styles/sections/hero.css';
import './styles/sections/about.css';
import './styles/sections/theme.css';
import './styles/sections/editions.css';
import './styles/sections/gallery.css';
import './styles/sections/events.css';
import './styles/sections/contact.css';
import './styles/sections/footer.css';
import './styles/responsive.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
