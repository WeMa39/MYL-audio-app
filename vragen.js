//Constanten
const stap1 = document.querySelector("#stap-1");
const stap2 = document.querySelector("#stap-2");
const stap3 = document.querySelector("#stap-3");
const stap4 = document.querySelector("#stap-4");
const naarStap2 = document.querySelector("#naar-stap-2");
const naarStap1 = document.querySelector("#naar-stap-1");
const naarStap3 = document.querySelector("#naar-stap-3");
const terugNaarStap2 = document.querySelector("#terug-naar-stap-2");
const naarStap4 = document.querySelector("#naar-stap-4");
const terugNaarStap3 = document.querySelector("#terug-naar-stap-3");
const verstuur = document.querySelector("#verstuur-knop");
const kaartjesDetails = document.querySelector("#kaartjes-details");
const kiesWendy = document.querySelector('input[value="wendy"]');
const kiesKatleen = document.querySelector('input[value="katleen"]');
const vragenLoket ="https://script.google.com/macros/s/AKfycbwbTwbs-fLie3bvTnWyYIMgPINfQQi0Y-NSMIl-rynDBKDiYtYiSGHk-hv3Ur4QnYAKFA/exec"
const bedankt = document.querySelector("#bedankt");
const kleurenExtra = document.querySelector("#kleuren-extra");
const kortenaamExtra = document.querySelector("#korte-naam-extra");
const iphoneExtra = document.querySelector("#iphone-extra");
const tabbladenExtra = document.querySelector("#tabbladen-extra");
const grootteExtra = document.querySelector("#grootte-extra");
const wachtenExtra = document.querySelector("#wachten-extra");
const leesbaarheidkaartjesExtra = document.querySelector("#leesbaarheid-kaartjes-extra");
const inleiding = document.querySelector("#inleiding");

//Machientje om de waardes van de rondjes te lezen
function keuze(naam){
    const rondje = document.querySelector('input[name="' + naam + '"]:checked');
    if (rondje === null){
        return "niet ingevuld";
    }
    return rondje.value;
}

//De knop naar pagina 2 maken
naarStap2.addEventListener("click", function(){
    stap1.hidden = true;
    stap2.hidden = false;
});

//De knop om terug naar pagina 1 te gaan
naarStap1.addEventListener("click", function(){
    stap1.hidden = false;
    stap2.hidden = true;
    window.scrollTo(0, 0);
});

//De knop naar pagina 3 maken
naarStap3.addEventListener("click", function(){
    stap2.hidden = true;
    stap3.hidden = false;
    window.scrollTo(0, 0);
});

//De knop om terug naar pagina 2 te gaan
terugNaarStap2.addEventListener("click", function(){
    stap2.hidden = false;
    stap3.hidden = true;
    window.scrollTo(0, 0);
});

//De knop naar pagina 4 maken
naarStap4.addEventListener("click", function(){
    stap3.hidden = true;
    stap4.hidden = false;
    window.scrollTo(0, 0);
});

//De knop om terug naar pagina 3 te gaan
terugNaarStap3.addEventListener("click", function(){
    stap3.hidden = false;
    stap4.hidden = true;
    window.scrollTo(0, 0);
});

//Extra opties bij de kaartjes tonen
kiesWendy.addEventListener("click", function(){
    kaartjesDetails.hidden = false;
});

kiesKatleen.addEventListener("click", function(){
    kaartjesDetails.hidden = true;
});

