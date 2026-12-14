// Pagina "Contact" în React – S2: același conținut ca în contact.html, mutat în JSX.
// Antetul și subsolul NU se mai scriu aici: le pune Sebastian o singură dată, în App.jsx.
export default function PaginaContact() {
  return (
    <>
      <h1>Contact</h1>
      <section id="date-contact">
        <h2>Unde ne găsești</h2>
        <img
          src="img/birou.jpg"
          alt="Biroul NexTech din Oradea, cu un tehnician la birou"
          width="600"
          height="400"
        />
        <address>
          Str. Exemplu nr. 1, Oradea<br />
          Telefon: <a href="tel:+40700000000">0700 000 000</a><br />
          E-mail: <a href="mailto:contact@nextech.ro">contact@nextech.ro</a>
        </address>
        <p>
          Venim la tine pentru o evaluare gratuită în Oradea și în localitățile din jur (Sânmartin,
          Episcopia Bihor, Oșorhei).
        </p>
      </section>
      <section id="program">
        <h2>Program</h2>
        <ul>
          <li>Luni - Vineri: 8:00 - 18:00</li>
          <li>Sâmbătă: 9:00 - 14:00</li>
          <li>Duminică: închis</li>
        </ul>
      </section>
    </>
  );
}
  

