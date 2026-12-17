import '../styles/dejavnost.css';

function Dejavnost() {
  return (
    <>
      <section>
        <h2>Pregled našega delovanja</h2>
        <p>
          Dejavnost podjetja <strong>Beecom računalniki, Andrej Doberšek s.p.</strong> temelji
          na dveh močnih stebrih: uradnem zastopanju telekomunikacijskih storitev in strokovnem
          računalniškem servisu. S tem zapolnjujemo vrzel na lokalnem trgu in uporabnikom nudimo
          podporo na enem mestu.
        </p>
      </section>

      <section className="service-section">
        <h3>1. Sklepanje in upravljanje A1 telekomunikacijskih storitev</h3>
        <p>Kot pooblaščeni partner za <strong>A1 Slovenija</strong> skrbimo za to, da so sodobne tehnologije dostopne vsakomur:</p>
        <ul>
          <li>Sklepanje novih in podaljševanje obstoječih naročniških razmerij za fizične osebe.</li>
          <li>Svetovanje in izbira najustreznejših mobilnih paketov (npr. A1 Go!, Alpha) ter nakup pametnih naprav.</li>
          <li>Preverjanje tehničnih možnosti za priklop fiksnega interneta (optika) in televizije na vašem naslovu.</li>
        </ul>
      </section>

      <section className="service-section">
        <h3>2. Celovite rešitve za podjetja in s.p.-je</h3>
        <p>Zavedamo se, da je za poslovne subjekte zanesljiva komunikacija pogoj za uspešno poslovanje. Zato nudimo:</p>
        <ul>
          <li>Prilagojene poslovne pakete za s.p.-je in mala podjetja.</li>
          <li>Urejanje službenih številk, navideznih central in naprednih podatkovnih povezav.</li>
          <li>Strokovno svetovanje pri optimizaciji mesečnih telekomunikacijskih stroškov podjetja.</li>
        </ul>
      </section>

      <section className="service-section">
        <h3>3. Računalniški servis in strojna oprema</h3>
        <p>Zaradi dolgoletnih izkušenj z računalništvom poleg A1 storitev izvajamo tudi:</p>
        <ul>
          <li>Servis, čiščenje in popravilo prenosnih ter namiznih računalnikov.</li>
          <li>Namestitev operacijskih sistemov, protivirusne zaščite in programske opreme.</li>
          <li>Svetovanje pri nakupu nove računalniške opreme, diskov, zaslonov in perifernih naprav.</li>
        </ul>
      </section>

      <section className="service-section">
        <h3>Zunanji viri in dodatne informacije</h3>
        <p>
          Uradne in splošne informacije o ponudbi našega glavnega partnerja lahko preverite na spletnem mestu{' '}
          <a href="https://www.a1.si" target="_blank" rel="noopener noreferrer">A1 Slovenija</a>,
          kjer so objavljeni trenutni veljavni ceniki in splošni pogoji poslovanja.
        </p>
      </section>

      <section>
        <h2>Prikaz svetovanja in dela s strankami</h2>
        <div className="media-content-box">
          <figure>
            <img
              src="/poslovanje.png"
              alt="Prikaz prostora za svetovanje in prodajo v poslovalnici"
              width="450"
            />
            <figcaption>Slika 2: Prostor za svetovanje in predstavitev ponudbe A1 naprav.</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}

export default Dejavnost;