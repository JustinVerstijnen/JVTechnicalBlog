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

  // Move the existing clouds, keeping links, counts and the mobile collapse intact.
  function moveTopics() {
    const left = document.querySelector('.td-sidebar');
    const right = document.querySelector('.td-sidebar-toc');
    if (!left || !right) return;
    const nav = left.querySelector('.td-sidebar-nav') ||
      left.querySelector('#td-section-nav, nav.foldable-nav, nav');
    if (!nav) return;
    const clouds = Array.from(right.querySelectorAll('.taxonomy-terms-cloud'))
      .filter(el => !el.parentElement.closest('.taxonomy-terms-cloud'));
    if (!clouds.length) return;
    const topics = document.createElement('div');
    topics.className = 'jv-sidebar-topics';
    for (const cloud of clouds) {
      const title = cloud.previousElementSibling;
      if (title && title.matches('.taxonomy-title')) topics.append(title);
      topics.append(cloud);
    }
    if (nav.matches('ul, ol')) nav.after(topics);
    else nav.append(topics);

    // Use the rendered section heading, including responsive Docsy styles.
    const reference = left.querySelector('a[href="/blog/"], a[href="/blog"], a[href="https://justinverstijnen.nl/blog/"]') ||
      left.querySelector('.td-sidebar-nav__section-title a, a.td-sidebar-nav__section-title') ||
      left.querySelector('.td-sidebar-nav__section-title') ||
      right.querySelector('.td-toc .td-toc__title, .td-toc h2');
    if (!reference) return;
    const titles = topics.querySelectorAll('.taxonomy-title, .taxonomy-title a, .taxonomy-title > span');
    const properties = ['font-family', 'font-size', 'font-weight', 'font-style',
      'line-height', 'letter-spacing', 'text-transform', 'color'];
    function syncTitles() {
      const style = getComputedStyle(reference);
      for (const property of properties) {
        const value = style.getPropertyValue(property);
        for (const title of titles) title.style.setProperty(property, value, 'important');
      }
    }
    syncTitles();
    new MutationObserver(syncTitles).observe(document.documentElement, {
      attributes: true, attributeFilter: ['data-bs-theme']
    });
    window.addEventListener('resize', syncTitles);
    reference.addEventListener('transitionend', syncTitles);
  }

  function mount() {
    moveTopics();
    const old = document.querySelector('.td-navbar input.td-search__input, .td-navbar .td-search input, .td-navbar input.td-search-input, .td-navbar input[type="search"]');
    const nav = document.querySelector('.td-navbar');
    if (!nav || !config.index) return;
    const home = nav.querySelector('a.nav-link[href="/"], a.nav-link[href="https://justinverstijnen.nl/"]') ||
      Array.from(nav.querySelectorAll('a.nav-link')).find(a => a.textContent.trim() === 'Home');
    const target = old && (old.closest('.td-search') || old.closest('form') || old);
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
    // Use a single input, even when the theme hides its desktop search slot.
    const slot = document.createElement('span');
    slot.style.display = 'contents';
    if (target) target.replaceWith(slot);
    else nav.append(slot);
    slot.append(box);
    const links = nav.querySelector('.navbar-nav');
    const mobile = document.createElement(links ? 'li' : 'div');
    mobile.className = 'jv-mobile-item';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'nav-link jv-mobile-toggle';
    toggle.setAttribute('aria-label','Search articles');
    toggle.setAttribute('aria-expanded','false');
    toggle.append(box.querySelector('svg').cloneNode(true));
    mobile.append(toggle);
    (links || nav).append(mobile);
    let compact = false;
    function layout() {
      const narrow = innerWidth < 768 || !slot.parentElement.getClientRects().length;
      if (narrow !== compact) {
        close();
        compact = narrow;
        box.classList.toggle('jv-mobile-field',compact);
        (compact ? document.body : slot).append(box);
      }
      mobile.hidden = !compact;
      box.hidden = compact && panel.hidden;
      position();
    }
    function focusSearch() {
      if (compact) {
        box.hidden = false;
        toggle.setAttribute('aria-expanded','true');
      }
      input.focus();
      input.select();
    }
    toggle.addEventListener('click',() => {
      if (panel.hidden) focusSearch();
      else close();
    });
    let pages, loading, active = -1, timer;
    function position() {
      if (panel.hidden) return;
      const viewport = document.documentElement.clientWidth || innerWidth;
      if (compact) box.style.top = Math.max(8,nav.getBoundingClientRect().bottom + 6) + 'px';
      else box.style.removeProperty('top');
      const rect = box.getBoundingClientRect();
      if (!rect.width || rect.bottom < 0 || rect.top >= innerHeight) {close(); return;}
      const anchor = home && home.getBoundingClientRect();
      const aligned = !compact && anchor && anchor.width && anchor.left < rect.left &&
        anchor.bottom > rect.top && anchor.top < rect.bottom;
      const right = compact ? viewport - 12 : Math.min(rect.right, viewport - 12);
      const left = Math.max(12, aligned ? anchor.left : compact ? 12 : right - 660);
      panel.style.width = Math.max(0,right - left) + 'px';
      panel.style.left = left + 'px';
      panel.style.top = rect.bottom + 9 + 'px';
      const height = window.visualViewport ? window.visualViewport.height + window.visualViewport.offsetTop : innerHeight;
      panel.style.maxHeight = Math.max(0,Math.min(500,height - rect.bottom - 21)) + 'px';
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
      if (compact) {
        box.hidden = true;
        toggle.setAttribute('aria-expanded','false');
      }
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
        const heading = document.createElement('div');
        heading.className = 'jv-result-heading';
        heading.append(title);
        for (const category of page.categories || []) {
          const label = document.createElement('small');
          label.className = 'jv-result-category';
          label.textContent = category;
          heading.append(label);
        }
        link.append(heading);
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
      if (event.key === 'Escape') {event.preventDefault(); close(); input.blur(); if (compact) toggle.focus(); return;}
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
          (!compact && !input.getClientRects().length)) return;
      event.preventDefault();
      event.stopPropagation();
      focusSearch();
    },true);
    function outside(event) {
      if (!mobile.contains(event.target) && !box.contains(event.target) && !panel.contains(event.target)) close();
    }
    document.addEventListener('pointerdown',outside);
    document.addEventListener('focusin',outside);
    layout();
    window.addEventListener('resize',layout);
    if (window.visualViewport) window.visualViewport.addEventListener('resize',position);
    if (window.ResizeObserver) new ResizeObserver(layout).observe(nav);
    window.addEventListener('scroll',position,true);
    window.addEventListener('pageshow',() => { close(); layout(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',mount);
  else mount();
})();
