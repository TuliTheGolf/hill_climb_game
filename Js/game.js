
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// VALIKOT
const menu = document.getElementById("menu");
const mainChoice = document.getElementById("mainChoice");
const garage = document.getElementById("garage");
const gameArea = document.getElementById("gameArea");

// NAPIT
const startButton = document.getElementById("startButton");
const quickDriveButton = document.getElementById("quickDriveButton");
const garageOpenButton = document.getElementById("garageOpenButton");
const previousCar = document.getElementById("previousCar");
const nextCar = document.getElementById("nextCar");
const driveButton = document.getElementById("driveButton");
const buyCarButton = document.getElementById("buyCarButton");
const backButton = document.getElementById("backButton");
const menuButton = document.getElementById("menuButton");

// AUTOTALLIN TIEDOT
const garageCarImage = document.getElementById("garageCarImage");
const carName = document.getElementById("carName");
const carDescription = document.getElementById("carDescription");
const carPrice = document.getElementById("carPrice");

// KOLIKOT JA NOPEUSMITTARI
const coinCount = document.getElementById("coinCount");
const garageCoinCount = document.getElementById("garageCoinCount");
const gameCoinCount = document.getElementById("gameCoinCount");
const nopeusMittari = document.getElementById("nopeus");

// PÄIVITYKSET
const engineLevel = document.getElementById("engineLevel");
const tireLevel = document.getElementById("tireLevel");
const suspensionLevel = document.getElementById("suspensionLevel");

const upgradeEngineButton = document.getElementById("upgradeEngineButton");
const upgradeTiresButton = document.getElementById("upgradeTiresButton");
const upgradeSuspensionButton = document.getElementById("upgradeSuspensionButton");

// AUTOT
const autot = [
    {
        nimi: "PERUSAUTO",
        kuva: "images/auto1.webp",
        kuvaus: "Tavallinen ja luotettava auto.",
        nopeus: 4,
        hinta: 0,
        ostettu: true,
        moottori: 0,
        renkaat: 0,
        jousitus: 0
    },
    {
        nimi: "MAASTOAUTO",
        kuva: "images/auto2.png",
        kuvaus: "Maastoon sopiva ja nopeampi auto.",
        nopeus: 7,
        hinta: 300,
        ostettu: false,
        moottori: 0,
        renkaat: 0,
        jousitus: 0
    },
    {
        nimi: "RALLIAUTO",
        kuva: "images/auto4.webp",
        kuvaus: "Nopea ralliauto vaikeisiin maastoihin.",
        nopeus: 12,
        hinta: 1500,
        ostettu: false,
        moottori: 0,
        renkaat: 0,
        jousitus: 0
    },
    {
        nimi: "MONSTERIAUTO",
        kuva: "images/auto5.webp",
        kuvaus: "Suuret renkaat ja tehokas moottori.",
        nopeus: 14,
        hinta: 2500,
        ostettu: false,
        moottori: 0,
        renkaat: 0,
        jousitus: 0
    }
];

// TALLENNETUT TIEDOT
const tallennetutKolikot = localStorage.getItem("kolikot");

let kolikot = tallennetutKolikot === null
    ? 500
    : Number(tallennetutKolikot);

if (!Number.isFinite(kolikot) || kolikot < 0) {
    kolikot = 500;
}

try {
    const tallennetutAutot = JSON.parse(
        localStorage.getItem("autotiedot") || "null"
    );

    if (Array.isArray(tallennetutAutot)) {
        autot.forEach(function(auto, indeksi) {
            if (tallennetutAutot[indeksi]) {
                Object.assign(auto, tallennetutAutot[indeksi]);

                // Varmistetaan, että päivitystasot ovat olemassa
                auto.moottori ??= 0;
                auto.renkaat ??= 0;
                auto.jousitus ??= 0;
            }
        });
    }
} catch (virhe) {
    console.log("Tallennettujen autojen lataaminen epäonnistui.");
}

