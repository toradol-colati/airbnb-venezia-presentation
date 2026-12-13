# Presentazione: Airbnb a Venezia (DDCSTA)

Presentazione in reveal.js, pubblicata con GitHub Pages: https://toradol-colati.github.io/airbnb-venezia-presentation/

## Dove si modifica il testo

Tutto il testo è in `slides.md`; `index.html` e `assets/` di solito non vanno toccati.

- Una riga con solo `---`, con una riga vuota prima e una dopo, separa due slide.
- `Note:` a inizio riga apre le note del relatore (tasto `S` durante la presentazione): tutto ciò che segue, fino alla slide successiva, è nota.
- Riga facoltativa all'inizio della slide, per il layout:
  - `<!-- .slide: class="cards" -->`: ogni `### Titolo` diventa un riquadro, due per riga (tre per riga se i riquadri sono tre). I riquadri `Results` e `Listings touched` sono evidenziati in blu.
  - `<!-- .slide: class="chart" -->`: slide con grafico; il grafico occupa lo spazio che resta.
  - `<!-- .slide: class="split" -->`: testo a sinistra, immagine a destra.
  - `<!-- .slide: class="section" -->`: divisore di sezione, su fondo scuro; con `## 2 · Titolo` il numero appare grande.
  - `title`: copertina, su fondo scuro.
- Un paragrafo che inizia con `Source:` va in fondo alla slide, in piccolo; uno che inizia con `For the CEO:` viene evidenziato.
- La dimensione del testo si adatta da sola: ogni slide prende il corpo più grande (16–25 px) con cui sta nella pagina. Se una slide scende sotto i 19 px, va accorciata. Le classi `long` e `small` rimaste nel file non hanno più effetto.
- Sopra il titolo compare la parte della presentazione (presa dalle slide `section`) e, nelle slide con grafico, la domanda Q1–Q7 della slide precedente.
- Dopo una modifica a `assets/style.css` o `assets/layout.js`, aumenta il numero `?v=` nei due link di `index.html`, altrimenti i browser possono mostrare la versione vecchia.
- I commenti `<!-- … -->` e le note non compaiono nelle slide, ma `slides.md` è pubblico: chiunque può leggerlo.

## Vedere le modifiche prima di pubblicarle

Dalla cartella `presentation/`:

    python3 -m http.server 8000

poi aprire http://localhost:8000. Aprendo `index.html` con un doppio clic le slide non si caricano.

## Pubblicare

    git add -A
    git commit -m "Testo rivisto"
    git push

GitHub Pages ripubblica il sito dopo ogni push (stato nella scheda Actions del repository).

## Grafici

I grafici in `assets/fig/` si rigenerano dalla cartella del progetto con `python3 src/10_figures.py`, dopo gli script di analisi. Script, dati e tabelle non sono in questo repository; le note delle slide indicano la tabella da cui viene ogni numero.

## PDF

Aprire l'indirizzo della presentazione con `?print-pdf` alla fine (https://toradol-colati.github.io/airbnb-venezia-presentation/?print-pdf), poi in Chrome Stampa → Salva come PDF, margini "Nessuno", "Grafica di sfondo" attiva.
