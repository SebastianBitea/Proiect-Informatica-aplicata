// Pagina "Pachete". Deocamdată (S2) pachetele sunt scrise direct aici, ca în pachete.html.
// În S3 le mutăm într-un fișier de date și le afișăm automat, cu o componentă CardPachet.
import { Link } from 'react-router-dom'

export default function Pachete() {
  return (
    <>
      <h1>Pachete de securitate</h1>
      <p>
        Am pregătit trei pachete gata făcute, cu montajul inclus. Prețurile sunt
        orientative și pot varia în funcție de locație.
      </p>

      {/* "grila": cele 3 pachete stau una lângă alta pe laptop și una sub alta pe telefon */}
      <div className="grila">
        <section id="start" className="card">
          <img src="img/start.jpg" alt="Cameră de supraveghere albă, de tip dom, montată pe tavanul unei încăperi" width="1280" height="720" />
          <h2>Pachet Start</h2>
          <p>Pentru apartament sau garsonieră.</p>
          <ul>
            <li>2 camere de interior HD</li>
            <li>Alarmă cu 2 senzori de mișcare</li>
            <li>Montaj și configurare incluse</li>
          </ul>
          <p className="pret">Preț orientativ: de la 1.490 lei</p>
        </section>

        <section id="confort" className="card">
          <img src="img/confort.jpg" alt="Stâlp alb cu trei camere de supraveghere, într-o curte cu verdeață" width="1280" height="854" />
          <h2>Pachet Confort</h2>
          <p>Pentru casă cu curte.</p>
          <ul>
            <li>4 camere (2 de interior și 2 de exterior 4K) cu înregistrator</li>
            <li>Alarmă cu senzori la toate ușile</li>
            <li>Interfon video</li>
            <li>Montaj și configurare incluse</li>
          </ul>
          <p className="pret">Preț orientativ: de la 3.900 lei</p>
        </section>

        <section id="business" className="card">
          <img src="img/business.jpg" alt="Cameră de supraveghere albă montată pe colțul unei clădiri de birouri cu geamuri" width="1280" height="960" />
          <h2>Pachet Business</h2>
          <p>Pentru firme, magazine și birouri.</p>
          <ul>
            <li>8 camere de exterior 4K cu înregistrator</li>
            <li>Alarmă cu sirenă</li>
            <li>Control acces cu cartelă</li>
            <li>Montaj, configurare și mentenanță 12 luni</li>
          </ul>
          <p className="pret">Preț orientativ: de la 7.800 lei</p>
        </section>
      </div>

      <section id="comparatie">
        <h2>Compară pachetele</h2>
        {/* pe telefon tabelul se derulează stânga-dreapta în cadrul lui */}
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