let valittuAuto = 0;

const paivitystenHinnat = {
    moottori: 200,
    renkaat: 150,
    jousitus: 250
};

// AUTON KUVAT
const autoKuvat = autot.map(function(tiedot) {
    const kuva = new Image();
    kuva.src = tiedot.kuva;
    return kuva;
});

// PELIN TILA
let pelissa = false;
let pelinLoppu = false;
let kameraX = 0;
let matka = 0;
let wheelSpin = 0;

const painetutNappaimet = {};

// FYSIIKAN ASETUKSET
const painovoima = 0.40;
const pyoranSade = 17;

// AUTON PAINOPISTE
const painopisteX = 0;
const painopisteY = 12;

// AUTON FYSIIKKA
let auto = {};

function alustaAuto() {
    const alkuX = 180;

    auto = {
        x: alkuX,
        y: maastonKorkeus(alkuX) - 48,
        vx: 0,
        vy: 0,
        kulma: 0,
        kulmanopeus: 0,
        maassa: false
    };

    wheelSpin = 0;
}

// TALLENNUS
function tallennaTiedot() {
    localStorage.setItem("kolikot", kolikot);
    localStorage.setItem("autotiedot", JSON.stringify(autot));
}

// KOLIKOIDEN NÄYTTÄMINEN
function paivitaKolikot() {
    coinCount.textContent = kolikot;
    garageCoinCount.textContent = kolikot;
    gameCoinCount.textContent = kolikot;
}

// VALIKOT
function naytaValikko(valikko) {
    menu.classList.add("piilossa");
    mainChoice.classList.add("piilossa");
    garage.classList.add("piilossa");
    gameArea.classList.add("piilossa");

    valikko.classList.remove("piilossa");
}

// AUTON NÄYTTÄMINEN
function naytaAuto() {
    const tiedot = autot[valittuAuto];

    garageCarImage.src = tiedot.kuva;
    carName.textContent = tiedot.nimi;
    carDescription.textContent = tiedot.kuvaus;

    if (tiedot.ostettu) {
        carPrice.textContent = "OSTETTU";
        driveButton.style.display = "block";
        buyCarButton.style.display = "none";
    } else {
        carPrice.textContent = "HINTA: " + tiedot.hinta + " KOLIKKOA";
        driveButton.style.display = "none";
        buyCarButton.style.display = "block";
    }

    paivitaKolikot();
    paivitaPaivitykset();
}

// AUTON VAIHTAMINEN
function vaihdaAuto(suunta) {
    valittuAuto += suunta;

    if (valittuAuto < 0) {
        valittuAuto = autot.length - 1;
    }

    if (valittuAuto >= autot.length) {
        valittuAuto = 0;
    }

    naytaAuto();
}

// AUTON OSTAMINEN
function ostaAuto() {
    const tiedot = autot[valittuAuto];

    if (tiedot.ostettu) return;

    if (kolikot < tiedot.hinta) {
        alert("Sinulla ei ole tarpeeksi kolikoita!");
        return;
    }

    kolikot -= tiedot.hinta;
    tiedot.ostettu = true;

    tallennaTiedot();
    naytaAuto();
}

// PÄIVITYKSET
function paivitaPaivitykset() {
    const tiedot = autot[valittuAuto];

    engineLevel.textContent = "Taso " + tiedot.moottori;
    tireLevel.textContent = "Taso " + tiedot.renkaat;
    suspensionLevel.textContent = "Taso " + tiedot.jousitus;

    upgradeEngineButton.textContent =
        tiedot.moottori >= 20
            ? "MAX TASO"
            : "PÄIVITÄ (" +
              paivitystenHinnat.moottori * (tiedot.moottori + 1) +
              ")";

    upgradeTiresButton.textContent =
        tiedot.renkaat >= 20
            ? "MAX TASO"
            : "PÄIVITÄ (" +
              paivitystenHinnat.renkaat * (tiedot.renkaat + 1) +
              ")";

    upgradeSuspensionButton.textContent =
        tiedot.jousitus >= 20
            ? "MAX TASO"
            : "PÄIVITÄ (" +
              paivitystenHinnat.jousitus * (tiedot.jousitus + 1) +
              ")";

    upgradeEngineButton.disabled =
        !tiedot.ostettu || tiedot.moottori >= 20;

    upgradeTiresButton.disabled =
        !tiedot.ostettu || tiedot.renkaat >= 20;

    upgradeSuspensionButton.disabled =
        !tiedot.ostettu || tiedot.jousitus >= 20;
}

