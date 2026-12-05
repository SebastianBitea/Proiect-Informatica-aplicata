// Pagină provizorie pentru adresele greșite. Darius o înlocuiește cu varianta lui în S3.
import { Link } from 'react-router-dom'

export default function PaginaNuExista() {
  return (
    <section className="card">
      <h1>Pagina nu există</h1>
      <p><Link to="/" className="buton">Înapoi la pagina principală</Link></p>
    </section>
  )
}
