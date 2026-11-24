/* ScoutGest — core: utility, icone, costanti, storage, router */
(function () {
  'use strict';
  var SG = window.SG = window.SG || {};

  /* ---------- utility ---------- */
  SG.$ = function (s, r) { return (r || document).querySelector(s); };
  SG.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  SG.esc = function (v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  };
  SG.uid = function (p) { return (p || 'id') + '_' + Math.random().toString(36).slice(2, 9); };
  SG.initials = function (n) {
    return String(n || '').trim().split(/\s+/).slice(0, 2).map(function (w) { return w.charAt(0); }).join('').toUpperCase();
  };
  SG.todayISO = function () { return new Date().toISOString().slice(0, 10); };
  SG.fmtDate = function (iso) {
    if (!iso) return '—';
    var p = String(iso).split('-');
    return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : iso;
  };
  SG.ageOf = function (iso) {
    if (!iso) return '—';
    var d = new Date(iso + 'T00:00:00');
    if (isNaN(d.getTime())) return '—';
    var now = new Date();
    var a = now.getFullYear() - d.getFullYear();
    var m = now.getMonth() - d.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < d.getDate())) a--;
    return a;
  };
  SG.age = function (p) {
    if (!p) return '—';
    if (typeof p === 'number') return p;
    return SG.ageOf(p.nascita);
  };
  SG.toast = function (msg, kind) {
    var wrap = SG.$('#toasts');
    if (!wrap) return;
    var t = document.createElement('div');
    t.className = 'toast ' + (kind || '');
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(function () { t.style.opacity = '0'; t.style.transition = 'opacity .3s'; }, 2400);
    setTimeout(function () { t.remove(); }, 2800);
  };
  SG.debounce = function (fn, ms) {
    var t; return function () { var a = arguments, c = this; clearTimeout(t); t = setTimeout(function () { fn.apply(c, a); }, ms || 200); };
  };

  /* ---------- icone ---------- */
  var I = {
    dashboard: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    players: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20.5c.6-4 3.4-6.2 7.5-6.2s6.9 2.2 7.5 6.2"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    match: '<circle cx="12" cy="12" r="9"/><path d="M12 7l2.5 1.8-.9 3h-3.2l-.9-3z"/><path d="M12 3v4M12 17v4M3.5 10.5l3.5 1M20.5 10.5l-3.5 1M6.5 20l1.5-3.5M17.5 20L16 16.5"/>',
    shortlist: '<path d="M4 6h16M4 12h16M4 18h10"/><path d="M17 15l2 2 4-4"/>',
    report: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h7M9 8h3"/>',
    video: '<rect x="2" y="5" width="14" height="14" rx="2"/><path d="M16 10l6-3v10l-6-3z"/>',
    team: '<path d="M12 3l8 3v6c0 5-3.5 8.2-8 9-4.5-.8-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    competition: '<path d="M8 3h8v4a4 4 0 01-8 0z"/><path d="M8 5H5v2a3 3 0 003 3M16 5h3v2a3 3 0 01-3 3M12 11v6M8 21h8M10 17h4"/>',
    scouts: '<circle cx="9" cy="8" r="3.4"/><path d="M2.5 20c.6-3.8 3.2-5.8 6.5-5.8s5.9 2 6.5 5.8"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.5c2.5.3 4.5 2 5 5"/>',
    analytics: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
    bell: '<path d="M18 8a6 6 0 10-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 21a2 2 0 01-3.4 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    upload: '<path d="M12 21V9M7 14l5-5 5 5M4 3h16"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    compare: '<path d="M4 7h7M4 12h7M4 17h7M20 7h-7M20 12h-7M20 17h-7"/><path d="M12 3v18"/>',
    star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>',
    check: '<path d="M4 12l5 5L20 6"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
    chevron: '<path d="M9 6l6 6-6 6"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.7-4 3.8-6 8-6s7.3 2 8 6"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>',
    pin: '<path d="M12 21s7-5.4 7-11a7 7 0 10-14 0c0 5.6 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    kanban: '<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="4" width="5" height="10" rx="1"/><rect x="17" y="4" width="4" height="13" rx="1"/>',
    refresh: '<path d="M20 11a8 8 0 10-2.3 5.7M20 4v7h-7"/>',
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
    more: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
    file: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/>',
    play: '<path d="M7 4l13 8-13 8z"/>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8.2-8 9-4.5-.8-8-4-8-9V6z"/>',
    zap: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5M3 17l9 5 9-5"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    note: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h7"/>'
  };
  SG.icon = function (name, cls) {
    return '<svg viewBox="0 0 24 24" class="' + (cls || '') + '" aria-hidden="true">' + (I[name] || I.file) + '</svg>';
  };

  /* ---------- costanti ---------- */
  SG.AREAS = {
    tecnica: { label: 'Tecnica', items: ['Controllo', 'Passaggio', 'Dribbling', 'Conduzione', 'Finalizzazione'] },
    tattica: { label: 'Tattica', items: ['Posizionamento', 'Visione', 'Decisioni', 'Movimenti'] },
    fisico: { label: 'Fisico', items: ['Velocità', 'Forza', 'Agilità', 'Resistenza', 'Coordinazione'] },
    mentalita: { label: 'Mentalità', items: ['Personalità', 'Concentrazione', 'Leadership', 'Competitività'] }
  };
  SG.GK_AREAS = {
    tecnica: { label: 'Tecnica', items: ['Presa', 'Riflessi', 'Uscite', 'Gioco con i piedi', 'Gestione area'] },
    tattica: { label: 'Tattica', items: ['Posizionamento', 'Lettura', 'Comando difesa', 'Gioco aereo'] },
    fisico: { label: 'Fisico', items: ['Reattività', 'Esplosività', 'Coordinazione', 'Resistenza'] },
    mentalita: { label: 'Mentalità', items: ['Personalità', 'Concentrazione', 'Leadership', 'Competitività'] }
  };
  SG.RUOLI = ['Portiere', 'Difensore', 'Centrocampista', 'Attaccante'];
  SG.SOTTORUOLI = {
    'Portiere': ['Portiere moderno', 'Portiere tradizionale'],
    'Difensore': ['Centrale', 'Braccetto', 'Terzino', 'Wing-back'],
    'Centrocampista': ['Mediano', 'Regista', 'Box-to-box', 'Mezzala', 'Trequartista'],
    'Attaccante': ['Ala', 'Attaccante esterno', 'Seconda punta', 'Punta centrale']
  };
  SG.STATI = ['Nuovo', 'Da osservare', 'Osservato', 'Monitoraggio', 'Shortlist', 'Priorità alta', 'Decisione', 'Archiviato'];
  SG.PRIORITA = ['Bassa', 'Media', 'Alta', 'Urgente'];
  SG.RACCOMANDAZIONI = ['Non prioritario', 'Da monitorare', 'Da osservare nuovamente', 'Interessante', 'Shortlist', 'Raccomandato'];
  SG.STATI_REPORT = ['Bozza', 'In revisione', 'Approvato', 'Rifiutato', 'Modifiche richieste'];
  SG.STATI_SHORTLIST = ['Segnalato', 'Da osservare', 'Osservato', 'Da approfondire', 'Monitoraggio', 'Shortlist', 'Priorità alta', 'Decisione', 'Archiviato'];
  SG.TAGS = ['Interessante', 'Alto potenziale', 'Da rivedere', 'Tecnico', 'Dinamico', 'Leader', 'Progressione', 'Fragilità', 'Versatile', 'Mancino', 'Under radar', 'Pronto per il salto'];
  SG.CLIP_CATEGORIE = ['Attacco', 'Difesa', 'Transizione', 'Palle inattive', 'Errore', 'Punto di forza'];
  SG.RUOLI_SCOUT = ['Admin', 'Head of Scouting', 'Responsabile area', 'Scout', 'Video Scout', 'Viewer'];
  SG.NOTIF_CATEGORIE = ['Tutte', 'Incarichi', 'Report', 'Giocatori', 'Commenti', 'Sistema'];
  SG.KANBAN_COLS = ['Da osservare', 'Monitoraggio', 'Shortlist', 'Decisione'];
  SG.RUOLO_CLASS = { 'Portiere': 'P', 'Difensore': 'D', 'Centrocampista': 'C', 'Attaccante': 'A' };
  SG.STATI_SHORTLIST_ALL = ['Segnalato', 'Da osservare', 'Osservato', 'Da approfondire', 'Monitoraggio', 'Shortlist', 'Priorità alta', 'Decisione', 'Archiviato'];

  /* ---------- storage ---------- */
  SG.STORE_KEY = 'scoutgest_v2';
  SG.loadDB = function () {
    try {
      var raw = localStorage.getItem(SG.STORE_KEY);
      if (raw) {
        var d = JSON.parse(raw);
        if (d && d.players && d.players.length) return d;
      }
    } catch (e) { }
    var seed = SG.seedDB();
    try { localStorage.setItem(SG.STORE_KEY, JSON.stringify(seed)); } catch (e) { }
    return seed;
  };
  SG.saveDB = function () {
    try { localStorage.setItem(SG.STORE_KEY, JSON.stringify(SG.DB)); }
    catch (e) { SG.toast('Salvataggio non riuscito: spazio locale esaurito.', 'bad'); }
  };
  SG.resetDB = function () {
    SG.DB = SG.seedDB();
    SG.saveDB();
    SG.toast('Dati demo ripristinati.', 'good');
    SG.render();
  };

  /* ---------- lookup ---------- */
  SG.byId = function (arr, id) { for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i]; return null; };
  SG.player = function (id) { return SG.byId(SG.DB.players, id); };
  SG.team = function (id) { return SG.byId(SG.DB.teams, id); };
  SG.comp = function (id) { return SG.byId(SG.DB.competitions, id); };
  SG.scout = function (id) { return SG.byId(SG.DB.scouts, id); };
  SG.match = function (id) { return SG.byId(SG.DB.matches, id); };
  SG.report = function (id) { return SG.byId(SG.DB.reports, id); };
  SG.playerName = function (p) { return p ? p.nome + ' ' + p.cognome : '—'; };
  SG.teamName = function (id) { var t = SG.team(id); return t ? t.nome : '—'; };
  SG.compName = function (id) { var c = SG.comp(id); return c ? c.nome : '—'; };
  SG.scoutName = function (id) { var s = SG.scout(id); return s ? s.nome : '—'; };
  SG.matchLabel = function (id) {
    var m = SG.match(id);
    return m ? SG.teamName(m.casa) + ' – ' + SG.teamName(m.trasferta) : '—';
  };
  SG.areasFor = function (p) { return p && p.ruolo === 'Portiere' ? SG.GK_AREAS : SG.AREAS; };
  SG.ratingClass = function (n) { return n >= 7.5 ? 'hi' : n >= 6 ? 'mid' : 'lo'; };
  SG.fmtScore = function (n) {
    if (n == null || isNaN(n)) return '—';
    return (Math.round(n * 10) / 10).toFixed(1).replace('.', ',');
  };
  SG.overall = function (p) {
    if (!p) return 0;
    var areas = SG.areasFor(p), tot = 0, cnt = 0;
    Object.keys(areas).forEach(function (k) {
      var v = p.ratings && p.ratings[k];
      if (typeof v === 'number') { tot += v; cnt++; }
    });
    if (cnt) return tot / cnt;
    return p.valutazione || 0;
  };
  SG.normalize = function (s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '_');
  };
  SG.param = function (p, label) {
    if (!p || !p.parametri) return null;
    var k = SG.normalize(label);
    if (typeof p.parametri[k] === 'number') return p.parametri[k];
    return null;
  };
  SG.areaScore = function (p, key) {
    var v = p && p.ratings && p.ratings[key];
    return typeof v === 'number' ? v : null;
  };
  SG.obsCount = function (pid) {
    return SG.DB.observations.filter(function (o) { return o.giocatore === pid; }).length;
  };
  SG.lastObs = function (pid) {
    var list = SG.DB.observations.filter(function (o) { return o.giocatore === pid; })
      .sort(function (a, b) { return b.data.localeCompare(a.data); });
    return list[0] || null;
  };
  SG.lastReport = function (pid) {
    var list = SG.DB.reports.filter(function (r) { return r.giocatore === pid; })
      .sort(function (a, b) { return b.data.localeCompare(a.data); });
    return list[0] || null;
  };
  SG.playerStatus = function (pid) {
    var sl = SG.DB.shortlist.filter(function (s) { return s.giocatore === pid; });
    return sl.length ? sl[0].stato : null;
  };

  /* ---------- stato UI ---------- */
  SG.state = {
    filters: { players: {}, observations: {}, matches: {}, reports: {}, video: {} },
    playersView: 'table',
    shortlistView: 'kanban',
    filtersOpen: false,
    selected: [],
    compare: [],
    calendarView: 'month',
    calendarMonth: new Date().getMonth(),
    calendarYear: new Date().getFullYear(),
    notifFilter: 'Tutte',
    settingsTab: 'profilo',
    aiOpen: false
  };

  /* ---------- router ---------- */
  SG.routes = {};
  SG.current = { view: 'dashboard', param: '', tab: '' };
  SG.parseHash = function () {
    var h = (location.hash || '').replace(/^#\/?/, '');
    var parts = h.split('/').filter(Boolean);
    return { view: parts[0] || 'dashboard', param: parts[1] || '', tab: parts[2] || '' };
  };
  SG.go = function (path) { location.hash = path; };
  SG.render = function () {
    var r = SG.parseHash();
    SG.current = r;
    var root = SG.$('#viewRoot');
    if (!root) return;
    var fn = SG.routes[r.view] || SG.routes.dashboard;
    root.innerHTML = fn(r.param, r.tab);
    root.className = 'view';
    SG.$$('.snav a[data-nav], .mobilenav a[data-nav]').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-nav') === r.view);
      a.classList.toggle('on', a.getAttribute('data-nav') === r.view);
    });
    var badge = SG.$('#notifBadge');
    if (badge) {
      var c = SG.notifCount();
      badge.textContent = c > 9 ? '9+' : String(c);
      badge.hidden = c === 0;
    }
    document.title = 'ScoutGest — ' + SG.viewTitle(r.view);
    SG.closeMenus();
    if (SG.closeSearch) SG.closeSearch();
    window.scrollTo(0, 0);
    if (SG.afterRender) SG.afterRender(r);
  };
  SG.viewTitle = function (v) {
    var m = {
      dashboard: 'Dashboard', players: 'Giocatori', player: 'Profilo giocatore', newplayer: 'Nuovo giocatore',
      observations: 'Osservazioni', matches: 'Partite', match: 'Dettaglio partita', shortlist: 'Shortlist',
      reports: 'Report', report: 'Report', video: 'Video', teams: 'Squadre', team: 'Dettaglio squadra',
      competitions: 'Competizioni', competition: 'Dettaglio competizione', scouts: 'Scout & Team',
      analytics: 'Analytics', calendar: 'Calendario', settings: 'Impostazioni', compare: 'Confronta giocatori',
      notifications: 'Notifiche', ai: 'AI Assistant'
    };
    return m[v] || 'Dashboard';
  };

  /* ---------- componenti ---------- */
  SG.avatar = function (name, cls) {
    return '<span class="avatar ' + (cls || '') + '">' + SG.esc(SG.initials(name)) + '</span>';
  };
  SG.avatarOf = function (p, cls) { return SG.avatar(SG.playerName(p), cls); };
  SG.playerCell = function (p) {
    if (!p) return '—';
    return '<div class="cell-player">' + SG.avatarOf(p, 'sm') +
      '<div><b>' + SG.esc(SG.playerName(p)) + '</b><span>' + SG.esc(p.sottoruolo || p.ruolo) + '</span></div></div>';
  };
  SG.roleTag = function (p) {
    return '<span class="role-tag ' + (SG.RUOLO_CLASS[p.ruolo] || '') + '">' + SG.esc(p.sottoruolo || p.ruolo) + '</span>';
  };
  SG.scoreBadge = function (n, small) {
    return '<span class="ovr ' + SG.ratingClass(n) + (small ? ' sm' : '') + '">' + SG.fmtScore(n) + '</span>';
  };
  SG.badgeStato = function (s) {
    var m = { 'Nuovo': '', 'Da osservare': 'info', 'Osservato': '', 'Monitoraggio': 'warn', 'Shortlist': 'good', 'Priorità alta': 'bad', 'Decisione': 'gold', 'Archiviato': '' };
    return '<span class="badge ' + (m[s] || '') + '">' + SG.esc(s || '—') + '</span>';
  };
  SG.badgePriorita = function (p) {
    var m = { 'Bassa': '', 'Media': 'info', 'Alta': 'warn', 'Urgente': 'bad' };
    return '<span class="badge ' + (m[p] || '') + '">' + SG.esc(p || '—') + '</span>';
  };
  SG.badgeReport = function (s) {
    var m = { 'Bozza': '', 'In revisione': 'warn', 'Approvato': 'good', 'Rifiutato': 'bad', 'Modifiche richieste': 'warn' };
    return '<span class="badge ' + (m[s] || '') + '">' + SG.esc(s || '—') + '</span>';
  };
  SG.selectOpts = function (list, sel, placeholder) {
    var html = placeholder ? '<option value="">' + SG.esc(placeholder) + '</option>' : '';
    list.forEach(function (o) {
      var v = typeof o === 'object' ? o.value : o;
      var l = typeof o === 'object' ? o.label : o;
      html += '<option value="' + SG.esc(v) + '"' + (String(v) === String(sel) ? ' selected' : '') + '>' + SG.esc(l) + '</option>';
    });
    return html;
  };
  SG.playerOptions = function () {
    return SG.DB.players.slice().sort(function (a, b) { return SG.playerName(a).localeCompare(SG.playerName(b)); })
      .map(function (p) { return { value: p.id, label: SG.playerName(p) + ' — ' + (p.sottoruolo || p.ruolo) }; });
  };
  SG.scoutOptions = function () { return SG.DB.scouts.map(function (s) { return { value: s.id, label: s.nome }; }); };
  SG.teamOptions = function () { return SG.DB.teams.map(function (t) { return { value: t.id, label: t.nome }; }); };
  SG.compOptions = function () { return SG.DB.competitions.map(function (c) { return { value: c.id, label: c.nome }; }); };
  SG.matchOptions = function () {
    return SG.DB.matches.map(function (m) { return { value: m.id, label: SG.fmtDate(m.data) + ' · ' + SG.matchLabel(m.id) }; });
  };
  SG.emptyState = function (msg, ic) {
    return '<div class="empty">' + SG.icon(ic || 'search') + '<b>Nessun risultato</b><span>' + SG.esc(msg) + '</span></div>';
  };
  SG.kpi = function (label, value, sub, ic, tone) {
    return '<div class="kpi ' + (tone || '') + '"><span class="k-label">' + SG.esc(label) + '</span>' +
      '<span class="k-value">' + SG.esc(value) + '</span>' +
      (sub ? '<span class="k-sub">' + SG.esc(sub) + '</span>' : '') +
      '<span class="k-icon">' + SG.icon(ic) + '</span></div>';
  };
  SG.info = function (label, val) {
    return '<div class="info"><label>' + SG.esc(label) + '</label><b>' + SG.esc(val || '—') + '</b></div>';
  };
  SG.areaTitle = function (t) { return '<div class="area-title">' + SG.esc(t) + '</div>'; };
  SG.ratingRow = function (label, value, name, small) {
    return '<div class="rating-row"><span>' + SG.esc(label) + '</span><div class="seg' + (small ? ' sm' : '') + '" data-rating="' + SG.esc(name) + '">' +
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) {
        return '<button type="button" data-val="' + n + '"' + (value === n ? ' class="on"' : '') + '>' + n + '</button>';
      }).join('') + '</div></div>';
  };

  /* ---------- grafici ---------- */
  SG.radar = function (p, series) {
    var areas = SG.areasFor(p), keys = Object.keys(areas), n = keys.length;
    var cx = 130, cy = 118, R = 82;
    function pt(i, r) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n;
      return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
    }
    var rings = '', axes = '', labels = '', poly = '';
    [0.25, 0.5, 0.75, 1].forEach(function (f) {
      var s = '';
      for (var i = 0; i < n; i++) { var q = pt(i, R * f); s += q[0].toFixed(1) + ',' + q[1].toFixed(1) + ' '; }
      rings += '<polygon points="' + s.trim() + '" fill="none" stroke="var(--line)" stroke-width="1"/>';
    });
    var vp = '';
    for (var i = 0; i < n; i++) {
      var q = pt(i, R);
      axes += '<line x1="' + cx + '" y1="' + cy + '" x2="' + q[0].toFixed(1) + '" y2="' + q[1].toFixed(1) + '" stroke="var(--line)" stroke-width="1"/>';
      var l = pt(i, R + 18);
      var anchor = l[0] < cx - 4 ? 'end' : l[0] > cx + 4 ? 'start' : 'middle';
      labels += '<text x="' + l[0].toFixed(1) + '" y="' + (l[1] + 3).toFixed(1) + '" text-anchor="' + anchor + '" font-size="9.5" fill="var(--muted)" font-weight="600">' + SG.esc(areas[keys[i]].label) + '</text>';
      var v = SG.areaScore(p, keys[i]);
      if (v != null) { var pp = pt(i, R * Math.max(0.08, v / 10)); vp += pp[0].toFixed(1) + ',' + pp[1].toFixed(1) + ' '; }
    }
    poly = '<polygon points="' + vp.trim() + '" fill="color-mix(in srgb,var(--pitch) 20%,transparent)" stroke="var(--pitch)" stroke-width="2"/>';
    return '<div class="radar-wrap"><svg viewBox="0 0 260 240" role="img" aria-label="Radar valutazioni">' + rings + axes + poly + labels + '</svg></div>';
  };
  SG.barChart = function (items, tone) {
    var max = Math.max.apply(null, items.map(function (i) { return i.value; }).concat([1]));
    return '<div class="bars">' + items.map(function (i) {
      var h = Math.max(3, Math.round(i.value / max * 100));
      return '<div class="bar"><span class="bar-val">' + i.value + '</span><div class="bar-fill ' + (tone || '') + '" style="height:' + h + '%"></div><span class="bar-label">' + SG.esc(i.label) + '</span></div>';
    }).join('') + '</div>';
  };
  SG.hbar = function (label, value, max) {
    var pct = Math.max(2, Math.round(value / (max || 1) * 100));
    return '<div class="hbar"><span>' + SG.esc(label) + '</span><div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div><b>' + value + '</b></div>';
  };

  /* ---------- modali ---------- */
  SG.openModal = function (title, body, foot, wide) {
    SG.closeModal();
    var back = document.createElement('div');
    back.className = 'modal-back';
    back.id = 'modalBack';
    back.innerHTML = '<div class="modal' + (wide ? ' wide' : '') + '" role="dialog" aria-modal="true">' +
      '<div class="modal-head"><h2>' + SG.esc(title) + '</h2><button class="icon-btn" data-action="close-modal" aria-label="Chiudi">' + SG.icon('close') + '</button></div>' +
      '<div class="modal-body">' + body + '</div>' +
      (foot ? '<div class="modal-foot">' + foot + '</div>' : '') + '</div>';
    document.body.appendChild(back);
    back.addEventListener('click', function (e) { if (e.target === back) SG.closeModal(); });
    var first = back.querySelector('input,select,textarea');
    if (first) setTimeout(function () { try { first.focus(); } catch (e) { } }, 60);
  };
  SG.closeModal = function () {
    var m = SG.$('#modalBack');
    if (m) m.remove();
  };

  /* ---------- ricerca globale ---------- */
  SG.openSearch = function () {
    var back = document.createElement('div');
    back.className = 'search-overlay';
    back.id = 'searchOverlay';
    back.innerHTML = '<div class="searchbox" role="dialog" aria-modal="true">' +
      '<div class="searchbox-head">' + SG.icon('search') + '<input id="gq" type="search" placeholder="Cerca giocatori, squadre, partite, report, osservazioni…" autocomplete="off"><button class="icon-btn" data-action="close-search" aria-label="Chiudi">' + SG.icon('close') + '</button></div>' +
      '<div class="searchbox-body" id="gresults"></div></div>';
    document.body.appendChild(back);
    back.addEventListener('click', function (e) { if (e.target === back) SG.closeSearch(); });
    var input = SG.$('#gq');
    input.addEventListener('input', function () { SG.runSearch(this.value); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { var f = SG.$('#gresults a'); if (f) { f.click(); SG.closeSearch(); } }
    });
    SG.runSearch('');
    setTimeout(function () { input.focus(); }, 40);
  };
  SG.closeSearch = function () {
    var s = SG.$('#searchOverlay');
    if (s) s.remove();
  };
  SG.runSearch = function (q) {
    var box = SG.$('#gresults');
    if (!box) return;
    q = (q || '').trim().toLowerCase();
    if (!q) {
      var rec = SG.DB.players.slice(0, 4);
      box.innerHTML = '<div class="search-section"><h4>Accessi rapidi</h4>' +
        [['#/dashboard', 'Dashboard'], ['#/players', 'Database giocatori'], ['#/shortlist', 'Shortlist'], ['#/calendar', 'Calendario']].map(function (x) {
          return '<a class="search-row" href="' + x[0] + '">' + SG.icon('chevron') + '<span>' + x[1] + '</span></a>';
        }).join('') + '</div>' +
        '<div class="search-section"><h4>Giocatori recenti</h4>' + rec.map(function (p) {
          return '<a class="search-row" href="#/player/' + p.id + '">' + SG.avatarOf(p, 'sm') + '<span><b>' + SG.esc(SG.playerName(p)) + '</b><small>' + SG.esc(p.sottoruolo || p.ruolo) + ' · ' + SG.esc(SG.teamName(p.club)) + '</small></span></a>';
        }).join('') + '</div>';
      return;
    }
    var hit = function (s) { return String(s || '').toLowerCase().indexOf(q) > -1; };
    var players = SG.DB.players.filter(function (p) {
      return hit(SG.playerName(p)) || hit(p.sottoruolo) || hit(p.ruolo) || hit(SG.teamName(p.club)) || hit(SG.compName(p.campionato));
    }).slice(0, 5);
    var teams = SG.DB.teams.filter(function (t) { return hit(t.nome) || hit(t.citta) || hit(t.allenatore); }).slice(0, 4);
    var matches = SG.DB.matches.filter(function (m) { return hit(SG.matchLabel(m.id)) || hit(SG.compName(m.competizione)) || hit(SG.fmtDate(m.data)); }).slice(0, 4);
    var reports = SG.DB.reports.filter(function (r) { return hit(r.giudizio) || hit(r.descrizione) || hit(SG.playerName(SG.player(r.giocatore))); }).slice(0, 4);
    var obs = SG.DB.observations.filter(function (o) { return hit(o.note) || hit(SG.playerName(SG.player(o.giocatore))); }).slice(0, 4);
    var html = '';
    if (players.length) html += '<div class="search-section"><h4>Giocatori</h4>' + players.map(function (p) {
      return '<a class="search-row" href="#/player/' + p.id + '">' + SG.avatarOf(p, 'sm') + '<span><b>' + SG.esc(SG.playerName(p)) + '</b><small>' + SG.esc(p.sottoruolo || p.ruolo) + ' · ' + SG.esc(SG.teamName(p.club)) + '</small></span></a>';
    }).join('') + '</div>';
    if (teams.length) html += '<div class="search-section"><h4>Squadre</h4>' + teams.map(function (t) {
      return '<a class="search-row" href="#/team/' + t.id + '">' + SG.icon('team') + '<span><b>' + SG.esc(t.nome) + '</b><small>' + SG.esc(t.citta) + ' · ' + SG.esc(t.competizione) + '</small></span></a>';
    }).join('') + '</div>';
    if (matches.length) html += '<div class="search-section"><h4>Partite</h4>' + matches.map(function (m) {
      return '<a class="search-row" href="#/match/' + m.id + '">' + SG.icon('match') + '<span><b>' + SG.esc(SG.matchLabel(m.id)) + '</b><small>' + SG.esc(SG.fmtDate(m.data)) + ' · ' + SG.esc(SG.compName(m.competizione)) + '</small></span></a>';
    }).join('') + '</div>';
    if (reports.length) html += '<div class="search-section"><h4>Report</h4>' + reports.map(function (r) {
      return '<a class="search-row" href="#/report/' + r.id + '">' + SG.icon('report') + '<span><b>' + SG.esc(SG.playerName(SG.player(r.giocatore))) + '</b><small>' + SG.esc(r.stato) + ' · ' + SG.esc(SG.fmtDate(r.data)) + '</small></span></a>';
    }).join('') + '</div>';
    if (obs.length) html += '<div class="search-section"><h4>Osservazioni</h4>' + obs.map(function (o) {
      return '<a class="search-row" href="#/player/' + o.giocatore + '">' + SG.icon('eye') + '<span><b>' + SG.esc(SG.playerName(SG.player(o.giocatore))) + '</b><small>' + SG.esc(SG.fmtDate(o.data)) + ' · ' + SG.esc(o.tipo) + '</small></span></a>';
    }).join('') + '</div>';
    box.innerHTML = html || '<div class="search-empty">Nessun risultato per «' + SG.esc(q) + '».</div>';
  };

  /* ---------- notifiche ---------- */
  SG.notifCount = function () {
    return SG.DB.notifications.filter(function (n) { return !n.read; }).length;
  };
  SG.pushNotif = function (title, text, cat, link) {
    SG.DB.notifications.unshift({ id: SG.uid('n'), title: title, text: text, cat: cat || 'Sistema', date: SG.todayISO(), read: false, link: link || '' });
    SG.saveDB();
  };
  SG.renderNotifPanel = function () {
    var cats = SG.NOTIF_CATEGORIE;
    var list = SG.DB.notifications.filter(function (n) {
      return SG.state.notifFilter === 'Tutte' || n.cat === SG.state.notifFilter;
    });
    return '<div class="panel"><div class="panel-head"><h2>Notifiche</h2><span class="spacer"></span>' +
      '<button class="link small" data-action="mark-all-read">Segna tutte come lette</button></div>' +
      '<div class="chiprow" style="padding:10px 16px;border-bottom:1px solid var(--line)">' +
      cats.map(function (c) {
        return '<button class="chip' + (SG.state.notifFilter === c ? ' on' : '') + '" data-action="notif-filter" data-cat="' + c + '">' + c + '</button>';
      }).join('') + '</div>' +
      (list.length ? '<ul class="notif-list">' + list.map(function (n) {
        return '<li class="notif-item' + (n.read ? ' read' : '') + '"><span class="notif-dot"></span><div class="notif-body"><b>' + SG.esc(n.title) + '</b><p>' + SG.esc(n.text) + '</p><small>' + SG.esc(n.date) + ' · ' + SG.esc(n.cat) + '</small></div>' +
          '<button class="icon-btn" data-action="read-notif" data-id="' + n.id + '" title="Segna come letta">' + SG.icon('check') + '</button></li>';
      }).join('') + '</ul>' : SG.emptyState('Nessuna notifica per questa categoria.', 'bell')) + '</div>';
  };

  /* ---------- export / stampa ---------- */
  SG.exportPlayers = function () {
    var rows = [['Nome', 'Cognome', 'Nascita', 'Età', 'Ruolo', 'Sottoruolo', 'Club', 'Campionato', 'Piede', 'Scout', 'Stato', 'Priorità', 'Valutazione', 'Potenziale']];
    SG.DB.players.forEach(function (p) {
      rows.push([p.nome, p.cognome, SG.fmtDate(p.nascita), SG.ageOf(p.nascita), p.ruolo, p.sottoruolo, SG.teamName(p.club), SG.compName(p.campionato), p.piede, SG.scoutName(p.scout), p.stato, p.priorita, SG.fmtScore(SG.overall(p)), SG.fmtScore(p.potenziale)]);
    });
    SG.downloadCSV('giocatori.csv', rows);
  };
  SG.exportReports = function () {
    var rows = [['Giocatore', 'Data', 'Scout', 'Partita', 'Stato', 'Raccomandazione', 'Valutazione']];
    SG.DB.reports.forEach(function (r) {
      rows.push([SG.playerName(SG.player(r.giocatore)), SG.fmtDate(r.data), SG.scoutName(r.scout), r.partita ? SG.matchLabel(r.partita) : '', r.stato, r.raccomandazione, SG.fmtScore(r.valutazione)]);
    });
    SG.downloadCSV('report.csv', rows);
  };
  SG.exportShortlist = function () {
    var rows = [['Giocatore', 'Età', 'Ruolo', 'Club', 'Stato', 'Priorità', 'Scout', 'Ultima osservazione', 'Valutazione']];
    SG.DB.shortlist.forEach(function (s) {
      var p = SG.player(s.giocatore);
      if (!p) return;
      rows.push([SG.playerName(p), SG.ageOf(p.nascita), p.sottoruolo || p.ruolo, SG.teamName(p.club), s.stato, s.priorita, SG.scoutName(s.scout), SG.fmtDate(s.ultimaOsservazione), SG.fmtScore(SG.overall(p))]);
    });
    SG.downloadCSV('shortlist.csv', rows);
  };
  SG.downloadCSV = function (filename, rows) {
    var csv = rows.map(function (r) {
      return r.map(function (c) {
        var s = String(c == null ? '' : c);
        return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      }).join(';');
    }).join('\r\n');
    var blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8;' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
    SG.toast('Esportazione CSV completata.', 'good');
  };
  SG.printReport = function (id) {
    var r = SG.report(id);
    if (!r) return;
    var p = SG.player(r.giocatore);
    var w = window.open('', '_blank');
    if (!w) { SG.toast('Abilita i popup per esportare il PDF.', 'bad'); return; }
    var secs = [
      ['profilo', 'Profilo'], ['contesto', 'Contesto'], ['descrizione', 'Descrizione generale'],
      ['tecnica', 'Analisi tecnica'], ['tattica', 'Analisi tattica'], ['fisica', 'Analisi fisica'],
      ['mentale', 'Analisi mentale'], ['punti', 'Punti di forza'], ['aree', 'Aree di miglioramento'],
      ['potenziale', 'Potenziale'], ['giudizio', 'Giudizio finale']
    ];
    var body = '';
    secs.forEach(function (s) {
      if (r[s[0]]) body += '<h2>' + s[1] + '</h2><p>' + SG.esc(r[s[0]]).replace(/\n/g, '<br>') + '</p>';
    });
    w.document.write('<!doctype html><html lang="it"><head><meta charset="utf-8"><title>Report — ' + SG.esc(SG.playerName(p)) + '</title><style>' +
      'body{font-family:Inter,system-ui,sans-serif;color:#152238;margin:40px;line-height:1.6;max-width:800px}' +
      'h1{font-size:26px;margin:0 0 4px}h2{font-size:14px;margin:22px 0 6px;color:#1a5cb0;text-transform:uppercase;letter-spacing:.06em}' +
      '.meta{color:#5a6a82;font-size:13px;margin-bottom:18px}.bar{height:4px;background:#c7920e;width:64px;margin:12px 0 22px}' +
      'p{font-size:13.5px;margin:0 0 10px}.foot{margin-top:30px;padding-top:14px;border-top:1px solid #d9dfe8;font-size:11px;color:#5a6a82}' +
      '</style></head><body><h1>' + SG.esc(SG.playerName(p)) + '</h1>' +
      '<div class="meta">' + SG.esc(p.ruolo) + ' · ' + SG.esc(p.sottoruolo || '') + ' · ' + SG.esc(SG.teamName(p.club)) + ' · ' + SG.ageOf(p.nascita) + ' anni<br>' +
      'Report del ' + SG.fmtDate(r.data) + ' · Scout: ' + SG.esc(SG.scoutName(r.scout)) + ' · Partita: ' + SG.esc(SG.matchLabel(r.partita)) + '</div>' +
      '<div class="bar"></div>' + body +
      '<h2>Raccomandazione</h2><p><b>' + SG.esc(r.raccomandazione) + '</b></p>' +
      '<div class="foot">ScoutGest · Documento generato il ' + SG.fmtDate(SG.todayISO()) + '</div></body></html>');
    w.document.close();
    setTimeout(function () { w.print(); }, 400);
  };

  /* ---------- navigazione ---------- */
  SG.NAV = [
    { view: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { view: 'players', label: 'Giocatori', icon: 'players' },
    { view: 'observations', label: 'Osservazioni', icon: 'eye' },
    { view: 'matches', label: 'Partite', icon: 'match' },
    { view: 'shortlist', label: 'Shortlist', icon: 'star' },
    { view: 'reports', label: 'Report', icon: 'note' },
    { view: 'video', label: 'Video', icon: 'video' },
    { view: 'teams', label: 'Squadre', icon: 'team' },
    { view: 'competitions', label: 'Competizioni', icon: 'award' },
    { view: 'scouts', label: 'Scout & Team', icon: 'scouts' },
    { view: 'analytics', label: 'Analytics', icon: 'analytics' },
    { view: 'calendar', label: 'Calendario', icon: 'calendar' },
    { view: 'settings', label: 'Impostazioni', icon: 'settings' }
  ];
  SG.toggleMenu = function (name) {
    var d = document.getElementById(name);
    if (!d) return;
    var willOpen = d.hidden;
    SG.closeMenus();
    d.hidden = !willOpen;
  };
  SG.closeMenus = function () {
    SG.$$('.dropdown').forEach(function (d) { d.hidden = true; });
  };
  SG.renderSidebar = function () {
    var nav = SG.$('#sidebarNav');
    if (nav) {
      nav.innerHTML = SG.NAV.map(function (n) {
        return '<a href="#/' + n.view + '" data-nav="' + n.view + '">' + SG.icon(n.icon) + '<span>' + n.label + '</span></a>';
      }).join('');
    }
    var mob = SG.$('#mobileNav');
    if (mob) {
      var items = [
        { view: 'dashboard', label: 'Home', icon: 'home' },
        { view: 'players', label: 'Players', icon: 'players' },
        { view: 'observations', label: 'Observe', icon: 'eye' },
        { view: 'shortlist', label: 'Shortlist', icon: 'star' },
        { view: 'settings', label: 'Altro', icon: 'more' }
      ];
      mob.innerHTML = items.map(function (n) {
        return '<a href="#/' + n.view + '" data-nav="' + n.view + '">' + SG.icon(n.icon) + '<span>' + n.label + '</span></a>';
      }).join('');
    }
  };

  /* ---------- avvio ---------- */
  SG.isAuthed = function () { try { return localStorage.getItem('scoutgest_auth') === '1'; } catch (e) { return false; } };
  SG.showLogin = function () {
    SG.$('#loginView').hidden = false;
    SG.$('#shell').hidden = true;
  };
  SG.enterApp = function () {
    try { localStorage.setItem('scoutgest_auth', '1'); } catch (e) { }
    SG.$('#loginView').hidden = true;
    SG.$('#shell').hidden = false;
    if (!location.hash) location.hash = '#/dashboard';
    SG.render();
  };
  SG.boot = function () {
    SG.DB = SG.loadDB();
    SG.renderSidebar();
    SG.$('#loginForm').addEventListener('submit', function (e) { e.preventDefault(); SG.enterApp(); });
    var logout = SG.$('#logoutBtn');
    if (logout) logout.addEventListener('click', function () {
      try { localStorage.removeItem('scoutgest_auth'); } catch (e) { }
      location.hash = '';
      location.reload();
    });
    window.addEventListener('hashchange', SG.render);
    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); SG.openSearch(); }
      if (e.key === 'Escape') { SG.closeSearch(); SG.closeModal(); SG.closeMenus(); var sb = SG.$('#sidebar'); if (sb) sb.classList.remove('open'); }
    });
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-action]');
      if (!a) return;
      var act = a.getAttribute('data-action');
      if (act === 'close-modal') { SG.closeModal(); return; }
      if (act === 'close-search') { SG.closeSearch(); return; }
      if (act === 'open-search') { SG.openSearch(); return; }
      if (act === 'open-notifications') {
        SG.openModal('Notifiche', SG.renderNotifPanel(), '', true);
        return;
      }
      if (act === 'open-profile') {
        var s = SG.DB.settings.profilo;
        SG.openModal('Profilo', '<div class="panel-body">' +
          '<div class="mini-row">' + SG.avatar(s.nome, 'lg') + '<div><b style="font-size:1.1em">' + SG.esc(s.nome) + '</b><div class="muted">' + SG.esc(s.ruolo) + '</div><div class="muted" style="font-size:.9em">' + SG.esc(s.email) + '</div></div></div>' +
          '<div class="divider"></div><div class="chiprow"><a class="btn ghost" href="#/settings">Impostazioni</a><button class="btn ghost" data-action="logout">Esci</button></div></div>', '');
        return;
      }
      if (act === 'toggle-sidebar') { var sb = SG.$('#sidebar'); if (sb) sb.classList.toggle('open'); return; }
      if (act === 'toggle-menu') { SG.toggleMenu(a.getAttribute('data-menu')); return; }
      if (act === 'mark-all-read') {
        SG.DB.notifications.forEach(function (n) { n.read = true; });
        SG.saveDB(); SG.render(); return;
      }
      if (act === 'read-notif') {
        var n = SG.byId(SG.DB.notifications, a.getAttribute('data-id'));
        if (n) { n.read = true; SG.saveDB(); SG.render(); }
        return;
      }
      if (act === 'notif-filter') { SG.state.notifFilter = a.getAttribute('data-cat'); SG.render(); return; }
      if (act === 'logout') {
        try { localStorage.removeItem('scoutgest_auth'); } catch (e) { }
        location.hash = ''; location.reload(); return;
      }
      if (act === 'reset-demo') {
        if (confirm('Ripristinare i dati demo? Le modifiche locali andranno perse.')) SG.resetDB();
        return;
      }
      if (act === 'export-players') { SG.exportPlayers(); return; }
      if (act === 'export-reports') { SG.exportReports(); return; }
      if (act === 'export-shortlist') { SG.exportShortlist(); return; }
      if (act === 'print-report') { SG.printReport(a.getAttribute('data-id')); return; }
      if (act === 'open-search') { SG.openSearch(); return; }
      if (SG.handleAction) SG.handleAction(act, a);
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.dropdown') && !e.target.closest('[data-action="toggle-menu"]')) {
        SG.$$('.dropdown').forEach(function (d) { d.hidden = true; });
      }
    });
    if (SG.isAuthed()) SG.enterApp(); else SG.showLogin();
  };
  document.addEventListener('DOMContentLoaded', SG.boot);
})();