// PÄIVITYKSEN OSTAMINEN
function ostaPaivitys(tyyppi) {
    const tiedot = autot[valittuAuto];

    if (!tiedot.ostettu) {
        alert("Osta auto ensin!");
        return;
    }

    if (tiedot[tyyppi] >= 20) {
        alert("Päivitys on jo maksimitasolla!");
        return;
    }

    const hinta =
        paivitystenHinnat[tyyppi] * (tiedot[tyyppi] + 1);

    if (kolikot < hinta) {
        alert("Sinulla ei ole tarpeeksi kolikoita!");
        return;
    }

    kolikot -= hinta;
    tiedot[tyyppi]++;

    tallennaTiedot();
    paivitaKolikot();
    paivitaPaivitykset();
}

// ---------------------------------
// SATUNNAINEN MAASTO
// ---------------------------------

const maastoPisteet = [];

function luoMaasto() {
    maastoPisteet.length = 0;

    let x = 0;

    maastoPisteet.push({
        x: 0,
        y: 430
    });

    while (x < 100000) {
        const valinta = Math.random();

        const maanKorkeus = 400 + Math.random() * 35;

        // TASAISET OSUUDET
        if (valinta < 0.12) {
            x += 300 + Math.random() * 600;

            maastoPisteet.push({
                x: x,
                y: maanKorkeus
            });

        } else {
            let vuorenKorkeus;

            // MATALA VUORI
            if (valinta < 0.42) {
                vuorenKorkeus = 300 + Math.random() * 75;

            // KESKIKORKEA VUORI
            } else if (valinta < 0.75) {
                vuorenKorkeus = 220 + Math.random() * 90;

            // KORKEA VUORI
            } else {
                vuorenKorkeus = 110 + Math.random() * 110;
            }

            const jyrkka = Math.random() < 0.50;

            let nousu;
            let lasku;

            if (jyrkka) {
                nousu = 180 + Math.random() * 250;
                lasku = 180 + Math.random() * 300;

            } else {
                nousu = 400 + Math.random() * 450;
                lasku = 400 + Math.random() * 500;
            }

            // NOUSU VUORELLE
            x += nousu;

            maastoPisteet.push({
                x: x,
                y: vuorenKorkeus
            });

            // LASKU VUORELTA
            x += lasku;

            maastoPisteet.push({
                x: x,
                y: maanKorkeus
            });
        }
    }

    // MAASTON LOPPUPISTE
    // Piste lisätään aina edellisen pisteen jälkeen.
    maastoPisteet.push({
        x: x + 1000,
        y: 430
    });
}

// LUODAAN ENSIMMÄINEN MAASTO
luoMaasto();

// MAASTON KORKEUS
function maastonKorkeus(x) {
    for (let i = 0; i < maastoPisteet.length - 1; i++) {
        const a = maastoPisteet[i];
        const b = maastoPisteet[i + 1];

        if (x >= a.x && x <= b.x) {
            let t = (x - a.x) / (b.x - a.x);

            // PEHMEÄ SIIRTYMÄ
            t = t * t * (3 - 2 * t);

            return a.y + (b.y - a.y) * t;
        }
    }

    return 430;
}

