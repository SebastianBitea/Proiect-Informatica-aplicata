// CardPachet = un singur card de pachet.
// Primește prin "props" un obiect "pachet" (un rând din fișierul pachete.json)
// și îl afișează: poză, nume, descriere, ce include și prețul.
export default function CardPachet({ pachet }) {
  return (
    <section id={pachet.id} className="card">
      <img src={pachet.imagine} alt={pachet.alt} />
      <h2>{pachet.nume}</h2>
      <p>{pachet.descriere}</p>

      {/* map = pentru fiecare element din listă facem un <li>; key îl ajută pe React să le deosebească */}
      <ul>
        {pachet.include.map((lucru) => (
          <li key={lucru}>{lucru}</li>
        ))}
      </ul>

      {/* toLocaleString('ro-RO') scrie 1490 ca "1.490" */}
      <p className="pret">Preț orientativ: de la {pachet.pret.toLocaleString('ro-RO')} lei</p>
    </section>
  )
}
