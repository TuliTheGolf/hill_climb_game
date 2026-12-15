# Käyttöohje

## 1. Käytetyt teknologiat

- HTML – verkkosivun rakenne
- CSS – pelin ulkoasu
- JavaScript – pelin toiminta ja auton ohjaaminen
- PHP – tietojen käsittely
- MySQL – tietokanta
- XAMPP – paikallinen palvelin

## 2. Asennusohje

1. Asenna XAMPP tietokoneelle.
2. Käynnistä Apache ja MySQL.
3. Kopioi projektin kansio XAMPPin htdocs-kansioon.
4. Avaa phpMyAdmin osoitteessa http://localhost/phpmyadmin.
5. Luo tietokanta nimeltä hill_climb_game.
6. Luo projektin tietokantataulut.
7. Tarkista php/database.php-tiedoston tietokantayhteyden asetukset.
8. Avaa selain ja mene osoitteeseen:

http://localhost/hill_climb_game/

## 3. Käyttöohje

1. Avaa peli selaimessa.
2. Paina Aloita.
3. Ohjaa autoa kaasulla ja jarrulla.
4. Kerää kolikoita ajon aikana.
5. Yritä päästä mahdollisimman pitkälle.
6. Pelin päätyttyä tarkista tuloksesi.

## 4. Tietoturva-arvio

- Tietokantayhteyden asetukset pidetään erillisessä PHP-tiedostossa.
- Käyttäjän syötteet tarkistetaan ennen tietokantaan tallentamista.
- Tietokantakyselyissä käytetään valmisteltuja lauseita (prepared statements).
- Käyttäjän syötteitä ei tulosteta sivulle ilman asianmukaista suojausta.
- Tietokantaa käytetään paikallisesti XAMPPin kautta.

## 5. Tekoälyn käyttö

Tekoälyä käytetään apuna projektin ohjelmoinnin ja virheiden selvittämisen.

Tekoälyn antamat koodit ja ehdotukset tarkistetaan ja testataan itse.


# Hill Climb Racing -tyylinen ajopeli

## 1. Aihe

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
| Kolikoiden kerääminen | should |
| Pisteiden ja ennätysten tallentaminen | must |
| Autojen ostaminen ja vaihtaminen | must |
| Autojen parantaminen | must |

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


## 12. Testaus
Kyllä = toimii
ei= ei toimi
| Testaus | Toimiiko |
|---|---:|
| ajaa suoralla | Kyllä |
| ajaa vuoret ylös ja alas | heikosti |
| liikkuu ilmassa nuolilla | kyllä |
| jaruttaa alamaessä | Kyllä |
| game over ruutu | ei |
| autojen vaihtaminen | Kyllä |
| autojen hinnat | Kyllä |
| autojen päivitykset | KYLLÄ |
| voi ostaa autoja | kyllä |
| Kolikkojen keräys | Kyllä |
|kolikot päivittyy ajon jäkeen|kyllä|
| Nollaa päivitykset | kyllä |
| nollaa autot | Kyllä |
| aja autolla | Kyllä |
| takaisin | kyllä |
|auton osto liian vähällä kolikolla|kyllä|
|auton päivitys liian vähällä kolikolla|kyllä|
|päivitysten max taso|kyllä|

