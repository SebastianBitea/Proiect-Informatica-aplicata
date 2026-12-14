// Pagina "Servicii" - S3: cardurile apar singure din fișierul de date.
import { servicii } from '../data/servicii.js'
import CardServiciu from '../components/CardServiciu.jsx'
import '../stiluri/servicii.css'

export default function PaginaServicii() {
  return (
    <>
      <h1>Serviciile noastre</h1>
      <p>Montăm, configurăm și întreținem sisteme de securitate pentru case, apartamente și firme din Oradea.</p>

      <div className="grila-servicii">
        {/* map: pentru fiecare serviciu din tablou facem un CardServiciu.
            key = un cod unic pentru fiecare card (React îl cere la liste). */}
        {servicii.map((s) => (
          <CardServiciu key={s.id} serviciu={s} />
        ))}
      </div>
    </>
  )
}
