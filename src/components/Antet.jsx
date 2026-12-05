// Antetul: numele firmei și meniul. Apare pe toate paginile (îl pune App.jsx).
import { NavLink } from 'react-router-dom'

export default function Antet() {
  return (
    <header>
      <p><strong>NexTech</strong> · Sisteme de securitate</p>
      <nav>
        <ul>
          {/* NavLink = link în React. Pagina nu se reîncarcă, iar linkul paginii
              curente primește singur aria-current="page" (îl colorăm din CSS).
              "end" la Acasă: e activ doar pe "/", nu și pe celelalte pagini. */}
          <li><NavLink to="/" end>Acasă</NavLink></li>
          <li><NavLink to="/servicii">Servicii</NavLink></li>
          <li><NavLink to="/pachete">Pachete</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>
      </nav>
    </header>
  )
}
