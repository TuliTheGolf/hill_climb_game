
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

// NOLLAUSNAPIT
const resetUpgradesButton = document.getElementById("resetUpgradesButton");
const resetCarsButton = document.getElementById("resetCarsButton");

// GAME OVER -ELEMENTIT
const gameOverScreen = document.getElementById("gameOverScreen");
const finalDistance = document.getElementById("finalDistance");
const earnedCoins = document.getElementById("earnedCoins");
const restartButton = document.getElementById("restartButton");
const gameOverMenuButton = document.getElementById("gameOverMenuButton");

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

// HTML-TARKISTUS
const pakollisetElementit = [
    canvas,
    menu,
    mainChoice,
    garage,
    gameArea,
    startButton,
    quickDriveButton,
    garageOpenButton,
    previousCar,
    nextCar,
    driveButton,
    buyCarButton,
    backButton,
    menuButton,
    resetUpgradesButton,
    resetCarsButton,
    gameOverScreen,
    finalDistance,
    earnedCoins,
    restartButton,
    gameOverMenuButton,
    garageCarImage,
    carName,
    carDescription,
    carPrice,
    coinCount,
    garageCoinCount,
    gameCoinCount,
    nopeusMittari,
    engineLevel,
    tireLevel,
    suspensionLevel,
    upgradeEngineButton,
    upgradeTiresButton,
    upgradeSuspensionButton
];

if (pakollisetElementit.some(elementti => !elementti)) {
    throw new Error(
        "Jokin HTML-elementti puuttuu. Tarkista index.html ja painikkeiden ID:t."
    );
}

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

