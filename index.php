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
    <div id="menu" class="menu">
        <h1>OMA AJOPELI</h1>
        <p>Valmiina ajamaan?</p>
        <button id="startButton">ALOITA PELI</button>
    </div>


    <!-- AUTOTALLI -->
    <div id="garage" class="garage" style="display: none;">

        <h1>AUTOTALLI</h1>

        <div class="coins">
            🪙 Kolikot: <span id="coins">20000</span>
        </div>

        <!-- AUTOJEN SELAAMINEN -->
        <div class="car-selector">

            <button id="previousCar"
                    class="arrow-button"
                    aria-label="Edellinen auto">
                ❮
            </button>

            <div class="car-display">
                <img
                    id="garageCarImage"
                    src="images/auto1.webp"
                    alt="Valittu auto">
            </div>

            <button id="nextCar"
                    class="arrow-button"
                    aria-label="Seuraava auto">
                ❯
            </button>

        </div>

        <h2 id="carName">PERUSAUTO</h2>

        <p id="carDescription">
            Tavallinen ja luotettava auto.
        </p>

        <p class="car-instructions">
            Voit vaihtaa autoa nuolinäppäimillä.
        </p>

        <button id="driveButton">AJA</button>
        <button id="garageButton">TALLI</button>
        <button id="backButton">TAKAISIN</button>

    </div>


    <!-- TALLIN TIEDOT -->
    <div id="garageInfo" class="garage" style="display: none;">

        <h1>TALLI</h1>

        <p>Sinulla on käytössä valitsemasi auto.</p>

        <button id="garageBackButton">TAKAISIN</button>

    </div>


    <!-- PELIALUE -->
    <div id="gameArea" style="display: none;">

        <canvas id="gameCanvas"></canvas>

    </div>


    <!-- TAKAISIN AUTOTALLIIN -PAINIKE -->
    <!-- Tämä on nyt gameArea-elementin ULKOPUOLELLA -->
    <div id="gameControls" style="display: none;">

        <button id="menuButton">
            TAKAISIN AUTOTALLIIN
        </button>

    </div>


    <!-- JAVASCRIPT -->
    <script src="js/game.js"></script>

</body>
</html>
<!-- PELIALUE -->
<div id="gameArea" style="display: none;">

    <canvas id="gameCanvas"></canvas>

</div>

<!-- TAKAISIN AUTOTALLIIN -PAINIKE -->
<div id="gameControls" style="display: none;">

    <button id="menuButton">
        TAKAISIN AUTOTALLIIN
    </button>

</div>