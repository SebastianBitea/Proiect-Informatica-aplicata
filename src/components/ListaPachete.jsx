// ListaPachete = grila cu toate pachetele.
// Primește lista "pachete" și face câte un CardPachet pentru fiecare.
import CardPachet from './CardPachet.jsx'

export default function ListaPachete({ pachete }) {
  return (
    <div className="grila">
      {pachete.map((p) => (
        <CardPachet key={p.id} pachet={p} />
      ))}
    </div>
  )
}