// MAASTON KULMA
function maastonKulma(x) {
    const vasen = maastonKorkeus(x - 2);
    const oikea = maastonKorkeus(x + 2);

    return Math.atan2(oikea - vasen, 4);
}

// TAIVAS
function piirraTaivas() {
    const taivas = ctx.createLinearGradient(
        0,
        0,
        0,
        canvas.height
    );

    taivas.addColorStop(0, "#35aaff");
    taivas.addColorStop(1, "#b8eaff");

    ctx.fillStyle = taivas;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.arc(850, 90, 45, 0, Math.PI * 2);
    ctx.fillStyle = "#ffdf36";
    ctx.fill();

    piirraPilvi(150, 100);
    piirraPilvi(480, 150);
    piirraPilvi(700, 70);
}

// PILVIEN PIIRTÄMINEN
function piirraPilvi(x, y) {
    ctx.fillStyle = "white";

    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.arc(x + 25, y - 10, 28, 0, Math.PI * 2);
    ctx.arc(x + 52, y, 22, 0, Math.PI * 2);
    ctx.fill();
}

// MAASTON PIIRTÄMINEN
function piirraMaasto() {
    ctx.beginPath();

    for (let x = 0; x <= canvas.width + 5; x += 5) {
        const korkeus = maastonKorkeus(kameraX + x);

        if (x === 0) {
            ctx.moveTo(x, korkeus);
        } else {
            ctx.lineTo(x, korkeus);
        }
    }

    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();

    const maa = ctx.createLinearGradient(
        0,
        380,
        0,
        canvas.height
    );

    maa.addColorStop(0, "#9a642e");
    maa.addColorStop(1, "#54351e");

    ctx.fillStyle = maa;
    ctx.fill();

    // VIHREÄ MAASTON REUNA
    ctx.beginPath();

    for (let x = 0; x <= canvas.width + 5; x += 5) {
        const korkeus = maastonKorkeus(kameraX + x);

        if (x === 0) {
            ctx.moveTo(x, korkeus);
        } else {
            ctx.lineTo(x, korkeus);
        }
    }

    ctx.strokeStyle = "#39a832";
    ctx.lineWidth = 9;
    ctx.stroke();
}

// PYÖRIEN SIJAINNIT
function haePyoraSijainti(paikallinenX, paikallinenY) {
    const cos = Math.cos(auto.kulma);
    const sin = Math.sin(auto.kulma);

    return {
        x: auto.x + paikallinenX * cos - paikallinenY * sin,
        y: auto.y + paikallinenX * sin + paikallinenY * cos
    };
}

// ---------------------------------
// FYSIIKAN LASKENTA
// ---------------------------------

