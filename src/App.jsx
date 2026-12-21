import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/navbar';
import Footer from './components/Footer';
import Domov from './pages/Domov';
import Dejavnost from './pages/Dejavnost';
import Storitve from './pages/Storitve';
import StoritevPodrobnosti from './pages/StoritevPodrobnosti';
import Informacije from './pages/Informacije';
import Kontakt from './pages/Kontakt';
import NotFound from './pages/NotFound';

function Header() {
  const { pathname } = useLocation();

  let naslov = 'Beecom računalniki, Andrej Doberšek s.p.';
  let podnaslov = 'Vaš zanesljiv lokalni partner za telekomunikacije in računalništvo v Slovenski Bistrici';

  if (pathname === '/dejavnost') {
    naslov = 'Podrobnosti dejavnosti in storitev';
    podnaslov = 'Spoznajte celoten obseg našega delovanja kot A1 pooblaščeni partner';
  } else if (pathname === '/storitve') {
    naslov = 'Ponudba storitev';
    podnaslov = 'Preiščite, filtrirajte in primerjajte naše storitve in rešitve';
  } else if (pathname.startsWith('/storitve/')) {
    naslov = 'Podrobnosti storitve';
    podnaslov = 'Vsi podatki o izbrani storitvi';
  } else if (pathname === '/informacije') {
    naslov = 'Praktične informacije za obiskovalce';
    podnaslov = 'Vse ključne informacije o lokaciji, delovnem času in ponudbi storitev na enem mestu';
  } else if (pathname === '/kontakt') {
    naslov = 'Kontaktirajte nas';
    podnaslov = 'Tukaj smo za vaša vprašanja, naročila in tehnično pomoč';
  }

  return (
    <header>
      <h1>{naslov}</h1>
      <p><em>{podnaslov}</em></p>
    </header>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Domov />} />
          <Route path="/dejavnost" element={<Dejavnost />} />
          <Route path="/storitve" element={<Storitve />} />
          <Route path="/storitve/:id" element={<StoritevPodrobnosti />} />
          <Route path="/informacije" element={<Informacije />} />
          <Route path="/kontakt" element={<Kontakt />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;