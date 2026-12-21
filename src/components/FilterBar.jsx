function FilterBar({
  iskalniNiz,
  setIskalniNiz,
  kategorija,
  setKategorija,
  maxCena,
  setMaxCena,
  samoRazpolozljive,
  setSamoRazpolozljive,
  sortiranje,
  setSortiranje,
  kategorije,
  ponastaviFiltre,
  steviloRezultatov,
}) {
  return (
    <section className="filter-bar">
      <div className="filter-grid">
        <div className="filter-group">
          <label htmlFor="iskanje">Iskanje po nazivu:</label>
          <input
            type="text"
            id="iskanje"
            placeholder="npr. A1, diagnostika..."
            value={iskalniNiz}
            onChange={(e) => setIskalniNiz(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="kategorija">Kategorija:</label>
          <select
            id="kategorija"
            value={kategorija}
            onChange={(e) => setKategorija(e.target.value)}
          >
            <option value="">Vse kategorije</option>
            {kategorije.map((kat) => (
              <option key={kat} value={kat}>
                {kat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="maxCena">Max cena (€):</label>
          <input
            type="number"
            id="maxCena"
            min="0"
            placeholder="Brez omejitve"
            value={maxCena}
            onChange={(e) => setMaxCena(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="sortiranje">Razvrsti po:</label>
          <select
            id="sortiranje"
            value={sortiranje}
            onChange={(e) => setSortiranje(e.target.value)}
          >
            <option value="naziv-asc">Naziv (A–Ž)</option>
            <option value="naziv-desc">Naziv (Ž–A)</option>
            <option value="cena-asc">Cena (najnižja najprej)</option>
            <option value="cena-desc">Cena (najvišja najprej)</option>
          </select>
        </div>
      </div>

      <div className="filter-footer">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={samoRazpolozljive}
            onChange={(e) => setSamoRazpolozljive(e.target.checked)}
          />
          Prikaži samo trenutno razpoložljive storitve
        </label>

        <div className="filter-actions">
          <span className="rezultati-stevec">
            Najdenih rezultatov: <strong>{steviloRezultatov}</strong>
          </span>
          <button type="button" onClick={ponastaviFiltre} className="btn-reset">
            Ponastavi filtre
          </button>
        </div>
      </div>
    </section>
  );
}

export default FilterBar;