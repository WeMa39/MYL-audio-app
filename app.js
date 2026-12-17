// Constanten
/* 
document is je hele pagina, alles wat in index.html staat.
.querySelector(...) betekent "zoek in die pagina naar ...".
"#balk" zegt wat je zoekt: het onderdeel met id balk. Het hekje betekent "id", net zoals in CSS.
const balk = geeft wat gevonden is een naam, zodat je het verder in je code kan gebruiken. */
const knop = document.querySelector("#open-knop");
const vak = document.querySelector("#code");
const schermCode = document.querySelector("#scherm-code");
const schermOefeningen = document.querySelector("#scherm-oefeningen");
const toonCode = document.querySelector("#toon-code");
const wijzigKnop = document.querySelector("#wijzig-knop");
const speler = document.querySelector("#speler");
const speelKnop = document.querySelector("#speel-knop");
const balk = document.querySelector("#balk");
const tijdTekst = document.querySelector("#tijd");
const terugKnop = document.querySelector("#terug-knop");
const vooruitKnop = document.querySelector("#vooruit-knop");
const titel = document.querySelector("#titel");
const loketAdres = "https://script.google.com/macros/s/AKfycbxWa5u2m1HNakqepDwFnBakZ0u2QewJSUkBFrlmPo-Dq6hilgzhDt27E7kP9zBSS7Ao/exec";


//Naar het 'loket' stappen en de oefeningen vragen
async function vraagLoket(code) { //Een parameter is een variabele die de functie zelf maakt, maar nog leeg is. Hij krijgt pas een waarde op het moment dat je de functie oproept.
    const adres = loketAdres + "?code=" + code;
    console.log(adres);
    knop.textContent = "Even zoeken...";
    const antwoord = await fetch(adres);
    console.log(antwoord);
    const lijst = await antwoord.json();
    knop.textContent = "Open mijn oefeningen";
    console.log(lijst);
    if (lijst.length === 0){
        alert("Deze code kennen we niet. Kijk ze even na.");
    }else{
        localStorage.setItem("myl-code", code);
        schermCode.hidden = true;
        schermOefeningen.hidden = false;
        toonCode.textContent = code;
    }
}


//querySelector geeft één element terug. querySelectorAll geeft er alle, als een soort lijst
const oefeningen = document.querySelectorAll("#lijst li");


// Code onthouden in browser
const bewaard = localStorage.getItem("myl-code");
if (bewaard){
    vak.value = bewaard;
    schermCode.hidden = true;
    schermOefeningen.hidden = false;
    toonCode.textContent = vak.value;
}

// Het scherm met de oefeningen zien als de code ingevuld is
knop.addEventListener("click", function(){
    if (vak.value === ""){
        alert("Vul eerst je code in.");
    }else{
        vraagLoket(vak.value)
    }
});

// Het scherm om de code in te geven terug laten zien
wijzigKnop.addEventListener("click", function(){
    schermCode.hidden = false;
    schermOefeningen.hidden = true;
});

// Wisselen tussen afspelen en pauze
speelKnop.addEventListener("click", function(){
    if (speler.paused === true){
        speler.play();
        speelKnop.textContent = "Pauze";
    }else{
        speler.pause();
        speelKnop.textContent = "Afspelen";
    }
});

// Geeft weer hoeveel tijd er al afgespeeld is
speler.addEventListener("timeupdate", function(){
    if (speler.duration){
        balk.value = (speler.currentTime/speler.duration)*100;
        tijdTekst.textContent = tijd(speler.currentTime) + " / " + tijd(speler.duration);
    };
});

// Zet seconden om naar minuten:seconden, bv. 72 wordt "1:12"
function tijd(seconden){
    const min = Math.floor(seconden / 60);
    const sec = Math.floor(seconden % 60);
    return min + ":" + String(sec).padStart(2, "0"); //padStart(2, "0") zorgt dat 5 seconden "05" wordt, zodat je "1:05" krijgt en niet "1:5".
};

// Je zet de audio 15 seconden terug
terugKnop.addEventListener("click", function(){
    speler.currentTime = speler.currentTime - 15;
});

// Je zet de audio 15 seconden vooruit
vooruitKnop.addEventListener("click", function(){
    speler.currentTime = speler.currentTime + 15;
});

// Elke oefening zijn eigen klik-Listener geven, zonder dat je 3 keer hetzelfde moet schrijven
for (const oefening of oefeningen){
    oefening.addEventListener("click", function(){
        speler.src = oefening.dataset.bestand;
        titel.textContent = oefening.textContent;
        speler.play();
        speelKnop.textContent = "Pauze";
    });
};