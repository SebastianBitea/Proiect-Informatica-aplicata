// Punctul de pornire al aplicației: aici React se leagă de <div id="root"> din index.html.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import './stiluri/global.css' // stilurile comune pentru tot site-ul

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* HashRouter = navigarea între pagini. Adresele arată așa: .../#/pachete
        (merge pe GitHub Pages fără setări în plus) */}
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>
)
