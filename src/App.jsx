import { useState } from 'react';
import Domov from './components/Domov';
import Dejavnost from './components/Dejavnost';
import Informacije from './components/Informacije';
import Kontakt from './components/Kontakt';

function App() {
  const [aktivnaStran, setAktivnaStran] = useState('domov');

  const naslovi = {
    domov: {
      h1: 'Beecom računalniki, Andrej Doberšek s.p.',
      podnaslov: 'Vaš zanesljiv lokalni partner za telekomunikacije in računalništvo v Slovenski Bistrici',
    },
    dejavnost: {
      h1: 'Podrobnosti dejavnosti in storitev',
      podnaslov: 'Spoznajte celoten obseg našega delovanja kot A1 pooblaščeni partner',
    },
    informacije: {
      h1: 'Praktične informacije za obiskovalce',
      podnaslov: 'Vse ključne informacije o lokaciji, delovnem času in ponudbi storitev na enem mestu',
    },
    kontakt: {
      h1: 'Kontaktirajte nas',
      podnaslov: 'Tukaj smo za vaša vprašanja, naročila in tehnično pomoč',
    },
  };

  return (
    <>
      <header>
        <h1>{naslovi[aktivnaStran].h1}</h1>
        <p><em>{naslovi[aktivnaStran].podnaslov}</em></p>
      </header>

      <nav>
        <h2>Navigacija po spletnem mestu</h2>
        <ul>
          <li>
            {aktivnaStran === 'domov' ? (
              <strong>Domov</strong>
            ) : (
              <a href="#domov" onClick={(e) => { e.preventDefault(); setAktivnaStran('domov'); }}>
                Domov
              </a>
            )}
          </li>
          <li>
            {aktivnaStran === 'dejavnost' ? (
              <strong>Podrobnosti dejavnosti</strong>
            ) : (
              <a href="#dejavnost" onClick={(e) => { e.preventDefault(); setAktivnaStran('dejavnost'); }}>
                Podrobnosti dejavnosti
              </a>
            )}
          </li>
          <li>
            {aktivnaStran === 'informacije' ? (
              <strong>Praktične informacije</strong>
            ) : (
              <a href="#informacije" onClick={(e) => { e.preventDefault(); setAktivnaStran('informacije'); }}>
                Praktične informacije
              </a>
            )}
          </li>
          <li>
            {aktivnaStran === 'kontakt' ? (
              <strong>Kontakt</strong>
            ) : (
              <a href="#kontakt" onClick={(e) => { e.preventDefault(); setAktivnaStran('kontakt'); }}>
                Kontakt
              </a>
            )}
          </li>
        </ul>
      </nav>

      <main>
        {aktivnaStran === 'domov' && <Domov />}
        {aktivnaStran === 'dejavnost' && <Dejavnost />}
        {aktivnaStran === 'informacije' && <Informacije />}
        {aktivnaStran === 'kontakt' && <Kontakt />}
      </main>

      <footer>
        <p>&copy; 2026 Beecom računalniki, Andrej Doberšek s.p. Vse pravice pridržane.</p>
      </footer>
    </>
  );
}

export default App;