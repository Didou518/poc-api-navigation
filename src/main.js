import './style.css';
import './pages/home.js';
import './pages/film-list.js';
import './pages/film.js';
import './router.js';

document.querySelector('#app').innerHTML = `
  <home-page></home-page>
`;
