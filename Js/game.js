
// Haetaan pelialue
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Haetaan valikko ja painike
const menu = document.getElementById("menu");
const startButton = document.getElementById("startButton");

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

    ctx.beginPath();
    ctx.arc(auto.x + 15, auto.y + 30, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(auto.x + 45, auto.y + 30, 8, 0, Math.PI * 2);
    ctx.fill();
}

// Piirretään pelialue
function piirraPeli() {
    // Taivas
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
    menu.style.display = "none";
    canvas.style.display = "block";

    piirraPeli();
}

// Painikkeen toiminto
startButton.addEventListener("click", startGame);

// Auton liikuttaminen
document.addEventListener("keydown", function(event) {

    if (canvas.style.display === "none") {
        return;
    }

    if (event.key === "ArrowRight") {
        auto.x += auto.nopeus;
    }

    if (event.key === "ArrowLeft") {
        auto.x -= auto.nopeus;
    }

    // Estetään autoa menemästä ulos
    auto.x = Math.max(0, Math.min(auto.x, canvas.width - 60));

    piirraPeli();
});
