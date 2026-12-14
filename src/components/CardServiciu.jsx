// Componenta CardServiciu: primește UN serviciu (prin props) și îl desenează ca un card.
// { serviciu } scoate proprietatea "serviciu" din props.
export default function CardServiciu({ serviciu }) {
  return (
    <article className="card-serviciu">
      <img src={serviciu.imagine} alt={serviciu.alt} width="600" height="400" />
      <h2>{serviciu.nume}</h2>
      <p>{serviciu.descriere}</p>
      <p className="pret">Preț orientativ: {serviciu.pret}, cu montaj</p>
    </article>
  )
}
