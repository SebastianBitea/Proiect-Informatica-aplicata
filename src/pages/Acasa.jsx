// Pagina "Acasă". E același conținut ca în index.html de la Etapa 1, mutat în React.
// Diferențe față de HTML: class -> className, <img ... /> se închide cu /,
// iar linkurile spre alte pagini sunt <Link to="..."> în loc de <a href="...">.
import { Link } from 'react-router-dom'

export default function Acasa() {
  return (
    <>
      {/* Bannerul: pe laptop textul și poza stau una lângă alta (clasa "erou" din CSS) */}
      <section id="prezentare" className="erou">
        <div>
          <h1>Sisteme de securitate pentru casă și firmă</h1>
          <p>
            NexTech montează camere de supraveghere, sisteme de alarmă și control
            acces în Oradea și împrejurimi.
          </p>
          <p><Link to="/contact" className="buton">Cere o ofertă gratuită</Link></p>
        </div>
        <img
          src="img/acasa.jpg"
          alt="Două camere de supraveghere mici, montate pe peretele gri al unei clădiri"
          width="1280"
          height="853"
        />
      </section>

      <section id="de-ce-noi">
        <h2>De ce să ne alegi</h2>
        <ul className="avantaje">
          <li>Evaluare gratuită la domiciliu</li>
          <li>Echipamente cu garanție de 2 ani</li>
          <li>Montaj în maximum 48 de ore</li>
          <li>Aplicație pe telefon pentru camere și alarmă</li>
        </ul>
      </section>

      <section id="despre">
        <h2>Despre noi</h2>
        <img
          src="img/echipa.jpg"
          alt="Tehnician cu cască galbenă și mănuși, care trage un cablu pe acoperișul unei clădiri"
          width="1280"
          height="855"
        />
        <p>
          Suntem o echipă de tineri din Oradea care vrea ca fiecare casă și
          fiecare firmă să fie în siguranță.
        </p>
      </section>
    </>
  )
}
