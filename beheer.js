// Constanten
const loketAdres = "https://script.google.com/macros/s/AKfycbxWa5u2m1HNakqepDwFnBakZ0u2QewJSUkBFrlmPo-Dq6hilgzhDt27E7kP9zBSS7Ao/exec";
const wachtwoordVak = document.querySelector("#wachtwoord");
const inlogknop = document.querySelector("#login-knop");
const schermLogin = document.querySelector("#scherm-login");
const schermBeheer = document.querySelector("#scherm-beheer");
const codeVak = document.querySelector("#nieuwe-code");
const vinklijst = document.querySelector("#vinklijst");
const opslaanKnop = document.querySelector("#opslaan-knop");
const zoekKnop = document.querySelector("#zoek-knop");
const bewaarKnop = document.querySelector("#bewaar-knop");
const schermOefeningen = document.querySelector("#scherm-oefeningen");
const naarOefeningen = document.querySelector("#naar-oefeningen");
const naarCodes = document.querySelector("#naar-codes");
const titelVak = document.querySelector("#oef-titel");
const bestandVak = document.querySelector("#oef-bestand");
const toevoegKnop = document.querySelector("#toevoeg-knop");
const oefKeuze = document.querySelector("#oef-keuze");
const verwijderKnop = document.querySelector("#verwijder-knop");

//Variabelen
let onthouden = "";


//Het loket vragen of het wachtwoord klopt
async function controleer(ww) {
    const adres = loketAdres + "?wachtwoord=" + ww; //Aanmaken van het loketadres
    inlogknop.textContent = "Wachtwoord controleren...";
    const uitslag = await fetch(adres);
    const briefje = await uitslag.json();
    inlogknop.textContent = "Inloggen";
    if (briefje.ok === false){
        alert("Dit wachtwoord klopt niet.")
    }else{
        schermLogin.hidden = true;
        schermBeheer.hidden = false;
        onthouden = ww;
        for (const oef of briefje.oefeningen){
            const label = document.createElement("label");
            const tekst = document.createElement("div");
            label.appendChild(tekst);
            const naam = document.createElement("b");
            naam.textContent = oef.titel;
            tekst.appendChild(naam);
            const duur = document.createElement("span");
            duur.textContent = oef.duur;
            tekst.appendChild(duur);
            vinklijst.appendChild(label);
            const vakje = document.createElement("input");
            vakje.type = "checkbox";
            vakje.value = oef.id;
            label.prepend(vakje); //zet het vakje vooraan in het label

            const keuze = document.createElement("option");
            keuze.textContent = oef.titel;
            keuze.value = oef.id;
            oefKeuze.appendChild(keuze);
        }
    }
}

inlogknop.addEventListener("click", function(){
    controleer(wachtwoordVak.value);
});

//De entertoets gebruiken voor de wachtwoordknop
wachtwoordVak.addEventListener("keydown", function(e){
    if (e.key === "Enter"){
        controleer(wachtwoordVak.value);
    }
});

opslaanKnop.addEventListener("click", async function(){
    const aangevinkt = document.querySelectorAll("#vinklijst input:checked");
    const ids = [];
    for (const vakje of aangevinkt){
        ids.push(vakje.value);
    };
    const adres = loketAdres + "?nieuweCode=" + codeVak.value + "&oefeningen=" + ids.join(",") + "&wachtwoord=" + onthouden;
    opslaanKnop.textContent = "Even opslaan...";
    const uitslag = await fetch(adres);
    const briefje = await uitslag.json();
    opslaanKnop.textContent = "Opslaan";
    if (briefje.ok === false){
        alert(briefje.melding);
    }else{
        alert("Opgeslagen! De cliënt kan nu inloggen met deze code.");
    };
    codeVak.value = "";
    for (const vakje of aangevinkt){
        vakje.checked = false;
        }
});

zoekKnop.addEventListener("click", async function(){
    const adres = loketAdres + "?zoekCode=" + codeVak.value + "&wachtwoord=" + onthouden;
    zoekKnop.textContent = "Even zoeken...";
    const uitslag = await fetch(adres);
    const briefje = await uitslag.json();
    zoekKnop.textContent = "Bestaande code zoeken";
    //foute code melden
    if (briefje.ok === false){
        alert(briefje.melding);
    }else{
        //de lijst van alle oefeningen opvragen
        const alleVakjes = document.querySelectorAll("#vinklijst input");
        for (const vakje of alleVakjes){
            //weergeven welke vakjes aangevinkt zijn en welk niet
            if (briefje.oefeningen.includes(vakje.value)){
                vakje.checked = true; 
            }else{
                vakje.checked = false;
            };
        }
        bewaarKnop.hidden = false;
        opslaanKnop.hidden = true;
    }
});

