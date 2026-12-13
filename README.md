# Presentazione: Airbnb a Venezia (DDCSTA)

Presentazione in reveal.js, pubblicata con GitHub Pages: https://toradol-colati.github.io/airbnb-venezia-presentation/

## Dove si modifica il testo

Tutto il testo è in `slides.md`; `index.html` e `assets/` di solito non vanno toccati.

- Una riga con solo `---`, con una riga vuota prima e una dopo, separa due slide.
- `Note:` a inizio riga apre le note del relatore (tasto `S` durante la presentazione): tutto ciò che segue, fino alla slide successiva, è nota.
- Riga facoltativa all'inizio della slide, per il layout:
  - `<!-- .slide: class="cards" -->`: ogni `### Titolo` diventa un riquadro, due per riga (tre per riga se i riquadri sono tre).
  - `<!-- .slide: class="cards long" -->`: come sopra, testo più piccolo per le slide dense.
  - `<!-- .slide: class="chart" -->`: slide con grafico.
  - `<!-- .slide: class="split" -->`: testo a sinistra, immagine a destra.
  - `<!-- .slide: class="section" -->`: divisore di sezione.
  - `<!-- .slide: class="small" -->`: testo più piccolo.
- Un paragrafo che inizia con `Source:` va in fondo alla slide, in piccolo; uno che inizia con `For the CEO:` viene evidenziato.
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
