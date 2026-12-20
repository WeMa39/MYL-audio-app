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
const laden = document.querySelector("#laden");
const spelerBlok = document.querySelector("#speler-blok");
const loketAdres = "https://script.google.com/macros/s/AKfycbxWa5u2m1HNakqepDwFnBakZ0u2QewJSUkBFrlmPo-Dq6hilgzhDt27E7kP9zBSS7Ao/exec";
const lijstVak = document.querySelector("#lijst");


//Naar het 'loket' stappen en de oefeningen vragen
async function vraagLoket(code) { //Een parameter is een variabele die de functie zelf maakt, maar nog leeg is. Hij krijgt pas een waarde op het moment dat je de functie oproept.
    const adres = loketAdres + "?code=" + code;
    knop.textContent = "Even zoeken";
    let puntjes = 0;
    const wekker = setInterval(function(){
        puntjes = puntjes + 1;
        if (puntjes > 3){
            puntjes = 0;
        }
        knop.textContent = "Even zoeken" + ".".repeat(puntjes);
    }, 500);//500 is een halve seconde

    const antwoord = await fetch(adres);
    const lijst = await antwoord.json();
    clearInterval(wekker);
    knop.textContent = "Open mijn oefeningen";
    if (lijst.length === 0){
        alert("Deze code kennen we niet. Kijk ze even na.");
    }else{
        localStorage.setItem("myl-code", code);
        schermCode.hidden = true;
        schermOefeningen.hidden = false; //maak het scherm zichtbaar
        toonCode.textContent = code;
        lijstVak.textContent = "";
        for (const oef of lijst){
            const li = document.createElement("li"); //document.createElement("li") maat een nieuwe, lege li. Hij staat nog niet op het scherm.
           
            const naam = document.createElement("b"); //voegt de titel van de oefening toe aan de li
            naam.textContent = oef.titel;
            li.appendChild(naam);
            const duur = document.createElement("span"); //voegt de duur van de oefening toe aan de li
            duur.textContent = oef.duur;
            li.appendChild(duur);
            const knopje = document.createElement("div");
            knopje.textContent = "▶";
            knopje.className = "rondje";
            li.appendChild(knopje);

            lijstVak.appendChild(li); //voegt de li toen aan de ul
            li.addEventListener("click", async function(){ //de linken van de oefeningen koppelen aan de li's
                laden.hidden = false; //maak de bloem en pluisjes zichtbaar
                spelerBlok.hidden = true; //laat het spelersblok verdwijnen
                const antwoordGeluid = await fetch(loketAdres + "?id=" + oef.driveId); //de app vraagt het geluid aan het loket
                const geluid = await antwoordGeluid.json();
                speler.src = "data:" + geluid.type + ";base64," + geluid.data; //het geluid wordt aan de speler gegeven en zegt "dit is geen adres, het geluid zit hier zelf in, als tekst". De speler zet het dan zelf terug om naar geluid.
                laden.hidden = true; //maakt de bloem en pluisjes onzichtbaar
                spelerBlok.hidden = false; //laat het spelersblok verschijnen
                titel.textContent = oef.titel;
                speler.play();
                speelKnop.textContent = "❚❚";
            });
        }    
    }
}


// Code onthouden in browser
const bewaard = localStorage.getItem("myl-code");
if (bewaard){
    vak.value = bewaard;
    vraagLoket(vak.value);
}

// Het scherm met de oefeningen zien als de code ingevuld is
knop.addEventListener("click", function(){
    if (vak.value === ""){
        alert("Vul eerst je code in.");
    }else{
        vraagLoket(vak.value);
    }
});

vak.addEventListener("keydown", function(e){
    if (e.key === "Enter"){
        vraagLoket(vak.value);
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
        speelKnop.textContent = "❚❚";
    }else{
        speler.pause();
        speelKnop.textContent = "▶";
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

