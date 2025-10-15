var duyme = document.querySelector(".duyme");
var sahe = document.querySelector(".sahe");
var saygac = document.querySelector(".saygac");
var rengler = ["red", "green", "blue", "orange", "purple", "pink"];
var say = 0;

duyme.addEventListener("click", function () {
    var random = Math.floor(Math.random() * rengler.length);

    var daire = document.createElement("div");
    daire.className = "daire";

    daire.style.backgroundColor = rengler[random];

    daire.addEventListener("click", function () {
        saygac.innerHTML = "Toplanan daireler: " + say;
        daire.remove();
    });

    sahe.appendChild(daire);
});