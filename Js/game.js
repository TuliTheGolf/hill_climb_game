
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Valikot
const menu = document.getElementById("menu");
const garage = document.getElementById("garage");
const garageInfo = document.getElementById("garageInfo");
const gameArea = document.getElementById("gameArea");

// Painikkeet
const startButton = document.getElementById("startButton");
const driveButton = document.getElementById("driveButton");
const garageButton = document.getElementById("garageButton");
const backButton = document.getElementById("backButton");
const garageBackButton = document.getElementById("garageBackButton");
const menuButton = document.getElementById("menuButton");

const previousCar = document.getElementById("previousCar");
const nextCar = document.getElementById("nextCar");

// Autot
const autot = [
    {
        nimi: "PERUSAUTO",
        kuva: "images/auto1.webp",
        kuvaus: "Tavallinen ja luotettava auto.",
        nopeus: 4
    },
    {
        nimi: "MAASTOAUTO",
        kuva: "images/auto2.png",
        kuvaus: "Maastoon sopiva auto.",
        nopeus: 7
    }
];

// Autotallin elementit
const garageCarImage = document.getElementById("garageCarImage");
const carName = document.getElementById("carName");
const carDescription = document.getElementById("carDescription");

// Valittu auto
let valittuAuto = 0;

// Auton kuva pelissä
const autonKuva = new Image();

// Taustakuva
const tausta = new Image();
tausta.src = "images/tausta.png";

// Auton tiedot
let auto = {
    x: 17,
    y: 200,
    leveys: 110,
    korkeus: 90,
    nopeus: 8,
    kulma: 0
};

let peliKaynnissa = false;
let maastonPikselit = null;

// Piilotettu canvas maaston tunnistamiseen
const maastoCanvas = document.createElement("canvas");
const maastoCtx = maastoCanvas.getContext("2d");

// Näytetään valittu auto autotallissa
function naytaAuto() {
    const autoTiedot = autot[valittuAuto];

    garageCarImage.src = autoTiedot.kuva;
    carName.textContent = autoTiedot.nimi;
    carDescription.textContent = autoTiedot.kuvaus;
}

// Valitaan edellinen auto
function edellinenAuto() {
    valittuAuto--;

    if (valittuAuto < 0) {
        valittuAuto = autot.length - 1;
    }

    naytaAuto();
}

// Valitaan seuraava auto
function seuraavaAuto() {
    valittuAuto++;

    if (valittuAuto >= autot.length) {
        valittuAuto = 0;
    }

    naytaAuto();
}

// Nuolipainikkeet autotallissa
previousCar.addEventListener("click", edellinenAuto);
nextCar.addEventListener("click", seuraavaAuto);

// Pelin koon muuttaminen
function muutaPelinKoko() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    paivitaMaasto();

    if (peliKaynnissa) {
        piirraPeli();
    }
}

window.addEventListener("resize", muutaPelinKoko);

// Päivitetään maaston pikselit
function paivitaMaasto() {
    if (!tausta.complete || tausta.naturalWidth === 0) {
        return;
    }

    maastoCanvas.width = canvas.width;
    maastoCanvas.height = canvas.height;

    maastoCtx.drawImage(
        tausta,
        0,
        0,
        canvas.width,
        canvas.height
    );

    maastonPikselit = maastoCtx.getImageData(
        0,
        0,
        canvas.width,
        canvas.height
    );
}

// Tarkistetaan, onko pikseli ruohoa
function onkoVaaleanVihrea(x, y) {
    if (!maastonPikselit) return false;

    if (
        x < 0 ||
        x >= canvas.width ||
        y < 0 ||
        y >= canvas.height
    ) {
        return false;
    }

    const indeksi =
        (Math.floor(y) * canvas.width + Math.floor(x)) * 4;

    const r = maastonPikselit.data[indeksi];
    const g = maastonPikselit.data[indeksi + 1];
    const b = maastonPikselit.data[indeksi + 2];

    return (
        r > 120 &&
        g > 170 &&
        b < 140 &&
        g > r * 1.08 &&
        g > b * 1.15
    );
}

// Etsitään maaston korkeus
function maastonKorkeus(x) {
    x = Math.floor(x);

    for (
        let y = Math.floor(canvas.height * 0.40);
        y < canvas.height - 8;
        y++
    ) {
        let osumia = 0;

        for (let i = 0; i < 8; i++) {
            if (onkoVaaleanVihrea(x, y + i)) {
                osumia++;
            }
        }

        if (osumia >= 6) {
            return y - 6;
        }
    }

    return null;
}

