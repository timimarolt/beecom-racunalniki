import { useState, useEffect } from 'react';
import { getStoritve } from '../services/api';
import FilterBar from '../components/FilterBar';
import StoritevCard from '../components/StoritevCard';
import '../styles/storitve.css';

function Storitve() {
  const [storitve, setStoritve] = useState([]);
  const [nalaganje, setNalaganje] = useState(true);
  const [napaka, setNapaka] = useState(null);

  // Stanja za filtre in sortiranje
  const [iskalniNiz, setIskalniNiz] = useState('');
  const [kategorija, setKategorija] = useState('');
  const [maxCena, setMaxCena] = useState('');
  const [samoRazpolozljive, setSamoRazpolozljive] = useState(false);
  const [sortiranje, setSortiranje] = useState('naziv-asc');

  useEffect(() => {
    const pridobiPodatke = async () => {
      setNalaganje(true);
      setNapaka(null);
      try {
        const data = await getStoritve();
        setStoritve(data);
      } catch (err) {
        setNapaka('Prišlo je do napake pri pridobivanju storitev. Preverite, ali JSON Server teče (npm run api).');
        console.error(err);
      } finally {
        setNalaganje(false);
      }
    };

    pridobiPodatke();
  }, []);

  const kategorije = [...new Set(storitve.map((s) => s.kategorija))];

  const ponastaviFiltre = () => {
    setIskalniNiz('');
    setKategorija('');
    setMaxCena('');
    setSamoRazpolozljive(false);
    setSortiranje('naziv-asc');
  };

  // Kombinirano filtriranje in sortiranje
  const filtriraneStoritve = storitve
    .filter((s) => {
      const ujemanjeNaziv = s.naziv.toLowerCase().includes(iskalniNiz.toLowerCase());
      const ujemanjeKategorija = kategorija === '' || s.kategorija === kategorija;
      const ujemanjeCena = maxCena === '' || s.cena <= Number(maxCena);
      const ujemanjeRazpolozljivost = !samoRazpolozljive || s.razpolozljivost === true;
      return ujemanjeNaziv && ujemanjeKategorija && ujemanjeCena && ujemanjeRazpolozljivost;
    })
    .sort((a, b) => {
      if (sortiranje === 'naziv-asc') return a.naziv.localeCompare(b.naziv, 'sl');
      if (sortiranje === 'naziv-desc') return b.naziv.localeCompare(a.naziv, 'sl');
      if (sortiranje === 'cena-asc') return a.cena - b.cena;
      if (sortiranje === 'cena-desc') return b.cena - a.cena;
      return 0;
    });

  if (nalaganje) {
    return (
      <section className="status-box">
        <p>Nalagam storitve iz strežnika...</p>
      </section>
    );
  }

  if (napaka) {
    return (
      <section className="status-box error-box">
        <h2>Napaka</h2>
        <p>{napaka}</p>
      </section>
    );
  }

  return (
    <>
      <FilterBar
        iskalniNiz={iskalniNiz}
        setIskalniNiz={setIskalniNiz}
        kategorija={kategorija}
        setKategorija={setKategorija}
        maxCena={maxCena}
        setMaxCena={setMaxCena}
        samoRazpolozljive={samoRazpolozljive}
        setSamoRazpolozljive={setSamoRazpolozljive}
        sortiranje={sortiranje}
        setSortiranje={setSortiranje}
        kategorije={kategorije}
        ponastaviFiltre={ponastaviFiltre}
        steviloRezultatov={filtriraneStoritve.length}
      />

      {filtriraneStoritve.length === 0 ? (
        <section className="status-box">
          <h3>Ni najdenih storitev</h3>
          <p>Nobena storitev ne ustreza izbranim filtrom. Poskusite ponastaviti filtre.</p>
        </section>
      ) : (
        <section className="features-grid">
          {filtriraneStoritve.map((storitev) => (
            <StoritevCard key={storitev.id} storitev={storitev} />
          ))}
        </section>
      )}
    </>
  );
}

export default Storitve;