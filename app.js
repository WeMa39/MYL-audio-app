const knop = document.querySelector("button");
const vak = document.querySelector("#code");

knop.addEventListener("click", function() {
    alert("Je typte: " + vak.value);
});