import '../styles/index.css';

function Domov() {
  return (
    <>
      <section className="hero-section">
        <h2>O naši dejavnosti</h2>
        <p>
          Podjetje <strong>Beecom računalniki, Andrej Doberšek s.p.</strong> združuje
          dolgoletne strokovne izkušnje s področja računalniškega servisa ter uradnega
          zastopništva za vodilnega ponudnika telekomunikacijskih storitev, <strong>A1 Slovenija</strong>.
          Delujemo v lokalnem okolju Slovenske Bistrice, kjer strankam omogočamo celovite rešitve na enem mestu.
        </p>
      </section>

      <section>
        <h2>Komu je dejavnost namenjena?</h2>
        <p>Naše storitve so namenjene širši lokalni javnosti:</p>
        <ul>
          <li>
            <strong>Zasebnim uporabnikom:</strong> Posameznikom in družinam, ki potrebujejo zanesljiv domači internet,
            televizijo, mobilne pakete ali popravilo osebnih računalnikov.
          </li>
          <li>
            <strong>Lokalnim podjetjem in s.p.-jem:</strong> Podjetnikom, ki iščejo prilagojene poslovne pakete za
            nemoteno komunikacijo ter zanesljivo tehnično podporo.
          </li>
        </ul>
      </section>

      <section>
        <h2>Ključni poudarki našega dela</h2>
        <div className="features-grid">
          <article className="feature-card">
            <h3>Osebni pristop in zaupanje</h3>
            <p>
              Strankam se posvetimo individualno, saj verjamemo, da je v današnjem digitalnem svetu ključnega pomena,
              da človek dobi sogovornika, ki mu prisluhne in svetuje brez zapletenega žargona.
            </p>
          </article>
          <article className="feature-card">
            <h3>Hitra lokalna odzivnost</h3>
            <p>
              Ker se nahajamo v Slovenski Bistrici, strankam ni treba potovati v večje regijske centre,
              temveč lahko vse pogodbe in tehnične preglede uredijo hitro in brez čakalnih vrst.
            </p>
          </article>
          <article className="feature-card">
            <h3>Dvojna strokovnost</h3>
            <p>
              Znanje s področja telekomunikacij (A1) in računalništva (servis in oprema) nam omogoča,
              da celostno rešujemo tehnične zadanke naših strank.
            </p>
          </article>
        </div>
      </section>

      <section>
        <h2>Utrip našega dela na terenu</h2>
        <figure>
          <img
            src="/slika_poslovalnica.png"
            alt="Notranjost podjetja Beecom računalniki v Slovenski Bistrici"
            width="450"
          />
          <figcaption>
            Slika 1: Naša poslovalnica v Slovenski Bistrici, kjer sprejemamo stranke in nudimo podporo.
          </figcaption>
        </figure>
      </section>
    </>
  );
}

export default Domov;