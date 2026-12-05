// App = scheletul site-ului: antetul, pagina aleasă după adresă și subsolul.
import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Antet from './components/Antet.jsx'
import Subsol from './components/Subsol.jsx'
import Acasa from './pages/Acasa.jsx'
import Pachete from './pages/Pachete.jsx'
import PaginaServicii from './pages/PaginaServicii.jsx'
import PaginaContact from './pages/PaginaContact.jsx'
import PaginaNuExista from './pages/PaginaNuExista.jsx'

export default function App() {
  // Când se schimbă pagina, urcăm sus de tot (altfel ai rămâne la jumătatea paginii noi).
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <Antet />
      <main>
        {/* Routes alege O SINGURĂ pagină, după adresă */}
        <Routes>
          <Route path="/" element={<Acasa />} />
          <Route path="/servicii" element={<PaginaServicii />} />
          <Route path="/pachete" element={<Pachete />} />
          <Route path="/contact" element={<PaginaContact />} />
          {/* path="*" = orice altă adresă (greșită) */}
          <Route path="*" element={<PaginaNuExista />} />
        </Routes>
      </main>
      <Subsol />
    </>
  )
}
