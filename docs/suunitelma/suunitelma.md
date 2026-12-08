
# Hill Climb Racing -tyylinen ajopeli

## 1. Hyväksytty aiheen kuvaus

**Aihe:** Verkkoselaimessa toimiva Hill Climb Racing 2 -tyylinen ajopeli.
## 2. Idea

Sovellus on verkkoselaimessa toimiva ajopeli, joka perustuu Hill Climb Racing 2 -pelin ideaan. Pelaaja ajaa autolla erilaisissa maastoissa ja yrittää päästä mahdollisimman pitkälle kaatumatta. Pelissä voi kerätä kolikoita ja käyttää niitä uusien autojen ostamiseen ja autojen parantamiseen. Pelin tarkoituksena on tarjota hauskaa ja haastavaa pelattavaa.

## 3. Tekniikka

Projektissa käytetään seuraavia tekniikoita:

- HTML: Pelin rakenne.
- CSS: Pelin ulkoasu.
- JavaScript: Auton liikkuminen ja pelin toiminta.
- PHP: Tietojen käsittely.
- MySQL: Tietojen tallentaminen tietokantaan.
- XAMPP: Paikallinen palvelin kehitystä varten.

## 4. Tietovarasto

Pelin tiedot tallennetaan paikallisesti XAMPPin MySQL-tietokantaan.

Tietokannan nimi: hill_climb_game

Tietokantaan tallennetaan:
- Pelaajien käyttäjänimet.
- Pelaajien pisteet ja ennätysmatkat.
- Pelaajien keräämät kolikot.
- Pelissä olevat autot.
- Autojen parannukset.

## 5. Toiminnot tärkeysjärjestyksessä

| Toiminto | Tärkeys |
|---|---|
| Autolla ajaminen ja liikkuminen maastossa | Must |
| Kaasun ja jarrun ohjaaminen | Must |
| Kolikoiden kerääminen | Must |
| Pisteiden ja ennätysten tallentaminen | Should |
| Autojen ostaminen ja vaihtaminen | Should |
| Autojen parantaminen | Could |

## 6. Käyttäjätarinat

1. Pelaajana haluan ohjata autoa, jotta voin ajaa maastossa.
2. Pelaajana haluan kerätä kolikoita, jotta voin ostaa uusia autoja.
3. Pelaajana haluan nähdä pisteeni, jotta tiedän kuinka hyvin olen pärjännyt.
4. Pelaajana haluan tallentaa ennätykseni, jotta voin yrittää parantaa tulostani.
5. Pelaajana haluan parantaa autoani, jotta pääsen pidemmälle pelissä.

## 7. Toimintalogiikka

Pelin toiminta etenee seuraavasti:

1. Pelaaja avaa pelin verkkoselaimessa.
2. Näytölle avautuu päävalikko.
3. Pelaaja painaa Aloita-painiketta.
4. Peli käynnistyy ja auto ilmestyy maastoon.
5. Pelaaja ohjaa autoa kaasulla ja jarrulla.
6. Pelaaja kerää matkan varrella kolikoita.
7. Pelissä näytetään kuljettu matka ja kerätyt kolikot.
8. Jos auto kaatuu, peli päättyy.
9. Pelaajalle näytetään tulos ja ennätys.
10. Pelaaja voi aloittaa uuden pelin.

## 8. Tietokannan rakenne

Tietokannan nimi on hill_climb_game.

Tietokannassa on neljä taulua:

### players
Tallentaa pelaajien tiedot.

| Kenttä | Tyyppi |
|---|---|
| id | INT |
| username | VARCHAR(50) |

### scores
Tallentaa pelaajien pelitulokset.

| Kenttä | Tyyppi |
|---|---|
| id | INT |
| player_id | INT |
| distance | INT |
| coins | INT |
| created_at | DATETIME |

### cars
Tallentaa pelin autot.

| Kenttä | Tyyppi |
|---|---|
| id | INT |
| car_name | VARCHAR(50) |
| speed | INT |
| price | INT |
| unlocked | TINYINT |

### upgrades
Tallentaa autojen parannukset.

| Kenttä | Tyyppi |
|---|---|
| id | INT |
| car_id | INT |
| upgrade_name | VARCHAR(50) |
| level | INT |
| price | INT |

## 9. Käyttöliittymän kuvaus

Pelissä on kolme tärkeää näkymää.

### Päävalikko
- Pelin nimi.
- Aloita-painike.
- Autot-painike.
- Ennätyksen näyttäminen.

### Pelinäkymä
- Auto ja maasto.
- Kaasu- ja jarrupainikkeet.
- Kerätyt kolikot.
- Kuljettu matka.

### Pelin päättymisnäkymä
- Saavutettu matka.
- Kerätyt kolikot.
- Uusi peli -painike.
- Takaisin päävalikkoon -painike.

## 10. Backlog ja tuntiarviot

| Tehtävä | Arvio |
|---|---:|
| Projektin kansioiden luominen | 1 h |
| Päävalikon tekeminen | 3 h |
| Pelialueen ja maaston tekeminen | 4 h |
| Auton liikkumisen ohjelmointi | 2 h |
| Kaasun ja jarrun ohjaaminen | 1 h |
| Kolikoiden kerääminen | 5 h |
| Pisteiden ja matkan laskeminen | 6 h |
| Tulosten tallentaminen tietokantaan | 3 h |
| Pelin päättymisen toteuttaminen | 3 h |
| Testaaminen ja virheiden korjaaminen | 10 h |

**Kokonaisarvio: 38 tuntia.**

## 11. Projektin tallennus

Projekti tallennetaan GitHub-repoon.

Suunnitelman sijainti:

docs/suunnitelma/suunnitelma.md

Pelin tiedostot sijaitsevat XAMPPin htdocs-kansiossa.
