/* Layout helpers for slides.md. Registered as a reveal.js plugin after the markdown plugin, so it runs on the
   converted slides before reveal.js lays them out (also in ?print-pdf mode).
   - class "cards": each "### Heading" and what follows it, up to the next "###", becomes a card in a grid.
   - class "split": text on the left, the paragraph holding the first image on the right.
   - A paragraph starting with "Source:" becomes the footer; one starting with "For the CEO:" is highlighted. */
window.Layout = {
  id: 'layout',
  init(deck) {
    const fixed = el => el.matches('h2, aside.notes, p.source');
    deck.getRevealElement().querySelectorAll('.slides section').forEach(s => {
      s.querySelectorAll(':scope > p').forEach(p => {
        const t = p.textContent.trim();
        if (/^Sources?:/.test(t)) p.classList.add('source');
        if (/^For the CEO:/.test(t)) p.classList.add('takeaway');
      });
      const tail = () => s.querySelector(':scope > p.source, :scope > aside.notes');

      if (s.classList.contains('cards')) {
        const grid = document.createElement('div');
        grid.className = 'grid';
        let card = null;
        [...s.children].forEach(el => {
          if (el.tagName === 'H3') {
            card = document.createElement('div');
            card.className = 'card';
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
        [...s.children].forEach(el => {
          if (fixed(el)) return;
          (el.querySelector('img') && !right.children.length ? right : left).appendChild(el);
        });
        s.insertBefore(cols, tail());
      }
    });
  }
};