bewaarKnop.addEventListener("click", async function(){
    const aangevinkt = document.querySelectorAll("#vinklijst input:checked");
    const ids = [];
    for (const vakje of aangevinkt){
        ids.push(vakje.value);
    };
    const adres = loketAdres + "?wijzigCode=" + codeVak.value + "&oefeningen=" + ids.join(",") + "&wachtwoord=" + onthouden;
    bewaarKnop.textContent = "Bezig met bewaren...";
    const uitslag = await fetch(adres);
    const briefje = await uitslag.json();
    bewaarKnop.textContent = "Wijzigingen bewaren";
    if (briefje.ok === false){
        alert(briefje.melding);
    }else{
        alert("De oefeningen van deze code zijn aangepast.");
        bewaarKnop.hidden = true;
        opslaanKnop.hidden = false;
    };
    codeVak.value = "";
    for (const vakje of aangevinkt){
        vakje.checked = false;
        }
});

codeVak.addEventListener("keydown", function(e){
    if (e.key === "Enter"){
        zoekKnop.click();
    }
});

naarOefeningen.addEventListener("click", function(){
    schermBeheer.hidden = true;
    schermOefeningen.hidden = false;
});

naarCodes.addEventListener("click", function(){
    schermBeheer.hidden = false;
    schermOefeningen.hidden = true;
});

// Machientje: zet een bestand om naar base64-tekst
function leesAlsBase64(bestand){
    return new Promise(function(klaar){
        const lezer = new FileReader();
        lezer.onload = function(){
            klaar(lezer.result.split(",")[1]);
        };
        lezer.readAsDataURL(bestand);
    });
}

// Machientje: bepaalt hoe lang een audiobestand duurt, bv. "2:47 min"
function bepaalDuur(bestand){
    return new Promise(function(klaar){
        const geluid = new Audio();
        geluid.onloadedmetadata = function(){
            const seconden = Math.round(geluid.duration);
            const min = Math.floor(seconden / 60);
            const sec = seconden % 60;
            klaar(min + ":" + String(sec).padStart(2, "0"));
        };
        geluid.src = URL.createObjectURL(bestand);
    });
}

toevoegKnop.addEventListener("click", async function(){
    const bestand = bestandVak.files[0];
    const data = await leesAlsBase64(bestand);
    const duur = await bepaalDuur(bestand);
    const pakje = {
        wachtwoord: onthouden,
        titel: titelVak.value,
        naam: bestand.name,
        type: bestand.type,
        data: data,
        duur: duur
    };
    //De 3 puntjes een voor een laten verschijnen en verdwijnen
    toevoegKnop.textContent = "Bezig met toevoegen";
    let puntjes = 0;
    const wekker = setInterval(function(){
        puntjes = puntjes + 1;
        if (puntjes > 3){
            puntjes = 0;
        }
        toevoegKnop.textContent = "Bezig met toevoegen" + ".".repeat(puntjes);
    }, 500);

    const uitslag = await fetch(loketAdres, {
        method: "POST", //Toont aan dat het om een doos en geen brief gaat
        body: JSON.stringify(pakje) //Maakt tekst van de audio, titel, duur, ... om het te versturen
    });
    const briefje = await uitslag.json();
    clearInterval(wekker);
    toevoegKnop.textContent = "Toevoegen";
    if (briefje.ok === false){
        alert(briefje.melding);
    }else{
        alert("De oefening is toegevoegd.");
        titelVak.value = "";
        bestandVak.value = "";
        const label = document.createElement("label");
            const tekst = document.createElement("div");
            label.appendChild(tekst);
            const naam = document.createElement("b");
            naam.textContent = briefje.titel;
            tekst.appendChild(naam);
            const duurTekst = document.createElement("span");
            duurTekst.textContent = duur;
            tekst.appendChild(duurTekst);
            vinklijst.appendChild(label);
            const vakje = document.createElement("input");
            vakje.type = "checkbox";
            vakje.value = briefje.id;
            label.prepend(vakje); //zet het vakje vooraan in het label
    }
});

//De knop verwijderen laten werken
verwijderKnop.addEventListener("click", async function(){
    const zeker = confirm("Ben je zeker dat je deze oefening wilt verwijderen?");
    if (zeker === false){
        return;
    }
    const adres = loketAdres + "?verwijder=" + oefKeuze.value + "&wachtwoord=" + onthouden;
    verwijderKnop.textContent = "Bezig met verwijderen...";
    const uitslag = await fetch(adres);
    const briefje = await uitslag.json();
    verwijderKnop.textContent = "Verwijderen";
    //Fout melden
    if (briefje.ok === false){
        alert(briefje.melding);
    }else{
        alert("De oefening is verwijderd.");
        const alleVakjes = document.querySelectorAll("#vinklijst input");
        for (const vakje of alleVakjes){
            //Het kaartje van de verwijderd oefening weghalen
            if (oefKeuze.value === vakje.value){
                vakje.parentElement.remove();
            }
        }
        oefKeuze.selectedOptions[0].remove();   
    };     
});