function paivitaFysiikka() {
    const tiedot = autot[valittuAuto];

    const moottoriBonus = tiedot.moottori * 0.12;
    const rengasBonus = tiedot.renkaat * 0.035;
    const jousitusBonus = tiedot.jousitus * 0.08;

    const pyorimisMassa = 10000;

    // PAINOVOIMA
    auto.vy += painovoima;

    // KIIHDYTYS
    if (
        painetutNappaimet["ArrowRight"] ||
        painetutNappaimet["d"] ||
        painetutNappaimet["D"]
    ) {
        auto.vx += 0.16 + moottoriBonus;
    }

    // ALAMÄEN HIDASTUS
    const maastonSuunta = maastonKulma(auto.x);

    if (maastonSuunta > 0.15) {
        auto.vx *= 0.97;
    }

    // JARRUTUS
    if (
        painetutNappaimet["ArrowLeft"] ||
        painetutNappaimet["a"] ||
        painetutNappaimet["A"]
    ) {
        auto.vx -= 0.60 + rengasBonus;
    }

    // ILMASSA PYÖRIMINEN
    if (!auto.maassa) {
        if (
            painetutNappaimet["ArrowRight"] ||
            painetutNappaimet["d"] ||
            painetutNappaimet["D"]
        ) {
            auto.kulmanopeus += 0.0015;
        }

        if (
            painetutNappaimet["ArrowLeft"] ||
            painetutNappaimet["a"] ||
            painetutNappaimet["A"]
        ) {
            auto.kulmanopeus -= 0.0030;
        }
    }

    // MAKSIMINOPEUS
    const maksimiNopeus =
        tiedot.nopeus + tiedot.moottori * 1.2;

    auto.vx = Math.max(
        -3,
        Math.min(auto.vx, maksimiNopeus)
    );

    auto.vx *= 0.997;

    // PYÖRIEN SIJAINNIT
    const etu = haePyoraSijainti(42, 18);
    const taka = haePyoraSijainti(-42, 18);

    const pyorat = [etu, taka];

    auto.maassa = false;

    // PYÖRIEN JA MAASTON TÖRMÄYKSET
    pyorat.forEach(function(pyora) {
        const maaY = maastonKorkeus(pyora.x);
        const kulma = maastonKulma(pyora.x);

        const normalX = Math.sin(kulma);
        const normalY = -Math.cos(kulma);

        const erotus = maaY - pyora.y;
        const etaisyys = erotus * Math.cos(kulma);

        const tunkeutuminen = pyoranSade - etaisyys;

        if (tunkeutuminen > 0) {
            auto.maassa = true;

            // PAINOPISTEEN SIJAINTI
            const painopiste = haePyoraSijainti(
                painopisteX,
                painopisteY
            );

            const rX = pyora.x - painopiste.x;
            const rY = pyora.y - painopiste.y;

            // PYÖRÄN NOPEUS
            const pyoranNopeusX =
                auto.vx - auto.kulmanopeus * rY;

            const pyoranNopeusY =
                auto.vy + auto.kulmanopeus * rX;

            // NORMAALINOPEUS
            const normaaliNopeus =
                pyoranNopeusX * normalX +
                pyoranNopeusY * normalY;

            // JOUSITUS JA VAIMENNUS
            const jousenVoima =
                0.07 + jousitusBonus * 0.03;

            const vaimennus =
                0.45 + jousitusBonus * 0.05;

            let voima =
                tunkeutuminen * jousenVoima -
                normaaliNopeus * vaimennus;

            voima = Math.max(0, Math.min(voima, 6));

            const voimaX = normalX * voima;
            const voimaY = normalY * voima;

            // VOIMAN VAIKUTUS AUTON LIIKKEESEEN
            auto.vx += voimaX;
            auto.vy += voimaY;

            // PYÖRITYSMOMENTTI
            const momentti =
                rX * voimaY - rY * voimaX;

            auto.kulmanopeus +=
                momentti / pyorimisMassa * 0.20;

            // KITKA
            const tangenttiX = Math.cos(kulma);
            const tangenttiY = Math.sin(kulma);

            const tangenttiNopeus =
                pyoranNopeusX * tangenttiX +
                pyoranNopeusY * tangenttiY;

            const kitkavoima =
                tangenttiNopeus *
                (0.015 + rengasBonus * 0.01);

            auto.vx -= tangenttiX * kitkavoima;
            auto.vy -= tangenttiY * kitkavoima;
        }
    });

    // AUTON VAKAUS MAASSA
    if (auto.maassa) {
        auto.vy *= 0.65;
        auto.kulmanopeus *= 0.55;
    }

    // AUTON LIIKE
    auto.x += auto.vx;
    auto.y += auto.vy;

    auto.kulma += auto.kulmanopeus;
    auto.kulmanopeus *= 0.999;

    // PYÖRIEN PYÖRIMINEN
    wheelSpin += auto.vx / pyoranSade;

    // KAMERA JA MATKA
    kameraX = Math.max(0, auto.x - 180);

    matka = Math.max(matka, kameraX / 10);

    // GAME OVER
    const kulmaNormalisoitu = Math.atan2(
        Math.sin(auto.kulma),
        Math.cos(auto.kulma)
    );

    if (
        Math.abs(kulmaNormalisoitu) > Math.PI / 2 &&
        auto.maassa
    ) {
        pelissa = false;
        pelinLoppu = true;

        for (const nappain in painetutNappaimet) {
            painetutNappaimet[nappain] = false;
        }
    }
}

