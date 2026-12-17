import '../styles/kontakt.css';

function Kontakt() {
  return (
    <div className="contact-layout">
      <section className="contact-info-card">
        <h2>Uradni kontaktni podatki</h2>
        <p>Če želite, nas lahko kontaktirate tudi direktno preko spodnjih podatkov:</p>
        <ul>
          <li><strong>Naziv organizacije:</strong> Beecom računalniki, Andrej Doberšek s.p.</li>
          <li><strong>Status:</strong> Pooblaščeni partner za A1 Slovenija</li>
          <li><strong>Naslov poslovalnice:</strong> Ljubljanska cesta 39, 2310 Slovenska Bistrica</li>
          <li><strong>Telefon:</strong> 040 411 683</li>
          <li><strong>E-pošta:</strong> info@beecom.si</li>
        </ul>
      </section>

      <section className="form-card">
        <h2>Spletni kontaktni obrazec</h2>
        <p>
          Izpolnite spodnji obrazec za oddajo vprašanja ali povpraševanja. Na vaše sporočilo
          bomo odgovorili v najkrajšem možnem času.
        </p>

        <form action="#" method="POST">
          <fieldset>
            <legend>Osebni podatki in kontakt</legend>

            <p>
              <label htmlFor="ime">Ime in priimek:</label>
              <input type="text" id="ime" name="ime" required placeholder="Vnesite vaše ime in priimek" />
            </p>

            <p>
              <label htmlFor="email">Elektronski naslov:</label>
              <input type="email" id="email" name="email" required placeholder="primer@domena.si" />
            </p>

            <p>
              <label htmlFor="telefon">Telefonska številka (opcijsko):</label>
              <input type="tel" id="telefon" name="telefon" placeholder="040 123 456" />
            </p>
          </fieldset>

          <fieldset>
            <legend>Vsebina sporočila</legend>

            <p>
              <label htmlFor="razlog">Razlog za stik / Področje:</label>
              <select id="razlog" name="razlog" required defaultValue="">
                <option value="" disabled>Izberite razlog za stik</option>
                <option value="a1_mobilni">A1 Mobilni paket in naprave</option>
                <option value="a1_fiksni">A1 Fiksni internet / TV / Optika</option>
                <option value="servis">Računalniški servis in popravilo</option>
                <option value="poslovni">Poslovni paketi za s.p. / podjetja</option>
                <option value="ostalo">Splošno povpraševanje</option>
              </select>
            </p>

            <p>
              <label htmlFor="sporocilo">Vaše sporočilo:</label>
              <textarea id="sporocilo" name="sporocilo" rows="5" cols="35" required placeholder="Napišite vaše vprašanje ali opis težave..." />
            </p>
          </fieldset>

          <p>
            <input type="submit" value="Pošlji povpraševanje" />
            <input type="reset" value="Počisti obrazec" />
          </p>
        </form>
      </section>
    </div>
  );
}

export default Kontakt;