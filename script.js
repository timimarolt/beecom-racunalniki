document.addEventListener("DOMContentLoaded", function() {

  
    // NALOGA 1: Interaktivni pozdrav in živa ura (index.html)

    const greetingContainer = document.getElementById("live-greeting");
    
    if (greetingContainer) {
        function posodobiUroInPozdrav() {
            const zdaj = new Date();
            const ura = zdaj.getHours();
            const minute = String(zdaj.getMinutes()).padStart(2, '0');
            const sekunde = String(zdaj.getSeconds()).padStart(2, '0');
            
            let pozdravText = "";
            if (ura < 12) {
                pozdravText = "Dobro jutro";
            } else if (ura < 18) {
                pozdravText = "Dober dan";
            } else {
                pozdravText = "Dober večer";
            }
            
            const casString = `${ura}:${minute}:${sekunde}`;
            greetingContainer.innerHTML = `<h3>${pozdravText} - ${casString}</h3>`;
        }

        posodobiUroInPozdrav();
        setInterval(posodobiUroInPozdrav, 1000);
    }

    // NALOGA 2: Dinamično ustvarjanje kartic (dejavnost.html)

    const dejavnostiContainer = document.getElementById("dejavnosti-container");

    if (dejavnostiContainer) {
        // Polje z najmanj petimi objekti (zahteva naloge)
        const dejavnostiPodatki = [
            { naslov: "Servis računalnikov", opis: "Hitro popravilo prenosnikov in namiznih računalnikov ter čiščenje.", prostihMest: 3 },
            { naslov: "A1 mobilni paketi", opis: "Svetovanje, izbira paketov in sklepanje naročniških razmerij.", prostihMest: 5 },
            { naslov: "Optični internet", opis: "Preverjanje možnosti priklopa in nastavitev domačega omrežja.", prostihMest: 0 }, // Prikazalo bo "Zasedeno"
            { naslov: "Poslovna telekomunikacija", opis: "Prilagojene rešitve in poslovni paketi za s.p.-je ter podjetja.", prostihMest: 2 },
            { naslov: "Tehnično svetovanje", opis: "Strokovna pomoč pri nakupu nove računalniške opreme in komponent.", prostihMest: 4 }
        ];

        dejavnostiPodatki.forEach(item => {
            // Preverimo proste mesta glede na zahtevo naloge
            let statusMest = item.prostihMest === 0 ? "<strong style='color: #E30613;'>Zasedeno</strong>" : `Prosta mesta: ${item.prostihMest}`;

            const card = document.createElement("div");
            card.className = "feature-card"; 
            card.innerHTML = `
                <h3>${item.naslov}</h3>
                <p>${item.opis}</p>
                <p style="font-weight: bold; margin-top: 10px;">${statusMest}</p>
            `;
            
            dejavnostiContainer.appendChild(card);
        });
    }


    // NALOGA 3: Interaktivni kalkulator (informacije.html)

    const izracunajBtn = document.getElementById("izracunajBtn");

    if (izracunajBtn) {
        izracunajBtn.addEventListener("click", function() {
            const stNaprav = parseInt(document.getElementById("stNaprav").value) || 0;
            const stopnja = parseInt(document.getElementById("zahtevnost").value) || 1;
            
            // Preprosta formula za izračun časa servisa
            const skupajUr = stNaprav * stopnja * 1.5;
            
            document.getElementById("rezultatIzracuna").innerText = `Okvirni čas popravila: ${skupajUr} ur(e).`;
        });
    }

});