// ---------------------------------
// PYÖRÄN PIIRTÄMINEN
// ---------------------------------

function piirraPyora(x, y) {
    ctx.save();

    ctx.translate(x, y);
    ctx.rotate(wheelSpin);

    ctx.beginPath();
    ctx.arc(0, 0, pyoranSade, 0, Math.PI * 2);

    ctx.fillStyle = "#202020";
    ctx.fill();

    ctx.strokeStyle = "#aaa";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.strokeStyle = "#ddd";
    ctx.lineWidth = 2;

    for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 12);
        ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);

    ctx.fillStyle = "#ddd";
    ctx.fill();

    ctx.restore();
}

// AUTON PIIRTÄMINEN
function piirraAuto() {
    const ruutuX = auto.x - kameraX;
    const ruutuY = auto.y;

    ctx.save();

    ctx.translate(ruutuX, ruutuY);
    ctx.rotate(auto.kulma);

    const kuva = autoKuvat[valittuAuto];

    if (kuva.complete && kuva.naturalWidth > 0) {
        ctx.drawImage(kuva, -58, -32, 116, 65);
    } else {
        ctx.fillStyle = "#e83c24";
        ctx.fillRect(-45, -22, 90, 35);
    }

    ctx.restore();

    const etu = haePyoraSijainti(42, 18);
    const taka = haePyoraSijainti(-42, 18);

    piirraPyora(etu.x - kameraX, etu.y);
    piirraPyora(taka.x - kameraX, taka.y);
}

// ---------------------------------
// PELIN PIIRTÄMINEN
// ---------------------------------

function piirraPeli() {
    piirraTaivas();
    piirraMaasto();
    piirraAuto();

    if (nopeusMittari) {
        nopeusMittari.textContent =
            Math.floor(Math.abs(auto.vx * 10));
    }

    ctx.fillStyle = "white";
    ctx.font = "24px Arial";
    ctx.textAlign = "left";

    ctx.fillText(
        "Matka: " + Math.floor(matka) + " m",
        20,
        40
    );
}

// GAME OVER -RUUTU
function piirraGameOver() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.textAlign = "center";

    ctx.fillStyle = "red";
    ctx.font = "bold 65px Arial";

    ctx.fillText(
        "GAME OVER",
        canvas.width / 2,
        250
    );

    ctx.fillStyle = "white";
    ctx.font = "32px Arial";

    ctx.fillText(
        "Pääsit " + Math.floor(matka) + " metriä!",
        canvas.width / 2,
        330
    );

    ctx.fillStyle = "#39a832";

    ctx.fillRect(
        canvas.width / 2 - 130,
        390,
        260,
        65
    );

    ctx.fillStyle = "white";
    ctx.font = "25px Arial";

    ctx.fillText(
        "YRITÄ UUDELLEEN",
        canvas.width / 2,
        432
    );

    ctx.font = "18px Arial";

    ctx.fillText(
        "Tai paina ENTER",
        canvas.width / 2,
        490
    );

    ctx.textAlign = "left";
}

// ---------------------------------
// PELIN ALOITUS
// ---------------------------------

function kaynnistaPeli() {
    if (!autot[valittuAuto].ostettu) {
        alert("Osta auto ensin!");
        return;
    }

    // LUODAAN UUSI SATUNNAINEN MAASTO
    luoMaasto();

    naytaValikko(gameArea);

    kameraX = 0;
    matka = 0;
    pelinLoppu = false;

    alustaAuto();

    pelissa = true;

    for (const nappain in painetutNappaimet) {
        painetutNappaimet[nappain] = false;
    }

    paivitaKolikot();
    piirraPeli();
}

