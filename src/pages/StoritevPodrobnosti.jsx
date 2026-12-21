import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getStoritevById } from '../services/api';
import '../styles/storitve.css';

function StoritevPodrobnosti() {
  const { id } = useParams();
  const [storitev, setStoritev] = useState(null);
  const [nalaganje, setNalaganje] = useState(true);
  const [napaka, setNapaka] = useState(null);

  useEffect(() => {
    const pridobiStoritev = async () => {
      setNalaganje(true);
      setNapaka(null);
      try {
        const data = await getStoritevById(id);
        setStoritev(data);
      } catch (err) {
        if (err.response && err.response.status === 404) {
          setNapaka('Storitev s tem ID-jem ne obstaja.');
        } else {
          setNapaka('Prišlo je do napake pri nalaganju podrobnosti storitve.');
        }
        console.error(err);
      } finally {
        setNalaganje(false);
      }
    };

    pridobiStoritev();
  }, [id]);

  if (nalaganje) {
    return (
      <section className="status-box">
        <p>Nalagam podrobnosti storitve...</p>
      </section>
    );
  }

  if (napaka || !storitev) {
    return (
      <section className="status-box error-box">
        <h2>Storitev ni najdena</h2>
        <p>{napaka || 'Zahtevana storitev ne obstaja.'}</p>
        <Link to="/storitve" className="btn-podrobnosti">
          Nazaj na vse storitve
        </Link>
      </section>
    );
  }

  return (
    <section className="podrobnosti-card">
      <Link to="/storitve" className="nazaj-link">
        ← Nazaj na pregled storitev
      </Link>

      <div className="podrobnosti-grid">
        {storitev.slika && (
          <img
            src={storitev.slika}
            alt={storitev.naziv}
            className="podrobnosti-img"
          />
        )}

        <div className="podrobnosti-vsebina">
          <span className="kategorija-badge">{storitev.kategorija}</span>
          <h2>{storitev.naziv}</h2>
          <p className="podrobnosti-opis">{storitev.opis}</p>

          <ul className="podrobnosti-seznam">
            <li>
              <strong>ID storitve:</strong> {storitev.id}
            </li>
            <li>
              <strong>Cena:</strong>{' '}
              {storitev.cena === 0 ? 'Brezplačno / po dogovoru' : `${storitev.cena} €`}
            </li>
            <li>
              <strong>Okvirno trajanje:</strong> {storitev.trajanje}
            </li>
            <li>
              <strong>Razpoložljivost:</strong>{' '}
              <span className={`status-badge ${storitev.razpolozljivost ? 'na-voljo' : 'ni-na-voljo'}`}>
                {storitev.razpolozljivost ? 'Na voljo' : 'Trenutno zasedeno'}
              </span>
            </li>
          </ul>

          <Link to="/kontakt" className="btn-podrobnosti">
            Pošlji povpraševanje
          </Link>
        </div>
      </div>
    </section>
  );
}

export default StoritevPodrobnosti;