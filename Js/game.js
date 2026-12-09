// Haetaan pelialue
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Auton tiedot
let auto = {
    x: 100,
    y: 300,
    nopeus: 5
};

// Piirretään auto
function piirraAuto() {
    ctx.fillStyle = "red";
    ctx.fillRect(auto.x, auto.y, 60, 30);

    // Renkaat
    ctx.fillStyle = "black";
    ctx.fillRect(auto.x + 5, auto.y + 25, 15, 15);
    ctx.fillRect(auto.x + 40, auto.y + 25, 15, 15);
}

// Piirretään peli
function piirraPeli() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Tausta
    ctx.fillStyle = "lightblue";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    piirraAuto();
}

// Auton ohjaus
document.addEventListener("keydown", function(event) {
    if (event.key === "D" || event.key === "ArrowRight") {
        auto.x += auto.nopeus;
    }

    if (event.key === "A" || event.key === "ArrowLeft") {
        auto.x -= auto.nopeus;
    }

    // Estetään autoa menemästä pelialueen ulkopuolelle
    auto.x = Math.max(0, Math.min(auto.x, canvas.width - 60));

    piirraPeli();
});

// Käynnistetään piirto
piirraPeli();