//De antwoorden verzamelen en in een mail zetten
verstuur.addEventListener("click", async function(){
    let tekst = "";
    tekst = tekst + "STAP 1: DE APP\n";
    tekst = tekst + "Korte naam: " + keuze("korte-naam") + "\n";
    tekst = tekst + "Nieuwe naam: " + document.querySelector("#korte-naam-uitleg").value + "\n\n";
    tekst = tekst + "Kleuren: " + keuze("kleuren") + "\n";
    tekst = tekst + "Andere kleuren: " + document.querySelector("#kleuren-uitleg").value + "\n\n";
    tekst = tekst + "Iphone: " + keuze("iphone") + "\n";
    tekst = tekst + "Werking Iphone: " + document.querySelector("#iphone-uitleg").value + "\n\n";
    tekst = tekst + "-------------------------------" + "\n\n";

    const aangeduid = document.querySelectorAll('input[name="per-code"]:checked');
    const vinkjes = [];
    for (const vakje of aangeduid){
        vinkjes.push(vakje.value);
    }

    tekst = tekst + "STAP 2: DE BEHEERPAGINA\n";
    tekst = tekst + "Namen tabbladen: " + keuze("tabbladen") + "\n";
    tekst = tekst + "Naam tab Codes: " + document.querySelector("#tabCodes").value + "\n";
    tekst = tekst + "Naam tab Oefeningen: " + document.querySelector("#tabOefeningen").value + "\n\n";
    tekst = tekst + "Verwijderen of Verbergen: " + keuze("verwijderen") + "\n\n";
    tekst = tekst + "Cliënt verwijderen: " + keuze("client-verwijderen") + "\n\n";
    tekst = tekst + "Per code zien: " + vinkjes.join(", ") + "\n\n";
    tekst = tekst + "Groot en duidelijk genoeg: " + keuze("grootte") + "\n";
    tekst = tekst + "Aanpassingen: " + document.querySelector("#grootte-uitleg").value + "\n\n";
    tekst = tekst + "Wachtpuntjes: " + keuze("wachten") + "\n";
    tekst = tekst + "Waar wachtpuntjes: " + document.querySelector("#wachten-uitleg").value + "\n\n";
    tekst = tekst + "Plaats wijzigen: " + document.querySelector("#plaats").value + "\n\n";
    tekst = tekst + "-------------------------------" + "\n\n";

    tekst = tekst + "STAP 3: KAARTJES\n";
    tekst = tekst + "Wie print kaartjes: " + keuze("kaartjes") + "\n";
    tekst = tekst + "Aantal kaartjes: " + document.querySelector("#aantal-kaartjes-uitleg").value + "\n";
    tekst = tekst + "Dikte papier: " + document.querySelector("#dikte-papier-uitleg").value + "\n";
    tekst = tekst + "Kleur papier: " + document.querySelector("#kleur-papier-uitleg").value + "\n\n";
    tekst = tekst + "Leesbaarheid en grootte: " + keuze("leesbaarheid-kaartjes") + "\n";
    tekst = tekst + "Welke aanpassingen: " + document.querySelector("#leesbaarheid-uitleg").value + "\n\n";
    tekst = tekst + "-------------------------------" + "\n\n";

    tekst = tekst + "STAP 4: OVERDRACHT\n";
    tekst = tekst + "Hoe overdragen: " + keuze("overdracht") + "\n";
    tekst = tekst + "Toestemming GitHub: " + keuze("github") + "\n";
    tekst = tekst + "Opmerkingen: " + document.querySelector("#opmerkingen").value;

    //De antwoorden naar het loket sturen
    const pakje = {tekst: tekst};
    verstuur.textContent = "Bezig met verzenden...";
    const antwoorden = await fetch(vragenLoket, {method: "POST", body: JSON.stringify(pakje)});
    const mail = await antwoorden.json();
    verstuur.textContent ="Verstuur mijn antwoorden";
    if (mail.ok === false){alert("Er ging iets mis. Probeer het nog eens.");
    }else{
        stap4.hidden = true;
        bedankt.hidden = false;
        inleiding.hidden = true;
        window.scrollTo(0, 0);
    };
});

document.addEventListener("click", function(){
    if (keuze("kleuren") === "nee"){
        kleurenExtra.hidden = false;
    }else{
        kleurenExtra.hidden = true;
    };

    if (keuze("korte-naam") === "aanpassen"){
        kortenaamExtra.hidden = false;
    }else{
        kortenaamExtra.hidden = true;
    };

    if (keuze("iphone") === "nee"){
        iphoneExtra.hidden = false;
    }else{
        iphoneExtra.hidden = true;
    };

    if (keuze("tabbladen") === "aanpassen"){
        tabbladenExtra.hidden = false;
    }else{
        tabbladenExtra.hidden = true;
    };

    if (keuze("grootte") === "nee"){
        grootteExtra.hidden = false;
    }else{
        grootteExtra.hidden = true;
    };

    if (keuze("wachten") === "ja"){
        wachtenExtra.hidden = false;
    }else{
        wachtenExtra.hidden = true;
    };

    if (keuze("leesbaarheid-kaartjes") === "nee"){
        leesbaarheidkaartjesExtra.hidden = false;
    }else{
        leesbaarheidkaartjesExtra.hidden = true;
    };
});