// LADATAAN AUTOT
try {
    const tallennetutAutot = JSON.parse(
        localStorage.getItem("autotiedot") || "null"
    );

    if (Array.isArray(tallennetutAutot)) {
        autot.forEach(function(auto, indeksi) {
            const tallennettu = tallennetutAutot[indeksi];

            if (tallennettu) {
                auto.ostettu = Boolean(tallennettu.ostettu);

                auto.moottori = Math.max(
                    0,
                    Number(tallennettu.moottori) || 0
                );

                auto.renkaat = Math.max(
                    0,
                    Number(tallennettu.renkaat) || 0
                );

                auto.jousitus = Math.max(
                    0,
                    Number(tallennettu.jousitus) || 0
                );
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

const maksimiPaivitysTaso = 25;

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

// MATKAKOLIKOT
let viimeisinKolikkoMatka = 0;
let ajonAnsaitsematKolikot = 0;

const kolikkoVali = 100;
const kolikkoPalkinto = 10;

const painetutNappaimet = {};

// FYSIIKAN ASETUKSET
const painovoima = 0.8;
const pyoranSade = 15;

// AUTON PAINOPISTE
const painopisteX = -6;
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
    localStorage.setItem("kolikot", String(kolikot));
    localStorage.setItem("autotiedot", JSON.stringify(autot));
}

// KOLIKOIDEN NÄYTTÄMINEN
function paivitaKolikot() {
    coinCount.textContent = kolikot;
    garageCoinCount.textContent = kolikot;
    gameCoinCount.textContent = kolikot;
}

// MATKASTA SAATAVAT KOLIKOT
function tarkistaMatkaKolikot() {
    const saavutetutPalkinnot = Math.floor(
        matka / kolikkoVali
    );

    const saadutPalkinnot =
        saavutetutPalkinnot -
        Math.floor(viimeisinKolikkoMatka / kolikkoVali);

    if (saadutPalkinnot > 0) {
        const saadutKolikot =
            saadutPalkinnot * kolikkoPalkinto;

        kolikot += saadutKolikot;
        ajonAnsaitsematKolikot += saadutKolikot;

        viimeisinKolikkoMatka =
            saavutetutPalkinnot * kolikkoVali;

        tallennaTiedot();
        paivitaKolikot();

        console.log(
            "Sait " + saadutKolikot + " kolikkoa ajomatkasta!"
        );
    }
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
        carPrice.textContent =
            "HINTA: " + tiedot.hinta + " KOLIKKOA";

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
        tiedot.moottori >= maksimiPaivitysTaso
            ? "MAX TASO"
            : "PÄIVITÄ (" +
              paivitystenHinnat.moottori * (tiedot.moottori + 1) +
              ")";

    upgradeTiresButton.textContent =
        tiedot.renkaat >= maksimiPaivitysTaso
            ? "MAX TASO"
            : "PÄIVITÄ (" +
              paivitystenHinnat.renkaat * (tiedot.renkaat + 1) +
              ")";

    upgradeSuspensionButton.textContent =
        tiedot.jousitus >= maksimiPaivitysTaso
            ? "MAX TASO"
            : "PÄIVITÄ (" +
              paivitystenHinnat.jousitus * (tiedot.jousitus + 1) +
              ")";

    upgradeEngineButton.disabled =
        !tiedot.ostettu ||
        tiedot.moottori >= maksimiPaivitysTaso;

    upgradeTiresButton.disabled =
        !tiedot.ostettu ||
        tiedot.renkaat >= maksimiPaivitysTaso;

    upgradeSuspensionButton.disabled =
        !tiedot.ostettu ||
        tiedot.jousitus >= maksimiPaivitysTaso;
}

// PÄIVITYKSEN OSTAMINEN
function ostaPaivitys(tyyppi) {
    const tiedot = autot[valittuAuto];

    if (!tiedot.ostettu) {
        alert("Osta auto ensin!");
        return;
    }

    if (tiedot[tyyppi] >= maksimiPaivitysTaso) {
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

// PÄIVITYSTEN NOLLAUS
resetUpgradesButton.addEventListener("click", function() {
    const vahvistus = confirm(
        "Haluatko varmasti nollata kaikkien autojen päivitykset?"
    );

    if (!vahvistus) return;

    autot.forEach(function(auto) {
        auto.moottori = 0;
        auto.renkaat = 0;
        auto.jousitus = 0;
    });

    tallennaTiedot();

    naytaAuto();
    paivitaPaivitykset();
    paivitaKolikot();

    alert("Kaikkien autojen päivitykset on nollattu!");
});

// KAIKKIEN AUTOJEN NOLLAUS
resetCarsButton.addEventListener("click", function() {
    const vahvistus = confirm(
        "Haluatko varmasti nollata kaikki autot, päivitykset ja kolikot?"
    );

    if (!vahvistus) return;

    autot.forEach(function(auto, indeksi) {
        auto.ostettu = indeksi === 0;
        auto.moottori = 0;
        auto.renkaat = 0;
        auto.jousitus = 0;
    });

    kolikot = 500;
    valittuAuto = 0;

    tallennaTiedot();

    naytaAuto();
    paivitaKolikot();
    paivitaPaivitykset();

    alert("Kaikki autot, päivitykset ja kolikot on nollattu!");
});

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

    while (x < 1000000) {
        const valinta = Math.random();
        const maanKorkeus = 400 + Math.random() * 35;

        if (valinta < 0.12) {
            x += 300 + Math.random() * 600;

            maastoPisteet.push({
                x: x,
                y: maanKorkeus
            });

        } else {
            let vuorenKorkeus;

            if (valinta < 0.42) {
                vuorenKorkeus = 300 + Math.random() * 75;
            } else if (valinta < 0.75) {
                vuorenKorkeus = 220 + Math.random() * 90;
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

            x += nousu;

            maastoPisteet.push({
                x: x,
                y: vuorenKorkeus
            });

            x += lasku;

            maastoPisteet.push({
                x: x,
                y: maanKorkeus
            });
        }
    }

    maastoPisteet.push({
        x: x + 1000,
        y: 430
    });
}

luoMaasto();

// MAASTON KORKEUS
function maastonKorkeus(x) {
    let vasen = 0;
    let oikea = maastoPisteet.length - 1;

    while (vasen < oikea - 1) {
        const keski = Math.floor((vasen + oikea) / 2);

        if (maastoPisteet[keski].x <= x) {
            vasen = keski;
        } else {
            oikea = keski;
        }
    }

    const a = maastoPisteet[vasen];
    const b = maastoPisteet[oikea];

    if (!a || !b) {
        return 430;
    }

    let t = (x - a.x) / (b.x - a.x);
    t = Math.max(0, Math.min(1, t));

    t = t * t * (3 - 2 * t);

    return a.y + (b.y - a.y) * t;
}

// MAASTON KULMA
function maastonKulma(x) {
    const vasen = maastonKorkeus(x - 2);
    const oikea = maastonKorkeus(x + 2);

    return Math.atan2(oikea - vasen, 4);
}

// ---------------------------------
// MAASTON KOLIKOT
// ---------------------------------

let maastoKolikot = [];

function luoKolikot() {
    maastoKolikot = [];

    for (
        let x = 500;
        x < 1000000;
        x += 350 + Math.random() * 400
    ) {
        maastoKolikot.push({
            x: x,
            y: maastonKorkeus(x) - 65,
            keratty: false
        });
    }
}

function piirraKolikot() {
    maastoKolikot.forEach(function(kolikko) {
        if (kolikko.keratty) return;

        const ruutuX = kolikko.x - kameraX;

        if (ruutuX < -30 || ruutuX > canvas.width + 30) {
            return;
        }

        ctx.beginPath();
        ctx.arc(ruutuX, kolikko.y, 13, 0, Math.PI * 2);

        ctx.fillStyle = "#FFD700";
        ctx.fill();

        ctx.lineWidth = 3;
        ctx.strokeStyle = "#B8860B";
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(ruutuX, kolikko.y, 6, 0, Math.PI * 2);

        ctx.fillStyle = "#FFF4A3";
        ctx.fill();
    });
}

function kerääKolikot() {
    maastoKolikot.forEach(function(kolikko) {
        if (kolikko.keratty) return;

        const dx = auto.x - kolikko.x;
        const dy = auto.y - kolikko.y;

        const etaisyys = Math.sqrt(dx * dx + dy * dy);

        if (etaisyys < 50) {
            kolikko.keratty = true;

            kolikot += 10;

            tallennaTiedot();
            paivitaKolikot();
        }
    });
}

// ---------------------------------
// TAIVAS
// ---------------------------------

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

function piirraPilvi(x, y) {
    ctx.fillStyle = "white";

    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.arc(x + 25, y - 10, 28, 0, Math.PI * 2);
    ctx.arc(x + 52, y, 22, 0, Math.PI * 2);
    ctx.fill();
}

// ---------------------------------
// MAASTON PIIRTÄMINEN
// ---------------------------------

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

// ---------------------------------
// PYÖRIEN SIJAINNIT
// ---------------------------------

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

            const painopiste = haePyoraSijainti(
                painopisteX,
                painopisteY
            );

            const rX = pyora.x - painopiste.x;
            const rY = pyora.y - painopiste.y;

            const pyoranNopeusX =
                auto.vx - auto.kulmanopeus * rY;

            const pyoranNopeusY =
                auto.vy + auto.kulmanopeus * rX;

            const normaaliNopeus =
                pyoranNopeusX * normalX +
                pyoranNopeusY * normalY;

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

            auto.vx += voimaX;
            auto.vy += voimaY;

            const momentti =
                rX * voimaY - rY * voimaX;

            auto.kulmanopeus +=
                momentti / pyorimisMassa * 0.06;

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

        let tavoiteKulma = maastonKulma(auto.x);

        tavoiteKulma = Math.max(
            -0.25,
            Math.min(0.25, tavoiteKulma)
        );

        const kulmaEro = Math.atan2(
            Math.sin(tavoiteKulma - auto.kulma),
            Math.cos(tavoiteKulma - auto.kulma)
        );

        auto.kulmanopeus += kulmaEro * 0.12;
        auto.kulmanopeus *= 0.45;
    }

    // ILMASSA AUTON KALLISTUMISEN RAJOITTAMINEN
    if (!auto.maassa) {
        auto.kulmanopeus *= 0.80;

        const kulmaEro = Math.atan2(
            Math.sin(-auto.kulma),
            Math.cos(-auto.kulma)
        );

        auto.kulmanopeus += kulmaEro * 0.002;

        auto.kulmanopeus = Math.max(
            -0.012,
            Math.min(0.012, auto.kulmanopeus)
        );
    }

    // AUTON LIIKE
    auto.x += auto.vx;
    auto.y += auto.vy;
    auto.kulma += auto.kulmanopeus;

    // PYÖRIEN PYÖRIMINEN
    wheelSpin += auto.vx / pyoranSade;

    // KAMERA JA MATKA
    kameraX = Math.max(0, auto.x - 180);

    matka = Math.max(matka, kameraX / 10);

    // KOLIKOT
    tarkistaMatkaKolikot();
    kerääKolikot();

    // GAME OVER -TARKISTUS
    const kulmaNormalisoitu = Math.atan2(
        Math.sin(auto.kulma),
        Math.cos(auto.kulma)
    );

    if (
        Math.abs(kulmaNormalisoitu) > Math.PI / 2 &&
        auto.maassa
    ) {
        lopetaPeli();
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

    piirraKolikot();
    piirraAuto();

    nopeusMittari.textContent =
        Math.floor(Math.abs(auto.vx * 10));

    ctx.fillStyle = "white";
    ctx.font = "24px Arial";
    ctx.textAlign = "left";

    ctx.fillText(
        "Matka: " + Math.floor(matka) + " m",
        20,
        40
    );
}

// ---------------------------------
// GAME OVER
// ---------------------------------

function lopetaPeli() {
    if (!pelissa) return;

    pelissa = false;
    pelinLoppu = true;

    // Pysäytetään kaikki näppäimet
    for (const nappain in painetutNappaimet) {
        painetutNappaimet[nappain] = false;
    }

    // Näytetään ajettu matka
    finalDistance.textContent = Math.floor(matka);

    // Näytetään ajomatkasta ansaitut kolikot
    earnedCoins.textContent = ajonAnsaitsematKolikot;

    // Varmistetaan tallennus
    tallennaTiedot();
    paivitaKolikot();

    // Näytetään GAME OVER -ruutu
    gameOverScreen.classList.remove("piilossa");
}

// ---------------------------------
// PELIN ALOITUS
// ---------------------------------

function kaynnistaPeli() {
    if (!autot[valittuAuto].ostettu) {
        alert("Osta auto ensin!");
        return;
    }

    luoMaasto();
    luoKolikot();

    naytaValikko(gameArea);

    // Piilotetaan GAME OVER
    gameOverScreen.classList.add("piilossa");

    kameraX = 0;
    matka = 0;
    viimeisinKolikkoMatka = 0;
    ajonAnsaitsematKolikot = 0;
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
    if (!pelissa) return;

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

    gameOverScreen.classList.add("piilossa");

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

        if (pelissa) {
            painetutNappaimet[event.key] = true;
        }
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
// GAME OVER -NAPIT
// ---------------------------------

restartButton.addEventListener("click", function() {
    kaynnistaPeli();
});

gameOverMenuButton.addEventListener("click", function() {
    pysaytaPeli();
    naytaValikko(mainChoice);
    paivitaKolikot();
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

    requestAnimationFrame(pelisilmukka);
}

// ---------------------------------
// KÄYNNISTYS
// ---------------------------------

paivitaKolikot();
naytaAuto();
gameOverScreen.classList.add("piilossa");
pelisilmukka();
