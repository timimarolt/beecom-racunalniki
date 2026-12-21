import '../styles/informacije.css';

function Informacije() {
  return (
    <>
      <section className="info-box">
        <h2>Lokacija in dostopnost</h2>
        <p>
          Poslovalnica podjetja <strong>Beecom računalniki, Andrej Doberšek s.p.</strong> se
          nahaja na dostopni lokaciji v <strong>Slovenski Bistrici</strong>. Lokacija je
          prilagojena obiskovalcem, ki želijo hitro in brezskrbno urediti svoje zadeve z A1
          ali prinesti računalnik v servis.
        </p>
        <ul>
          <li><strong>Naslov:</strong> Ljubljanska cesta 39, 2310 Slovenska Bistrica</li>
          <li><strong>Parkiranje:</strong> Brezplačna parkirna mesta so na voljo neposredno ob poslovalnici.</li>
          <li><strong>Dostopnost:</strong> Enostaven dostop za vse generacije.</li>
        </ul>
      </section>

      <section className="info-box">
        <h2>Redni delovni čas</h2>
        <p>Naše poslovanje poteka v spodaj navedenem času:</p>
        <ul>
          <li><strong>Ponedeljek - Petek:</strong> 09:00 - 18:00</li>
          <li><strong>Sobota:</strong> 09:00 - 12:00</li>
          <li><strong>Nedelja in prazniki:</strong> Zaprto</li>
        </ul>
      </section>

      <section>
        <h2>Preglednica storitev in okvirnih rokov</h2>
        <p>
          V spodnji tabeli so prikazane glavne vrste storitev, ki jih nudimo, ter predvideni
          čas izvedbe ali reševanja za posamezno storitev:
        </p>

        <div className="table-responsive">
          <table>
            <caption>Tabela 1: Pregled glavnih storitev in rokov izvedbe</caption>
            <thead>
              <tr>
                <th>Vrsta storitve</th>
                <th>Področje delovanja</th>
                <th>Okviren čas izvedbe / ureditve</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Sklenitev novega A1 paketa</td>
                <td>Telekomunikacije</td>
                <td>15 do 30 minut</td>
              </tr>
              <tr>
                <td>Podaljšanje naročniške pogodbe</td>
                <td>Telekomunikacije</td>
                <td>10 do 20 minut</td>
              </tr>
              <tr>
                <td>Pregled in diagnostika računalnika</td>
                <td>Računalniški servis</td>
                <td>1 delovni dan</td>
              </tr>
              <tr>
                <td>Čiščenje prenosnika in menjava paste</td>
                <td>Računalniški servis</td>
                <td>1 do 2 delovna dneva</td>
              </tr>
              <tr>
                <td>Svetovanje za podjetja in s.p.</td>
                <td>Poslovne rešitve</td>
                <td>Po predhodnem dogovoru</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export default Informacije;