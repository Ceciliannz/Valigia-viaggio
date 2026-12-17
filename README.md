# Valigia

Web app per preparare la valigia prima di un viaggio, pensata per il telefono.
È un unico file (`index.html`): nessuna installazione, nessun server.

## Come pubblicarla con GitHub Pages

1. Su GitHub crea un nuovo repository (per esempio `valigia`).
2. Carica **tutti** i file di questa cartella nella cartella principale del repository.
3. Vai su **Settings → Pages**.
4. In **Build and deployment** scegli **Deploy from a branch**, branch **main**, cartella **/ (root)**, poi **Save**.
5. Dopo uno o due minuti l'app è online su `https://TUO-NOME-UTENTE.github.io/valigia/`.

## Icona sul telefono

L'app ha un'icona (una valigia con la spunta) e si installa come una vera app.

- **Android (Chrome):** apri l'indirizzo, tocca i tre puntini in alto a destra e scegli
  **Installa app** (oppure "Aggiungi a schermata Home"). L'icona appare nella home e
  l'app si apre a schermo intero, senza barra del browser.
- **iPhone (Safari):** tocca Condividi e scegli "Aggiungi alla schermata Home".

Dopo la prima apertura con connessione l'app funziona anche **senza internet**.

## File del progetto

- `index.html`: l'app
- `manifest.webmanifest`: nome e icone per l'installazione
- `sw.js`: permette l'uso offline. Se modifichi `index.html`, cambia `valigia-v1` in `valigia-v2` dentro questo file
- `icon-*.png`, `apple-touch-icon.png`, `favicon-32.png`, `icon.svg`: icone

## Dove stanno i dati

I viaggi, il catalogo e le categorie sono salvati **nel browser del dispositivo**
(`localStorage`), separati per indirizzo. Questo significa che:

- su un altro telefono o browser l'app parte vuota;
- l'indirizzo GitHub Pages ha dati diversi dalla versione provata altrove.

Per spostare i dati: nella versione di partenza apri **Viaggi → Backup dei dati**,
copia il testo; nella nuova versione apri lo stesso pulsante, incolla il testo e
scegli **Ripristina da questo testo**.

Conviene fare ogni tanto un backup e conservarlo in una nota.

## Note tecniche

- I font (Anton e Archivo) arrivano da Google Fonts: senza connessione l'app
  usa font di riserva e funziona comunque.
- Tema chiaro/scuro automatico in base al telefono.