// Auton asettaminen maaston päälle
function tarkistaMaasto() {
    const takaPyora = Math.floor(auto.x + 25);
    const etuPyora = Math.floor(auto.x + 85);

    const takaKorkeus = maastonKorkeus(takaPyora);
    const etuKorkeus = maastonKorkeus(etuPyora);

    if (takaKorkeus === null || etuKorkeus === null) {
        return;
    }

    auto.kulma = Math.atan2(
        etuKorkeus - takaKorkeus,
        etuPyora - takaPyora
    );

    const maanPinta = (takaKorkeus + etuKorkeus) / 2;

    auto.y = maanPinta - 34 * Math.cos(auto.kulma);
}

// Auton piirtäminen
function piirraAuto() {
    const keskiX = auto.x + auto.leveys / 2;
    const keskiY = auto.y;

    ctx.save();

    ctx.translate(keskiX, keskiY);
    ctx.rotate(auto.kulma);

    if (autonKuva.complete && autonKuva.naturalWidth > 0) {
        ctx.drawImage(
            autonKuva,
            -auto.leveys / 2,
            -auto.korkeus / 2,
            auto.leveys,
            auto.korkeus
        );
    }

    ctx.restore();
}

// Pelin piirtäminen
function piirraPeli() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (tausta.complete && tausta.naturalWidth > 0) {
        ctx.drawImage(
            tausta,
            0,
            0,
            canvas.width,
            canvas.height
        );
    }

    tarkistaMaasto();
    piirraAuto();
}

// Aloitusvalikosta autotalliin
startButton.addEventListener("click", function() {
    menu.style.display = "none";
    garage.style.display = "block";

    naytaAuto();
});

// Autotallista ajamaan
driveButton.addEventListener("click", function() {
    if (!tausta.complete || tausta.naturalWidth === 0) {
        alert("Odota hetki, taustakuva latautuu.");
        return;
    }

    // Otetaan autotallissa valittu auto käyttöön
    const valittu = autot[valittuAuto];

    autonKuva.src = valittu.kuva;
    auto.nopeus = valittu.nopeus;

    auto.x = 17;
    auto.kulma = 0;

    garage.style.display = "none";
    garageInfo.style.display = "none";
    gameArea.style.display = "block";

    peliKaynnissa = true;

    muutaPelinKoko();
    piirraPeli();
});

// Tallin tietojen näyttäminen
garageButton.addEventListener("click", function() {
    garage.style.display = "none";
    garageInfo.style.display = "block";
});

// Tallista takaisin autotalliin
garageBackButton.addEventListener("click", function() {
    garageInfo.style.display = "none";
    garage.style.display = "block";
});

// Autotallista takaisin aloitusvalikkoon
backButton.addEventListener("click", function() {
    garage.style.display = "none";
    menu.style.display = "block";
});

// Pelistä takaisin autotalliin
menuButton.addEventListener("click", function() {
    peliKaynnissa = false;

    gameArea.style.display = "none";
    garage.style.display = "block";

    naytaAuto();
});

// Näppäimistön nuolinäppäimet
document.addEventListener("keydown", function(event) {

    // Autotallissa vaihdetaan autoa
    if (garage.style.display === "block") {

        if (event.key === "ArrowRight") {
            event.preventDefault();
            seuraavaAuto();
        }

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            edellinenAuto();
        }

        return;
    }

    // Pelissä liikutetaan autoa
    if (!peliKaynnissa) return;

    if (
        event.key === "ArrowRight" ||
        event.key === "ArrowLeft"
    ) {
        event.preventDefault();
    }

    if (event.key === "ArrowRight") {
        auto.x += auto.nopeus;
    }

    if (event.key === "ArrowLeft") {
        auto.x -= auto.nopeus;
    }

    auto.x = Math.max(
        0,
        Math.min(auto.x, canvas.width - auto.leveys)
    );

    piirraPeli();
});

// Taustakuvan lataaminen
tausta.onload = function() {
    muutaPelinKoko();
};

// Jos taustakuva ei lataudu
tausta.onerror = function() {
    console.error("Taustakuvaa images/tausta.png ei löytynyt.");
};

// Auton kuvan lataaminen
autonKuva.onload = function() {
    if (peliKaynnissa) {
        piirraPeli();
    }
};

autonKuva.onerror = function() {
    console.error("Auton kuvaa ei löytynyt.");
};

// Näytetään ensimmäinen auto
naytaAuto();

// Asetetaan pelin koko
muutaPelinKoko();
