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
            label.textContent = oef.titel;
            vinklijst.appendChild(label);
            const vakje = document.createElement("input");
            vakje.type = "checkbox";
            vakje.value = oef.id;
            label.prepend(vakje); //zet het vakje vooraan in het label
        }
    }
}

inlogknop.addEventListener("click", function(){
    controleer(wachtwoordVak.value);
});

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