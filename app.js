const knop = document.querySelector("button");
const vak = document.querySelector("#code");

const bewaard = localStorage.getItem("myl-code");
if (bewaard){
    vak.value = bewaard;
}

knop.addEventListener("click", function() {
    if (vak.value === ""){
        alert("Vul eerst je code in.")
    }else{
        localStorage.setItem("myl-code", vak.value);
        alert("Je typte: " + vak.value);
    }
});