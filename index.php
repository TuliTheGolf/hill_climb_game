
<!DOCTYPE html>
<html lang="fi">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Oma ajopeli</title>
    <link rel="stylesheet" href="css/style.css">
</head>

<body>

    <!-- ALOITUSVALIKKO -->
    <div id="menu" class="valikko">
        <h1>MAASTOAJO</h1>
        <button id="startButton" class="nappi">PELAA</button>
    </div>

    <!-- PÄÄVALIKKO -->
    <div id="mainChoice" class="valikko piilossa">
        <h1>MAASTOAJO</h1>

        <p class="kolikot">
            Kolikot: <span id="coinCount">9000</span>
        </p>

        <button id="quickDriveButton" class="nappi">AJA</button>
        <button id="garageOpenButton" class="nappi">AUTOTALLI</button>
    </div>

    <!-- AUTOTALLI -->
    <div id="garage" class="valikko piilossa">

        <h1>AUTOTALLI</h1>

        <p class="kolikot">
            Kolikot: <span id="garageCoinCount">9000</span>
        </p>

        <div class="auton-valinta">

            <button id="previousCar" class="nuoli">❮</button>

            <div class="auto-tiedot">

                <img id="garageCarImage"
                     src="images/auto1.webp"
                     alt="Valittu auto">

                <h2 id="carName">PERUSAUTO</h2>

                <p id="carDescription">
                    Tavallinen ja luotettava auto.
                </p>

                <p id="carPrice" class="auton-hinta">
                    Hinta: 400
                </p>

                <button id="driveButton" class="nappi">
                    AJA TÄLLÄ AUTOLLA
                </button>

                <button id="buyCarButton" class="nappi">
                    OSTA AUTO
                </button>

            </div>

            <button id="nextCar" class="nuoli">❯</button>

        </div>

        <!-- PÄIVITYKSET -->
        <div class="paivitykset">

            <h2>AUTON PÄIVITYKSET</h2>

            <div class="paivitys">
                <h3>MOOTTORI</h3>
                <p id="engineLevel">Taso 0</p>

                <button id="upgradeEngineButton" class="nappi nappi-sininen">
                    PÄIVITÄ (200)
                </button>
            </div>

            <div class="paivitys">
                <h3>RENKAAT</h3>
                <p id="tireLevel">Taso 0</p>

                <button id="upgradeTiresButton" class="nappi nappi-sininen">
                    PÄIVITÄ (150)
                </button>
            </div>

            <div class="paivitys">
                <h3>JOUSITUS</h3>
                <p id="suspensionLevel">Taso 0</p>

                <button id="upgradeSuspensionButton" class="nappi nappi-sininen">
                    PÄIVITÄ (250)
                </button>
            </div>

        </div>

        <button id="backButton" class="nappi nappi-harmaa">
            TAKAISIN
        </button>

    </div>

    <!-- PELI -->
    <div id="gameArea" class="piilossa">

        <div class="pelin-ylapalkki">
            <p>
                Kolikot: <span id="gameCoinCount">400</span>
            </p>

            <button id="menuButton" class="nappi">
                TAKAISIN AUTOTALLIIN
            </button>
        </div>

        <!-- PELICANVAS -->
        <canvas id="gameCanvas" width="1300" height="900"></canvas>

        <div id="mittaristo">
    <div class="mittari">
        <span>NOPEUS</span>
        <div id="nopeus">0</div>
        <small>KM/H</small>
    </div>
</div>

        <!-- NOPEUSMITTARI -->
        <div id="mittaristo">
            <div class="mittari">

                <span>NOPEUS</span>

                <div id="nopeus">0</div>

                <small>KM/H</small>

            </div>
        </div>

        <!-- OHJEET -->
        <div class="ohjeet">
            <p>Nuoli oikealle = kiihdytä</p>
            <p>Nuoli vasemmalle = hidasta</p>
        </div>

    </div>

    <script src="js/game.js"></script>

</body>
</html>
