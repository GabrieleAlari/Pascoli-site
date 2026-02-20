# Giovanni Pascoli - Progetto Didattico

Questo sito è stato creato per un'interrogazione di italiano su Giovanni Pascoli. Include sezioni sulla vita, la visione del mondo, la politica, la poetica del fanciullino e un'analisi interattiva de "Il Gelsomino Notturno".

## Come pubblicare su GitHub Pages

1. **Crea un repository su GitHub** e carica tutti i file del progetto.
2. **Installa le dipendenze** (se non lo hai già fatto):
   ```bash
   npm install
   ```
3. **Esegui il deploy**:
   ```bash
   npm run deploy
   ```
   Questo comando creerà una versione ottimizzata nella cartella `dist` e la caricherà automaticamente sul ramo `gh-pages` del tuo repository.

4. **Configura GitHub**:
   - Vai nelle **Settings** del tuo repository su GitHub.
   - Clicca su **Pages** nella barra laterale sinistra.
   - Sotto **Build and deployment > Branch**, seleziona `gh-pages` e la cartella `/(root)`.
   - Clicca su **Save**.

Il tuo sito sarà online all'indirizzo: `https://<tuo-username>.github.io/<nome-repo>/`

## Tecnologie utilizzate
- React + Vite
- Tailwind CSS
- Motion (Framer Motion)
- Lucide React
