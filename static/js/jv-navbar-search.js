(() => {
  'use strict';
  const config = document.currentScript.dataset;
  const limit = Number(config.limit) || 7;
  const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function prepare(page) {
    return {page, fields: [page.title, page.terms, page.intro, page.text].map(normalize)};
  }
  function search(pages, query) {
    const phrase = normalize(query.trim());
    if (!phrase) return pages.slice(0, limit).map(item => item.page);
    const words = phrase.split(/\s+/);
    const hits = [];
    for (const {page, fields} of pages) {
      let score = fields[0].includes(phrase) ? 30 : 0;
      for (const word of words) {
        const pos = fields.findIndex(field => field.includes(word));
        if (pos < 0) { score = 0; break; }
        score += [10, 5, 3, 1][pos];
      }
      if (score) hits.push({page, score});
    }
    return hits.sort((a,b) => b.score - a.score).slice(0,limit).map(hit => hit.page);
  }

  function mount() {
    const old = document.querySelector('.td-navbar input.td-search__input, .td-navbar .td-search input, .td-navbar input.td-search-input, .td-navbar input[type="search"]');
    if (!old || !config.index) return;
    const target = old.closest('.td-search') || old.closest('form') || old;
    const box = document.createElement('div');
    box.className = 'jv-search';
    box.setAttribute('role','search');
    box.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>' +
      '<input type="text" role="combobox" aria-label="Search articles" placeholder="Search…" aria-keyshortcuts="/" aria-expanded="false" aria-controls="jv-options" aria-autocomplete="list" autocomplete="off" spellcheck="false">' +
      '<kbd aria-hidden="true">/</kbd><button type="button" aria-label="Clear search" hidden>×</button>';
    const input = box.querySelector('input'), clear = box.querySelector('button'), key = box.querySelector('kbd');
    const panel = document.createElement('div');
    panel.className = 'jv-results';
    panel.hidden = true;
    panel.innerHTML = '<div role="status" aria-live="polite"></div><div id="jv-options" role="listbox" aria-label="Search results"></div>';
    const status = panel.firstElementChild, list = panel.lastElementChild;
    document.body.append(panel);
    target.replaceWith(box);
    let pages, loading, active = -1, timer;
    function position() {
      if (panel.hidden) return;
      const rect = box.getBoundingClientRect();
      if (!rect.width || rect.bottom < 0 || rect.top >= innerHeight) {close(); return;}
      const width = Math.min(390,innerWidth - 24);
      panel.style.width = width + 'px';
      panel.style.left = Math.max(12, Math.min(rect.right - width,innerWidth - width - 12)) + 'px';
      panel.style.top = rect.bottom + 9 + 'px';
      panel.style.maxHeight = Math.max(0,Math.min(430,innerHeight - rect.bottom - 21)) + 'px';
    }
    function reset() {
      active = -1;
      input.removeAttribute('aria-activedescendant');
      list.replaceChildren();
      panel.scrollTop = 0;
    }
    function close() {
      clearTimeout(timer);
      panel.hidden = true;
      input.setAttribute('aria-expanded','false');
      reset();
    }
    function draw() {
      if (panel.hidden || !pages) return;
      reset();
      const hits = search(pages,input.value);
      status.textContent = !hits.length ? 'No results found. Try another search.' :
        input.value.trim() ? 'Search results' : 'Recent articles';
      hits.forEach((page,i) => {
        const link = document.createElement('a');
        link.id = 'jv-result-' + i;
        link.href = page.url;
        link.tabIndex = -1;
        link.setAttribute('role','option');
        link.setAttribute('aria-selected','false');
        const title = document.createElement('strong');
        title.textContent = page.title;
        link.append(title);
        if (page.intro) {
          const intro = document.createElement('span');
          intro.textContent = page.intro;
          link.append(intro);
        }
        list.append(link);
      });
    }
    function open() {
      clearTimeout(timer);
      clear.hidden = !input.value;
      key.hidden = !!input.value;
      panel.hidden = false;
      input.setAttribute('aria-expanded','true');
      position();
      if (pages) { draw(); return; }
      status.textContent = 'Loading articles…';
      if (loading) return;
      loading = fetch(config.index).then(response => {
        if (!response.ok) throw new Error('Search index unavailable');
        return response.json();
      }).then(data => { pages = data.map(prepare); draw(); })
        .catch(() => { loading = null; status.textContent = 'Search is unavailable. Please try again.'; });
    }
    input.addEventListener('focus',open);
    input.addEventListener('input',() => {
      clear.hidden = !input.value;
      key.hidden = !!input.value;
      clearTimeout(timer);
      reset();
      timer = setTimeout(open,90);
    });
    box.addEventListener('click',event => {
      if (event.target === clear) input.value = '';
      input.focus();
      if (panel.hidden || event.target === clear) open();
    });
    input.addEventListener('keydown',event => {
      if (event.isComposing) return;
      if (event.key === 'Escape') {event.preventDefault(); close(); input.blur(); return;}
      if (event.key === 'Tab') {close(); return;}
      if (!['ArrowDown','ArrowUp','Enter'].includes(event.key)) return;
      event.preventDefault();
      if (panel.hidden || !list.children.length) open();
      const items = list.children, n = items.length;
      if (!n) return;
      if (event.key === 'Enter') {items[Math.max(0,active)].click(); return;}
      if (active >= 0) items[active].setAttribute('aria-selected','false');
      const step = event.key === 'ArrowDown' ? 1 : -1;
      active = active < 0 ? (step > 0 ? 0 : n - 1) : (active + step + n) % n;
      items[active].setAttribute('aria-selected','true');
      input.setAttribute('aria-activedescendant',items[active].id);
      items[active].scrollIntoView({block:'nearest'});
    });
    document.addEventListener('keydown',event => {
      if (event.key !== '/' || event.ctrlKey || event.altKey || event.metaKey || event.isComposing ||
          event.target.isContentEditable || event.target.closest('input, textarea, select, [role="textbox"]') ||
          !input.getClientRects().length) return;
      event.preventDefault();
      event.stopPropagation();
      input.focus();
      input.select();
    },true);
    function outside(event) {
      if (!box.contains(event.target) && !panel.contains(event.target)) close();
    }
    document.addEventListener('pointerdown',outside);
    document.addEventListener('focusin',outside);
    window.addEventListener('resize',position);
    window.addEventListener('scroll',position,true);
    window.addEventListener('pageshow',close);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',mount);
  else mount();
})();