// AUTON PALAUTTAMINEN
function palautaAuto() {
    auto.x = kameraX + 180;
    auto.y = maastonKorkeus(auto.x) - 48;

    auto.vx = 0;
    auto.vy = 0;

    auto.kulma = 0;
    auto.kulmanopeus = 0;
    auto.maassa = false;

    piirraPeli();
}

// PELIN PYSÄYTTÄMINEN
function pysaytaPeli() {
    pelissa = false;
    pelinLoppu = false;

    for (const nappain in painetutNappaimet) {
        painetutNappaimet[nappain] = false;
    }
}

// ---------------------------------
// NÄPPÄIMET
// ---------------------------------

document.addEventListener("keydown", function(event) {
    if (
        event.key === "ArrowRight" ||
        event.key === "ArrowLeft" ||
        event.key === "a" ||
        event.key === "A" ||
        event.key === "d" ||
        event.key === "D"
    ) {
        event.preventDefault();
        painetutNappaimet[event.key] = true;
    }

    if (event.key.toLowerCase() === "r" && pelissa) {
        palautaAuto();
    }

    if (event.key === "Enter" && pelinLoppu) {
        kaynnistaPeli();
    }
});

document.addEventListener("keyup", function(event) {
    painetutNappaimet[event.key] = false;
});

// ---------------------------------
// GAME OVER -NAPIN HIIRIKÄSITTELY
// ---------------------------------

canvas.addEventListener("click", function(event) {
    if (!pelinLoppu) return;

    const rect = canvas.getBoundingClientRect();

    const hiiriX =
        (event.clientX - rect.left) *
        (canvas.width / rect.width);

    const hiiriY =
        (event.clientY - rect.top) *
        (canvas.height / rect.height);

    if (
        hiiriX >= canvas.width / 2 - 130 &&
        hiiriX <= canvas.width / 2 + 130 &&
        hiiriY >= 390 &&
        hiiriY <= 455
    ) {
        kaynnistaPeli();
    }
});

// ---------------------------------
// VALIKKONAPIT
// ---------------------------------

startButton.addEventListener("click", function() {
    naytaValikko(mainChoice);
    paivitaKolikot();
});

garageOpenButton.addEventListener("click", function() {
    naytaValikko(garage);
    naytaAuto();
});

quickDriveButton.addEventListener("click", function() {
    const indeksi = autot.findIndex(function(tiedot) {
        return tiedot.ostettu;
    });

    if (indeksi !== -1) {
        valittuAuto = indeksi;
    }

    kaynnistaPeli();
});

previousCar.addEventListener("click", function() {
    vaihdaAuto(-1);
});

nextCar.addEventListener("click", function() {
    vaihdaAuto(1);
});

buyCarButton.addEventListener("click", ostaAuto);
driveButton.addEventListener("click", kaynnistaPeli);

backButton.addEventListener("click", function() {
    naytaValikko(mainChoice);
});

menuButton.addEventListener("click", function() {
    pysaytaPeli();
    naytaValikko(garage);
    naytaAuto();
});

// ---------------------------------
// PÄIVITYSNAPIT
// ---------------------------------

upgradeEngineButton.addEventListener("click", function() {
    ostaPaivitys("moottori");
});

upgradeTiresButton.addEventListener("click", function() {
    ostaPaivitys("renkaat");
});

upgradeSuspensionButton.addEventListener("click", function() {
    ostaPaivitys("jousitus");
});

// ---------------------------------
// PELISILMUKKA
// ---------------------------------

function pelisilmukka() {
    if (pelissa) {
        paivitaFysiikka();
        piirraPeli();
    }

    if (pelinLoppu) {
        piirraGameOver();
    }

    requestAnimationFrame(pelisilmukka);
}

// ---------------------------------
// KÄYNNISTYS
// ---------------------------------

paivitaKolikot();
naytaAuto();
pelisilmukka();
