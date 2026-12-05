// Subsolul: apare pe toate paginile (îl pune App.jsx).
export default function Subsol() {
  // Anul curent, calculat automat (nu mai trebuie schimbat de mână în fiecare an)
  const an = new Date().getFullYear()

  return (
    <footer>
      <p>&copy; {an} NexTech Sisteme de Securitate · Oradea</p>
      <p>
        <a href="mailto:contact@nextech.ro">contact@nextech.ro</a> ·{' '}
        <a href="tel:+40700000000">0700 000 000</a>
      </p>
    </footer>
  )
}
