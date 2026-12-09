
// Haetaan pelialue ja piirto-ominaisuudet
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Auton tiedot
let auto = {
    x: 100,
    y: 300,
    nopeus: 5
};

// Pelin tila
let peliKaynnissa = false;

// Piirretään auto
function piirraAuto() {
    // Auton runko
    ctx.fillStyle = "red";
    ctx.fillRect(auto.x, auto.y, 60, 30);

    // Auton renkaat
    ctx.fillStyle = "black";
    ctx.beginPath();
    ctx.arc(auto.x + 15, auto.y + 30, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(auto.x + 45, auto.y + 30, 8, 0, Math.PI * 2);
    ctx.fill();
}

// Piirretään peli
function piirraPeli() {
    // Tausta
    ctx.fillStyle = "lightblue";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Maa
    ctx.fillStyle = "green";
    ctx.fillRect(0, 350, canvas.width, 50);

    // Auto
    piirraAuto();
}

// Aloitetaan peli
function startGame() {
    peliKaynnissa = true;

    // Piilotetaan valikko
    document.querySelector(".menu").style.display = "none";

    // Näytetään pelialue
    canvas.style.display = "block";

    // Piirretään peli
    piirraPeli();
}

// Auton ohjaus näppäimistöllä
document.addEventListener("keydown", function(event) {

    if (!peliKaynnissa) {
        return;
    }

    if (event.key === "ArrowRight") {
        auto.x += auto.nopeus;
    }

    if (event.key === "ArrowLeft") {
        auto.x -= auto.nopeus;
    }

    // Estetään autoa menemästä pelialueen ulkopuolelle
    auto.x = Math.max(0, Math.min(auto.x, canvas.width - 60));

    // Piirretään peli uudelleen
    piirraPeli();
});
