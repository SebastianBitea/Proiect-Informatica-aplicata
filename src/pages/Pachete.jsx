// Pagina "Pachete" (S3): pachetele nu mai sunt scrise de mână aici.
// Le citim din fișierul public/date/pachete.json și le afișăm cu ListaPachete.
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ListaPachete from '../components/ListaPachete.jsx'

export default function Pachete() {
  // pachete = null cât timp încă le citim; după aceea devine lista din fișier
  const [pachete, setPachete] = useState(null)
  const [eroare, setEroare] = useState(false)

  // useEffect cu [] = rulează o singură dată, când se deschide pagina
  useEffect(() => {
    fetch('date/pachete.json')          // cerem fișierul cu date
      .then((raspuns) => raspuns.json()) // îl transformăm din text în listă
      .then((date) => setPachete(date))  // îl punem în "pachete" → pagina se redesenează
      .catch(() => setEroare(true))      // dacă ceva nu merge, arătăm un mesaj
  }, [])

  return (
    <>
      <h1>Pachete de securitate</h1>
      <p>
        Am pregătit trei pachete gata făcute, cu montajul inclus. Prețurile sunt
        orientative și pot varia în funcție de locație.
      </p>

      {/* 3 situații: eroare, încă se încarcă, sau gata → arătăm lista */}
      {eroare ? (
        <p className="mesaj">Nu am putut încărca pachetele. Încearcă din nou mai târziu.</p>
      ) : pachete === null ? (
        <p className="mesaj">Se încarcă…</p>
      ) : (
        <ListaPachete pachete={pachete} />
      )}

      <section id="comparatie">
        <h2>Compară pachetele</h2>
        <div className="tabel-scroll">
          <table>
            <caption>Ce conține fiecare pachet</caption>
            <thead>
              <tr>
                <th scope="col">Ce primești</th>
                <th scope="col">Start</th>
                <th scope="col">Confort</th>
                <th scope="col">Business</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Camere video</th><td>2</td><td>4</td><td>8</td></tr>
              <tr><th scope="row">Alarmă</th><td>2 senzori</td><td>toate ușile</td><td>cu sirenă</td></tr>
              <tr><th scope="row">Interfon video</th><td>nu</td><td>da</td><td>nu</td></tr>
              <tr><th scope="row">Control acces</th><td>nu</td><td>nu</td><td>da</td></tr>
              <tr><th scope="row">Preț orientativ</th><td>de la 1.490 lei</td><td>de la 3.900 lei</td><td>de la 7.800 lei</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="oferta">
        <h2>Vrei o ofertă?</h2>
        <p>Spune-ne ce ai nevoie și îți facem o ofertă gratuită.</p>
        <p><Link to="/contact" className="buton">Cere o ofertă</Link></p>
      </section>
    </>
  )
}
