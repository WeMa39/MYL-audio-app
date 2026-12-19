// Constanten
const loketAdres = "https://script.google.com/macros/s/AKfycbxWa5u2m1HNakqepDwFnBakZ0u2QewJSUkBFrlmPo-Dq6hilgzhDt27E7kP9zBSS7Ao/exec";
const wachtwoordVak = document.querySelector("#wachtwoord");
const inlogknop = document.querySelector("#login-knop");
const schermLogin = document.querySelector("#scherm-login");
const schermBeheer = document.querySelector("#scherm-beheer");
let onthouden = ""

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
    };
}

inlogknop.addEventListener("click", function(){
    controleer(wachtwoordVak.value);
});