'use strict';

(() => {
  const data = window.ROADMAP_DATA;
  if (!data || !Array.isArray(data.modules)) return;

  const modules = data.modules;
  const topicIds = new Set(modules.flatMap(module => module.topics.map(topic => topic.id)));
  const storageKey = 'agent-fieldguide-v1-progress';
  const themeKey = 'agent-fieldguide-v1-theme';
  const byId = id => document.getElementById(id);
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const external = value => {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' ? escape(url.href) : '#';
    } catch { return '#'; }
  };
  const readStorage = key => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const writeStorage = (key, value) => {
    try { localStorage.setItem(key, value); } catch { /* In private contexts, progress stays in this tab. */ }
  };
  let stored = [];
  try {
    const raw = JSON.parse(readStorage(storageKey) || '[]');
    stored = Array.isArray(raw) ? raw.filter(id => topicIds.has(id)) : [];
  } catch { /* Ignore malformed storage. */ }
  const state = { done: new Set(stored), filter: 'all', query: '' };
  const moduleDoneCount = module => module.topics.reduce((count, topic) => count + Number(state.done.has(topic.id)), 0);
  const moduleComplete = module => moduleDoneCount(module) === module.topics.length;
  const firstIncomplete = () => modules.find(module => !moduleComplete(module));
  const total = topicIds.size;

  function createResource(resource) {
    return `
      <article class="resource-item">
        <div class="resource-title-row"><a class="resource-title" href="${external(resource.url)}" target="_blank" rel="noopener noreferrer">${escape(resource.title)}</a><span class="resource-duration">~${Number(resource.minutes)} min</span></div>
        <div class="resource-publisher">${escape(resource.publisher)}</div>
        <p><span class="reading-marker">Study only:</span> ${escape(resource.study)}</p>
        <p class="omit"><span class="skip-marker">Skip:</span> ${escape(resource.skip)}</p>
      </article>`;
  }

  function createModule(module) {
    const initialCount = moduleDoneCount(module);
    return `
      <details class="module-card section-anchor" id="${escape(module.id)}" data-module="${escape(module.id)}">
        <summary class="module-summary">
          <span class="chevron" aria-hidden="true"></span>
          <span class="module-info">
            <span class="module-name" role="heading" aria-level="3">${Number(module.number)}. ${escape(module.name)}</span>
            <span class="module-kicker">${escape(module.dates)} · ${Number(module.hours)} hours</span>
            <span class="module-abstract">${escape(module.summary)}</span>
          </span>
          <span class="module-progress"><span class="module-progress-label"><span data-status>Progress</span><strong data-count>${initialCount}/${module.topics.length}</strong></span><span class="progress-track" aria-hidden="true"><span class="progress-fill" data-bar></span></span></span>
        </summary>
        <div class="module-body">
          <div class="module-columns">
            <section class="topics-column" aria-label="${escape(module.name)} study checklist">
              <div class="module-column-head"><h4>What to study</h4><span class="column-meta">${module.topics.length} topics</span></div>
              <div class="topic-list">
                ${module.topics.map(topic => `
                  <label class="topic-row${state.done.has(topic.id) ? ' checked' : ''}">
                    <input type="checkbox" data-topic="${escape(topic.id)}" ${state.done.has(topic.id) ? 'checked' : ''}>
                    <span class="topic-text"><strong>${escape(topic.title)}</strong><span>${escape(topic.detail)}</span></span>
                  </label>`).join('')}
              </div>
            </section>
            <section class="resources-column" aria-label="${escape(module.name)} resources">
              <div class="module-column-head"><h4>Resources</h4><span class="column-meta">${module.resources.length} readings</span></div>
              <div class="resource-list">${module.resources.map(createResource).join('')}</div>
            </section>
          </div>
          <div class="build-gate">
            <h4>Practice exercise</h4>
            <p><strong>${escape(module.build.title)}</strong></p>
            <p>${escape(module.build.description)}</p>
            <p class="pass"><strong>Completion criteria:</strong> ${escape(module.build.pass)}</p>
          </div>
        </div>
      </details>`;
  }

  function createNav(module) {
    return `<a class="module-link" href="#${escape(module.id)}" data-nav="${escape(module.id)}"><span class="nav-idx" aria-hidden="true">${Number(module.number)}.</span><span>${escape(module.short)}</span><span class="nav-check" aria-hidden="true"></span></a>`;
  }
  byId('module-list').innerHTML = modules.map(createModule).join('');
  byId('module-nav').innerHTML = modules.map(createNav).join('');
  byId('cuts-list').innerHTML = data.cuts.map(cut => `<article class="cut-row"><h3>${escape(cut.title)}</h3><div class="cut-label">${escape(cut.label)}</div><p>${escape(cut.note)}</p>${cut.link ? `<a href="${external(cut.link)}" target="_blank" rel="noopener noreferrer">${escape(cut.linkLabel)}</a>` : ''}</article>`).join('');
  byId('signals-grid').innerHTML = data.signals.map(signal => `<article class="signal-card"><h3>${escape(signal.title)}</h3><div class="signal-meta"><time>${escape(signal.date)}</time></div>${signal.metric ? `<p><strong>Average pass rate:</strong> ${escape(signal.metric)}</p>` : ''}<p>${escape(signal.description)}</p><div class="signal-links"><a href="${external(signal.link)}" target="_blank" rel="noopener noreferrer">${escape(signal.linkLabel)}</a>${signal.extraLink ? `<a href="${external(signal.extraLink)}" target="_blank" rel="noopener noreferrer">${escape(signal.extraLabel)}</a>` : ''}</div></article>`).join('');

  const cards = new Map(modules.map(module => [module.id, byId(module.id)]));
  const navigation = new Map(modules.map(module => [module.id, document.querySelector(`[data-nav="${module.id}"]`)]));
  const searchIndex = new Map(modules.map(module => [module.id, [module.name, module.short, module.category, module.summary, ...module.topics.flatMap(topic => [topic.title, topic.detail]), ...module.resources.flatMap(resource => [resource.title, resource.publisher, resource.study, resource.skip]), module.build.title, module.build.description].join(' ').toLowerCase()]));
  const search = byId('module-search');
  const expand = byId('expand-modules');
  const filters = [...document.querySelectorAll('[data-filter]')];

  function updateProgress() {
    const completed = state.done.size;
    const percent = total ? Math.round(completed * 100 / total) : 0;
    byId('main-completed').textContent = `${completed} of ${total} checkpoints completed`;
    byId('main-percent').textContent = `${percent}%`;
    byId('sidebar-percent').textContent = `${percent}%`;
    byId('sidebar-count').textContent = `${completed} of ${total} checkpoints completed`;
    for (const id of ['main-bar', 'sidebar-bar']) {
      const bar = byId(id);
      bar.style.width = `${percent}%`;
      bar.parentElement.setAttribute('aria-valuenow', String(percent));
      bar.parentElement.setAttribute('aria-valuetext', `${completed} of ${total} checkpoints completed`);
    }
    const next = firstIncomplete();
    byId('next-focus').textContent = next ? `Next: ${next.name}` : 'All checkpoints complete';
    byId('start-button').textContent = !next ? 'Review project' : completed ? 'Continue studying' : 'Start studying';
    for (const module of modules) {
      const count = moduleDoneCount(module);
      const complete = count === module.topics.length;
      const card = cards.get(module.id);
      card.classList.toggle('complete', complete);
      card.querySelector('[data-count]').textContent = `${count}/${module.topics.length}`;
      card.querySelector('[data-status]').textContent = complete ? 'Done' : 'Progress';
      card.querySelector('[data-bar]').style.width = `${count * 100 / module.topics.length}%`;
      navigation.get(module.id).classList.toggle('complete', complete);
    }
  }

  function updateExpandLabel() {
    const visible = [...cards.values()].filter(card => !card.hidden);
    const allOpen = visible.length > 0 && visible.every(card => card.open);
    expand.textContent = allOpen ? 'Collapse all' : 'Expand all';
    expand.setAttribute('aria-label', allOpen ? 'Collapse all visible modules' : 'Expand all visible modules');
    expand.disabled = visible.length === 0;
  }

  function applyFilters({ openMatches = false } = {}) {
    const terms = state.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const module of modules) {
      const card = cards.get(module.id);
      const matchText = terms.every(term => searchIndex.get(module.id).includes(term));
      const complete = moduleComplete(module);
      const matchFilter = state.filter === 'all' || (state.filter === 'done' ? complete : !complete);
      card.hidden = !(matchText && matchFilter);
      if (!card.hidden) {
        visible += 1;
        if (openMatches && terms.length) card.open = true;
      }
    }
    for (const filter of filters) {
      const selected = filter.dataset.filter === state.filter;
      filter.classList.toggle('selected', selected);
      filter.setAttribute('aria-pressed', String(selected));
    }
    byId('empty-state').hidden = visible !== 0;
    byId('filter-status').textContent = `${visible} of ${modules.length} modules shown`;
    const searchStatus = byId('sidebar-search-status');
    searchStatus.hidden = terms.length === 0;
    searchStatus.textContent = visible === 1 ? '1 matching module. Press Enter to view.' : `${visible} matching modules. Press Enter to view.`;
    updateExpandLabel();
  }

  function clearFilters() {
    state.filter = 'all';
    state.query = '';
    search.value = '';
    applyFilters();
  }

  const navLinks = [...document.querySelectorAll('.side-nav a')];
  const outlineLinks = [...document.querySelectorAll('.page-toc a')];
  function setActive(id) {
    for (const link of navLinks) {
      const active = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    const topId = cards.has(id) ? 'curriculum' : id;
    for (const link of outlineLinks) {
      const active = link.getAttribute('href') === `#${topId}`;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function closeMenu() {
    document.body.classList.remove('nav-open');
    byId('menu-toggle').setAttribute('aria-expanded', 'false');
    byId('menu-toggle').setAttribute('aria-label', 'Open navigation');
    byId('nav-overlay').hidden = true;
  }

  function openMenu() {
    document.body.classList.add('nav-open');
    byId('menu-toggle').setAttribute('aria-expanded', 'true');
    byId('menu-toggle').setAttribute('aria-label', 'Close navigation');
    byId('nav-overlay').hidden = false;
  }

  function focusSearch() {
    if (window.matchMedia('(max-width: 760px)').matches) openMenu();
    search.focus();
  }

  function navigate(id, { updateHash = true, moveFocus = false } = {}) {
    const element = byId(id);
    if (!element) return;
    if (cards.has(id)) {
      if (element.hidden) clearFilters();
      element.open = true;
    }
    closeMenu();
    setActive(id);
    if (updateHash && location.hash !== `#${id}`) {
      try { history.pushState(null, '', `#${id}`); } catch { location.hash = id; }
    }
    element.scrollIntoView({ block: 'start', behavior: 'auto' });
    if (moveFocus && cards.has(id)) element.querySelector('summary').focus({ preventScroll: true });
  }

  for (const link of document.querySelectorAll('a[href^="#"]')) {
    link.addEventListener('click', event => {
      const id = link.getAttribute('href').slice(1);
      if (!id || id === 'main' || !byId(id)) return;
      event.preventDefault();
      navigate(id, { moveFocus: cards.has(id) });
    });
  }

  byId('module-list').addEventListener('change', event => {
    const checkbox = event.target.closest('input[data-topic]');
    if (!checkbox || !topicIds.has(checkbox.dataset.topic)) return;
    if (checkbox.checked) state.done.add(checkbox.dataset.topic);
    else state.done.delete(checkbox.dataset.topic);
    checkbox.closest('.topic-row').classList.toggle('checked', checkbox.checked);
    writeStorage(storageKey, JSON.stringify([...state.done]));
    updateProgress();
    applyFilters();
  });
  for (const card of cards.values()) card.addEventListener('toggle', updateExpandLabel);
  search.addEventListener('input', () => {
    state.query = search.value;
    applyFilters({ openMatches: true });
  });
  byId('module-search-form').addEventListener('submit', event => {
    event.preventDefault();
    applyFilters({ openMatches: true });
    navigate('curriculum');
  });
  byId('focus-search').addEventListener('click', focusSearch);
  for (const filter of filters) filter.addEventListener('click', () => {
    state.filter = filter.dataset.filter;
    applyFilters();
  });
  expand.addEventListener('click', () => {
    const visible = [...cards.values()].filter(card => !card.hidden);
    const open = !visible.every(card => card.open);
    for (const card of visible) card.open = open;
    updateExpandLabel();
  });
  byId('clear-filters').addEventListener('click', clearFilters);
  byId('start-button').addEventListener('click', () => {
    clearFilters();
    const next = firstIncomplete();
    navigate(next ? next.id : 'portfolio', { moveFocus: !!next });
  });
  byId('reset-progress').addEventListener('click', () => {
    if (!state.done.size || !window.confirm('Reset all learning checkpoints on this device?')) return;
    state.done.clear();
    for (const checkbox of document.querySelectorAll('input[data-topic]')) {
      checkbox.checked = false;
      checkbox.closest('.topic-row').classList.remove('checked');
    }
    writeStorage(storageKey, '[]');
    updateProgress();
    clearFilters();
  });

  function setTheme(theme) {
    const dark = theme === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    byId('theme-label').textContent = dark ? 'Light mode' : 'Dark mode';
    byId('theme-toggle').setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    writeStorage(themeKey, dark ? 'dark' : 'light');
  }
  setTheme(readStorage(themeKey) === 'dark' ? 'dark' : 'light');
  byId('theme-toggle').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

  byId('menu-toggle').addEventListener('click', () => {
    if (document.body.classList.contains('nav-open')) { closeMenu(); return; }
    openMenu();
  });
  byId('nav-overlay').addEventListener('click', closeMenu);
  window.matchMedia('(min-width: 761px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

  byId('copy-skill').addEventListener('click', async () => {
    const content = byId('skill-example').textContent;
    let copied = false;
    try {
      await navigator.clipboard.writeText(content);
      copied = true;
    } catch {
      const field = document.createElement('textarea');
      field.value = content;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      try { copied = document.execCommand('copy'); } catch { /* Clipboard unavailable. */ }
      field.remove();
    }
    const btn = byId('copy-skill');
    btn.textContent = copied ? 'Copied!' : 'Select code';
    byId('copy-status').textContent = copied ? 'Skill copied to clipboard.' : 'Clipboard unavailable. You can select and copy the code manually.';
    if (!copied) {
      const range = document.createRange();
      range.selectNodeContents(byId('skill-example'));
      const selected = window.getSelection();
      selected.removeAllRanges();
      selected.addRange(range);
    }
    setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
  });

  document.addEventListener('keydown', event => {
    const typing = event.target.matches?.('input, textarea, select, [contenteditable]');
    if (event.key === '/' && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      focusSearch();
    }
    if (event.key === 'Escape') {
      if (document.body.classList.contains('nav-open')) closeMenu();
      else if (document.activeElement === search && search.value) clearFilters();
    }
  });

  const sectionIds = ['overview', 'curriculum', ...modules.map(module => module.id), 'skill-primer', 'portfolio', 'focus', 'signals'];
  let ticking = false;
  function trackScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const candidates = sectionIds.map(id => byId(id)).filter(element => element && !element.hidden);
      let active = 'overview';
      for (const element of candidates) {
        if (element.getBoundingClientRect().top <= 100) active = element.id;
      }
      setActive(active);
      ticking = false;
    });
  }
  window.addEventListener('scroll', trackScroll, { passive: true });
  window.addEventListener('hashchange', () => navigate(location.hash.slice(1), { updateHash: false }));

  let printSnapshot = null;
  window.addEventListener('beforeprint', () => {
    printSnapshot = [...cards.values()].map(card => ({ card, open: card.open, hidden: card.hidden }));
    for (const item of printSnapshot) { item.card.hidden = false; item.card.open = true; }
  });
  window.addEventListener('afterprint', () => {
    for (const item of printSnapshot || []) { item.card.open = item.open; item.card.hidden = item.hidden; }
    printSnapshot = null;
    updateExpandLabel();
  });

  byId('module-total').textContent = modules.length;
  byId('hours-total').textContent = modules.reduce((sum, module) => sum + module.hours, 0);
  const initialModule = firstIncomplete() || modules[0];
  cards.get(initialModule.id).open = true;
  updateProgress();
  applyFilters();
  if (location.hash && byId(location.hash.slice(1))) {
    requestAnimationFrame(() => navigate(location.hash.slice(1), { updateHash: false }));
  }
})();
