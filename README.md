# 🚒 Santa's Fire Brigade 🎅

Vánoční osmibitová hra inspirovaná Game & Watch *Mickey & Donald*. Santa hasí hořící nemocnici,
skřítci se sirkami a lučištníci se zápalnými šípy mu to nedělají lehké. 20 levelů, česky i anglicky. Verze 1.8.

- **Česky:** `https://VAS-UZIVATEL.github.io/santas-fire-brigade/`
- **Anglicky:** `https://VAS-UZIVATEL.github.io/santas-fire-brigade/en/`

(`VAS-UZIVATEL` nahraďte svým jménem na GitHubu.)

---

## 1. Nahrání na GitHub (jen poprvé)

1. Rozbalte soubor `santas-fire-brigade-github.zip`. Vznikne složka `santas-fire-brigade`.
2. Na GitHubu klikněte vpravo nahoře na **+** → **New repository**.
   - **Repository name:** `santas-fire-brigade`
   - zvolte **Public** (GitHub Pages zdarma funguje jen pro veřejné repozitáře)
   - nic dalšího nezaškrtávejte → **Create repository**
3. Na stránce prázdného repozitáře klikněte na odkaz **uploading an existing file**.
4. Otevřete složku `santas-fire-brigade` a **přetáhněte myší celý její obsah** do okna prohlížeče
   (`index.html`, `sw.js`, `manifest.webmanifest`, `README.md` a složky `en`, `icons`, `music` a `android`).
5. Dole klikněte na **Commit changes**. Nahrávání hudby (asi 7 MB) chvíli trvá.

## 2. Zapnutí webové adresy

1. V repozitáři otevřete **Settings → Pages**.
2. **Source:** *Deploy from a branch*, **Branch:** `main`, složka `/ (root)` → **Save**.
3. Za 1–2 minuty se nahoře ukáže adresa (`https://VAS-UZIVATEL.github.io/santas-fire-brigade/`).

## 3. Hra na ploše telefonu a tabletu

- **iPhone / iPad:** adresu otevřete v **Safari** → **Sdílet** (čtvereček se šipkou) → **Přidat na plochu**.
- **Android:** adresu otevřete v **Chromu** → **⋮** → **Přidat na plochu** → **Instalovat**.

Hra dostane ikonu, poběží přes celou obrazovku a po prvním spuštění i bez internetu
(hudba se stáhne na pozadí při prvním spuštění). Když je iPhone v tichém režimu, není slyšet zvuk.

## Ovládání

- **Počítač:** šipky nebo WASD – pohyb, mezerník – akce (hašení, dělo, budky, nákupy), P – pauza, M – zvuk.
- **Telefon / tablet:** šipky vlevo, tlačítko 💦 vpravo, pauza vpravo nahoře.
- Funguje i herní ovladač.

## Hudba

- *The Holiday Express*, *First Frost at the Station*, *Victory Lap* – Gemini
- *Bubblegum Brigade* (8bitová) – Claude

## 4. Aplikace pro Android TV (APK)

### Zapnutí (jen poprvé)
Složka `.github` začíná tečkou a při přetahování myší se často nenahraje (systém ji skrývá).
Proto ji vytvořte přímo na GitHubu:
1. V repozitáři **Add file → Create new file**.
2. Jako název napište `.github/workflows/build-apk.yml` (lomítka vytvoří složky samy).
3. Do okna vložte celý obsah souboru `.github/workflows/build-apk.yml` z balíčku → **Commit changes**.

### Sestavení (automaticky)
1. Otevřete záložku **Actions**. Pokud GitHub nabídne tlačítko pro povolení workflow, potvrďte ho.
2. Po každém nahrání změn se spustí **Sestavit APK pro Android TV** (trvá asi 3–6 minut).
   Ručně ho spustíte tlačítkem **Run workflow**.
3. Klikněte na hotový běh (zelená fajfka) → dole **Artifacts** → **fire-brigade-apk**.
   Stáhne se zip se dvěma soubory:
   - `fire-brigade-cz.apk` – česky
   - `fire-brigade-en.apk` – anglicky
   Obě verze jde nainstalovat současně.

### Instalace na TV box
Stejně jako u Santa Dash: APK na flashku, ve správci souborů (File Commander, X-plore) otevřít → **Instalovat**.
Nové APK se instaluje přes staré, rekordy zůstanou.

### Ovládání na televizi
| Ovladač / gamepad | Akce |
|---|---|
| Šipky / d-pad | pohyb Santy, výběr v menu |
| OK / tlačítko A | hašení a akce (dělo, budky, nákupy), potvrzení v menu |
| Zpět / tlačítko B | pauza; v pauze pokračovat; na úvodní obrazovce ukončí hru |
| Start / Menu | pauza |

*Podpisový klíč `android/app/fire-brigade.keystore` slouží jen pro vlastní instalaci (heslo `firebrigade`).*

## 5. Aktualizace

Novou verzi nahrajete stejně: **Add file → Upload files**, přetáhnout obsah nové složky
a **Commit changes** (stávající soubory se přepíšou). Telefon si novinku stáhne při dalším
spuštění – někdy je potřeba hru zavřít a otevřít dvakrát.
