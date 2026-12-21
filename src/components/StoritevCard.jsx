import { Link } from 'react-router-dom';

function StoritevCard({ storitev }) {
  return (
    <article className="feature-card storitev-card">
      {storitev.slika && (
        <img
          src={storitev.slika}
          alt={storitev.naziv}
          className="storitev-card-img"
        />
      )}
      <span className="kategorija-badge">{storitev.kategorija}</span>
      <h3>{storitev.naziv}</h3>
      <p className="storitev-opis">{storitev.opis}</p>
      <p className="storitev-meta">
        <strong>Cena:</strong> {storitev.cena === 0 ? 'Brezplačno / po dogovoru' : `${storitev.cena} €`}
      </p>
      <p className="storitev-meta">
        <strong>Trajanje:</strong> {storitev.trajanje}
      </p>
      <p className={`status-badge ${storitev.razpolozljivost ? 'na-voljo' : 'ni-na-voljo'}`}>
        {storitev.razpolozljivost ? 'Na voljo' : 'Trenutno zasedeno'}
      </p>
      <Link to={`/storitve/${storitev.id}`} className="btn-podrobnosti">
        Več podrobnosti
      </Link>
    </article>
  );
}

export default StoritevCard;