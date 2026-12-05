const knop = document.querySelector("#open-knop");
const vak = document.querySelector("#code");
const schermCode = document.querySelector("#scherm-code");
const schermOefeningen = document.querySelector("#scherm-oefeningen");
const toonCode = document.querySelector("#toon-code");
const wijzigKnop = document.querySelector("#wijzig-knop");


const bewaard = localStorage.getItem("myl-code");
if (bewaard){
    vak.value = bewaard;
    schermCode.hidden = true;
    schermOefeningen.hidden = false;
    toonCode.textContent = vak.value;
}

knop.addEventListener("click", function() {
    if (vak.value === ""){
        alert("Vul eerst je code in.");
    }else{
        localStorage.setItem("myl-code", vak.value);
        schermCode.hidden = true;
        schermOefeningen.hidden = false;
        toonCode.textContent = vak.value;
    }
});

wijzigKnop.addEventListener("click", function(){
    schermCode.hidden = false;
    schermOefeningen.hidden = true;
})