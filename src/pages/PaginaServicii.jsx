// Pagina "Servicii" în React - S2: același conținut ca în servicii.html, mutat în JSX.
// Diferențe față de HTML: class -> className, <img ... /> se închide cu /,
// iar pozele stau în folderul public/img/servicii.
export default function PaginaServicii() {
  return (
    <>
      <h1>Serviciile noastre</h1>
      <p>Montăm, configurăm și întreținem sisteme de securitate pentru case, apartamente și firme din Oradea.</p>

      <section id="camere">
        <h2>Camere de supraveghere</h2>
        <img src="img/servicii/camere.jpg" alt="Cameră de supraveghere albă montată pe peretele unei case" width="600" height="400" />
        <p>Camere HD și 4K, de interior și de exterior, cu vedere pe timp de noapte. Imaginile le vezi live din aplicația de pe telefon.</p>
        <p><strong>Preț orientativ: de la 450 lei / cameră, cu montaj</strong></p>
      </section>

      <section id="alarme">
        <h2>Sisteme de alarmă</h2>
        <img src="img/servicii/alarma.jpg" alt="Tastatura unei centrale de alarmă montată lângă ușa de intrare" width="600" height="400" />
        <p>Centrală de alarmă cu senzori de mișcare, senzori la uși și ferestre și sirenă. Primești notificare pe telefon când se declanșează.</p>
        <p><strong>Preț orientativ: de la 1.100 lei, cu montaj</strong></p>
      </section>

      <section id="acces">
        <h2>Control acces</h2>
        <img src="img/servicii/acces.jpg" alt="Cititor de cartele lângă ușa unui birou" width="600" height="400" />
        <p>Ușa se deschide cu cartelă, cod sau amprentă. Potrivit pentru birouri și blocuri: știi oricând cine a intrat și când.</p>
        <p><strong>Preț orientativ: de la 900 lei / ușă, cu montaj</strong></p>
      </section>

      <section id="interfon">
        <h2>Interfoane video</h2>
        <img src="img/servicii/interfon.jpg" alt="Interfon video cu ecran, montat pe peretele unui hol" width="600" height="400" />
        <p>Vezi cine sună la poartă și deschizi direct din casă sau de pe telefon, chiar și când nu ești acasă.</p>
        <p><strong>Preț orientativ: de la 650 lei, cu montaj</strong></p>
      </section>
    </>
  )
}
