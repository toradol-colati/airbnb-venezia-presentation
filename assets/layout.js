/* Layout helpers for slides.md. Registered as a reveal.js plugin after the markdown plugin, so it runs on the
   converted slides before reveal.js lays them out (also in ?print-pdf mode).
   - class "cards": each "### Heading" and what follows it, up to the next "###", becomes a card in a grid.
     Cards headed "Results" or "Listings touched" are highlighted.
   - class "split": text on the left, the paragraph holding the first image on the right.
   - class "chart": the paragraph holding the image takes the space left on the slide.
   - class "title" / "section": dark slides; "## 2 · Title" on a section slide shows the number large.
   - A paragraph starting with "Source:" becomes the footer; one starting with "For the CEO:" is highlighted.
   - Every other slide gets a small label above the title: the part of the deck it belongs to, and the question
     (Q1-Q7) for the chart that follows a question slide; a slide's data-kicker attribute replaces that label.
   - Body text is set to the largest size, between MIN and MAX px, at which the slide fits the 1280x720 canvas. */
window.Layout = {
  id: 'layout',
  init(deck) {
    const W = deck.getConfig().width, H = deck.getConfig().height;
    const MIN = 16, MAX = 25;
    const DARK = getComputedStyle(document.documentElement).getPropertyValue('--dark').trim() || '#0f2138';
    const KEY = /^(Results|Listings touched)$/i;
    const fixed = el => el.matches('h2, .kicker, aside.notes, p.source');
    const slides = [...deck.getRevealElement().querySelectorAll('.slides > section')];

    let part = 'Introduction', q = null;
    // Q group of each slide (a "Qn ·" slide and the chart slides after it), for the "Q1 (1/2)" labels in part 2
    const qOf = [];
    slides.forEach((s, i) => {
      const m = (s.querySelector(':scope > h2')?.textContent || '').match(/^\s*(Q\d+)\s*·/);
      const prev = i ? qOf[i - 1] : null;
      qOf[i] = s.matches('.title, .section') || s.dataset.kicker ? null : m ? m[1] : s.matches('.chart, .split') ? prev : null;
    });
    slides.forEach((s, i) => {
      s.querySelectorAll(':scope > p').forEach(p => {
        const t = p.textContent.trim();
        if (/^Sources?:/.test(t) && !p.querySelector('img')) p.classList.add('source');  // a source under a chart stays with the chart
        if (/^For the CEO:/.test(t)) {
          p.classList.add('takeaway');
          // The label sits on its own line: drop its colon and capitalise the sentence that follows.
          const label = p.querySelector('strong');
          if (label) label.textContent = label.textContent.replace(/:\s*$/, '');
          const next = label && label.nextSibling;
          if (next && next.nodeType === 3) next.textContent = next.textContent.replace(/^\s*:?\s*(\S)/, (m, c) => c.toUpperCase());
        }
        if (p.querySelector('img') && s.classList.contains('chart')) p.classList.add('figure');
      });
      const tail = () => s.querySelector(':scope > p.source, :scope > aside.notes');
      const h2 = s.querySelector(':scope > h2');

      if (s.classList.contains('title') || s.classList.contains('section')) {
        s.setAttribute('data-background-color', DARK);
        if (s.classList.contains('section') && h2) {
          const m = h2.textContent.match(/^\s*(\d+)\s*·\s*(.+)$/);
          if (m) {
            part = `${m[1]} · ${m[2]}`;
            h2.textContent = m[2];
            const num = document.createElement('span');
            num.className = 'num';
            num.textContent = m[1];
            s.insertBefore(num, h2);
          }
          q = null;
        }
        return;
      }

      // Label above the title
      const qm = h2 && h2.textContent.match(/^\s*(Q\d+)\s*·/);
      if (qm) q = qm[1];
      else if (!s.classList.contains('chart')) q = null;
      if (h2) {
        const k = document.createElement('div');
        k.className = 'kicker';
        const g = qOf[i];
        k.textContent = s.dataset.kicker || (g && part.startsWith('2 ')
          ? `${g} (${qOf.slice(0, i + 1).filter(x => x === g).length}/${qOf.filter(x => x === g).length})`
          : part + (q && s.classList.contains('chart') ? ` · ${q}` : ''));
        s.insertBefore(k, h2);
        // Part 1: "Direct symptoms (1/2): Homes converted..." -> label "1 · Direct symptoms (1/2)", title "Homes converted..."
        const sm = part.startsWith('1 ') && h2.textContent.match(/^((?:Direct|Indirect|Other) symptoms(?: \(\d+\/\d+\))?):\s*(.+)$/);
        if (sm) {
          k.textContent = `${part.split(' · ')[0]} · ${sm[1]}`;
          h2.textContent = sm[2][0].toUpperCase() + sm[2].slice(1);
        }
        if (g && part.startsWith('2 ')) h2.textContent = h2.textContent.replace(/^\s*Q\d+\s*·\s*/, '');  // the label above already says Qn
      }

      if (s.classList.contains('cards')) {
        const grid = document.createElement('div');
        grid.className = 'grid';
        let card = null;
        [...s.children].forEach(el => {
          if (el.tagName === 'H3') {
            card = document.createElement('div');
            card.className = 'card' + (KEY.test(el.textContent.trim()) ? ' key' : '');
            grid.appendChild(card);
          }
          if (card && !fixed(el)) card.appendChild(el);
        });
        grid.dataset.n = grid.children.length;
        s.insertBefore(grid, tail());
      }

      if (s.classList.contains('split')) {
        const cols = document.createElement('div');
        cols.className = 'cols';
        const left = document.createElement('div');
        const right = document.createElement('div');
        cols.append(left, right);
        const below = [];  // "For the CEO" runs full width under both columns
        [...s.children].forEach(el => {
          if (fixed(el)) return;
          if (el.classList.contains('takeaway')) return below.push(el);
          (el.querySelector('img') && !right.children.length ? right : left).appendChild(el);
        });
        s.insertBefore(cols, tail());
        below.forEach(el => s.insertBefore(el, tail()));
      }
    });

    // Fit: measure each text slide off screen at canvas size and pick the largest body size that fits.
    // Web fonts must be loaded first, or the measure uses the fallback font. reveal.js waits for this promise.
    const faces = ['400 20px Inter', '600 20px Inter', '400 20px "Source Serif 4"', '600 20px "Source Serif 4"'];
    return Promise.all(faces.map(f => document.fonts.load(f))).catch(() => {}).then(() => this.fit(deck, slides, W, H, MIN, MAX));
  },
  fit(deck, slides, W, H, MIN, MAX) {
    const box = deck.getSlidesElement();
    box.style.width = W + 'px';
    box.style.height = H + 'px';
    slides.forEach(s => {
      if (s.matches('.title, .section, .chart')) return;
      const prev = s.getAttribute('style') || '';
      s.style.cssText += `;display:flex;visibility:hidden;position:absolute;top:0;left:0;width:${W}px;height:${H}px;`;
      let size = MAX;
      for (; size > MIN; size--) {
        s.style.fontSize = size + 'px';
        if (s.scrollHeight <= H + 1) break;
      }
      s.setAttribute('style', prev);
      s.style.fontSize = size + 'px';
      s.dataset.fit = size;
    });
  }
};
