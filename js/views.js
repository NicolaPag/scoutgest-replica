/* ScoutGest — viste: dashboard, giocatori, profilo, osservazioni, partite, shortlist, report, video, squadre, competizioni, scout, analytics, calendario, impostazioni, confronto */
(function () {
  'use strict';
  var SG = window.SG;
  var $ = SG.$, $$ = SG.$$, esc = SG.esc, icon = SG.icon;

  function pageHead(kicker, title, lede, actions) {
    return '<div class="page-head"><div class="ph-main"><p class="kicker">' + esc(kicker) + '</p><h1>' + esc(title) + '</h1>' +
      (lede ? '<p class="lede">' + lede + '</p>' : '') + '</div>' +
      (actions ? '<div class="page-actions">' + actions + '</div>' : '') + '</div>';
  }
  function btn(label, action, cls, attrs) {
    return '<button class="btn ' + (cls || '') + '" data-action="' + action + '" ' + (attrs || '') + '>' + label + '</button>';
  }
  function btnIcon(ic, label, action, cls, attrs) {
    return '<button class="btn ' + (cls || '') + '" data-action="' + action + '" ' + (attrs || '') + '>' + icon(ic) + ' ' + label + '</button>';
  }
  function tabLink(view, tab, label, active) {
    return '<a class="tab ' + (active ? 'active' : '') + '" href="#/' + view + (tab ? '/' + tab : '') + '">' + esc(label) + '</a>';
  }

  /* ============ DASHBOARD ============ */
  SG.routes.dashboard = function () {
    var db = SG.DB;
    var monitored = db.players.length;
    var periodReports = db.reports.filter(function (r) { return r.data >= '2026-10-01'; }).length;
    var toObserve = db.players.filter(function (p) { return p.stato === 'Da osservare' || p.stato === 'Segnalato'; }).length;
    var pending = db.reports.filter(function (r) { return r.stato === 'In revisione' || r.stato === 'Bozza'; }).length;
    var upcoming = db.matches.filter(function (m) { return m.stato !== 'Completata'; }).sort(function (a, b) { return a.data.localeCompare(b.data); }).slice(0, 4);
    var openTasks = db.tasks.filter(function (t) { return t.stato === 'Aperto'; }).slice(0, 4);
    var toReeval = db.players.filter(function (p) { return p.rivalutazione && p.rivalutazione <= '2026-12-31'; }).slice(0, 4);

    var activity = [];
    db.observations.slice(-3).forEach(function (o) { activity.push({ d: o.data, t: 'Osservazione', txt: 'Osservazione su ' + SG.playerName(SG.player(o.giocatore)) + ' (' + o.tipo + ')' }); });
    db.reports.slice(-2).forEach(function (r) { activity.push({ d: r.data, t: 'Report', txt: 'Report ' + r.stato.toLowerCase() + ' per ' + SG.playerName(SG.player(r.giocatore)) }); });
    db.shortlist.slice(-2).forEach(function (s) { activity.push({ d: s.createdAt, t: 'Shortlist', txt: SG.playerName(SG.player(s.giocatore)) + ' → ' + s.stato }); });
    activity.sort(function (a, b) { return b.d.localeCompare(a.d); });

    return '<div class="page">' +
      pageHead('Dashboard', 'Buongiorno, Marco', 'Il tuo lavoro di oggi: incarichi, partite, report da chiudere e giocatori da rivalutare.', btnIcon('plus', 'Nuovo', 'open-new-menu', 'btn', 'aria-label="Nuovo"')) +
      '<div class="kpi-grid">' +
        SG.kpi('Giocatori monitorati', monitored, 'nel database', 'players') +
        SG.kpi('Report del periodo', periodReports, 'ultimi 60 giorni', 'note') +
        SG.kpi('Giocatori da osservare', toObserve, 'in attesa di osservazione', 'eye', 'warn') +
        SG.kpi('Report in sospeso', pending, 'bozze e revisioni', 'clock', 'bad') +
      '</div>' +
      '<div class="split">' +
        '<div>' +
          '<div class="panel"><div class="panel-head"><h2>Prossime partite</h2><span class="spacer"></span><a class="link" href="#/calendar">Calendario</a></div>' +
            '<div class="table-wrap"><table><thead><tr><th>Data</th><th>Partita</th><th>Competizione</th><th>Scout</th><th>Target</th><th></th></tr></thead><tbody>' +
            upcoming.map(function (m) {
              return '<tr><td>' + SG.fmtDate(m.data) + '<span class="sub">' + esc(m.ora) + '</span></td>' +
                '<td class="name-cell">' + esc(SG.teamName(m.casa)) + ' – ' + esc(SG.teamName(m.trasferta)) + '</td>' +
                '<td>' + esc(SG.compName(m.competizione)) + '</td>' +
                '<td>' + esc(m.scouts.map(function (s) { return SG.scoutName(s); }).join(', ')) + '</td>' +
                '<td>' + m.target.length + '</td>' +
                '<td><a class="link" href="#/match/' + m.id + '">Apri</a></td></tr>';
            }).join('') +
            '</tbody></table></div></div>' +
          '<div class="panel"><div class="panel-head"><h2>I miei incarichi</h2><span class="spacer"></span><a class="link" href="#/scouts">Tutti</a></div>' +
            '<div class="table-wrap"><table><thead><tr><th>Giocatore</th><th>Obiettivo</th><th>Priorità</th><th>Scadenza</th><th>Stato</th></tr></thead><tbody>' +
            openTasks.map(function (t) {
              return '<tr><td class="name-cell">' + esc(SG.playerName(SG.player(t.giocatore))) + '</td><td>' + esc(t.obiettivo) + '</td>' +
                '<td>' + SG.badgePriorita(t.priorita) + '</td>' +
                '<td>' + SG.fmtDate(t.scadenza) + '</td><td><span class="badge">' + esc(t.stato) + '</span></td></tr>';
            }).join('') +
            '</tbody></table></div></div>' +
          '<div class="panel"><div class="panel-head"><h2>Attività recente</h2></div><ul class="timeline">' +
            activity.slice(0, 7).map(function (a) {
              return '<li><span class="tl-dot"></span><div><b>' + esc(a.t) + '</b><span>' + esc(a.txt) + '</span></div><span class="tl-date">' + SG.fmtDate(a.d) + '</span></li>';
            }).join('') +
          '</ul></div>' +
        '</div>' +
        '<div>' +
          '<div class="panel"><div class="panel-head"><h2>Giocatori da rivalutare</h2></div><div class="panel-body">' +
            (toReeval.length ? toReeval.map(function (p) {
              return '<a class="mini-row" href="#/player/' + p.id + '">' + SG.avatarOf(p, 'sm') + '<div><b>' + esc(SG.playerName(p)) + '</b><span>' + esc(p.sottoruolo) + ' · ' + esc(SG.teamName(p.club)) + '</span></div><span class="badge">' + SG.fmtScore(SG.overall(p)) + '</span></a>';
            }).join('') : '<p class="muted">Nessuna rivalutazione in scadenza.</p>') +
          '</div></div>' +
          '<div class="panel"><div class="panel-head"><h2>Azioni rapide</h2></div><div class="panel-body quick-actions">' +
            '<a class="quick" href="#/newplayer">' + icon('plus') + '<span>Nuovo giocatore</span></a>' +
            '<a class="quick" href="#/observations">' + icon('eye') + '<span>Nuova osservazione</span></a>' +
            '<a class="quick" href="#/reports">' + icon('note') + '<span>Nuovo report</span></a>' +
            '<a class="quick" href="#/matches">' + icon('match') + '<span>Aggiungi partita</span></a>' +
            '<button class="quick" data-action="quick-obs">' + icon('eye') + '<span>Quick observation</span></button>' +
          '</div></div>' +
          '<div class="panel"><div class="panel-head"><h2>Notifiche</h2><span class="spacer"></span><a class="link" href="#/notifications">Tutte</a></div><div class="panel-body">' +
            db.notifications.slice(0, 4).map(function (n) {
              return '<div class="notif-mini ' + (n.read ? 'read' : '') + '"><b>' + esc(n.title) + '</b><span>' + esc(n.text) + '</span><small>' + SG.fmtDate(n.date) + '</small></div>';
            }).join('') +
          '</div></div>' +
        '</div>' +
      '</div>' +
    '</div>';
  };

  /* ============ GIOCATORI ============ */
  SG.routes.players = function () {
    var f = SG.state.filters.players;
    var view = SG.state.playersView;
    var list = SG.DB.players.slice();
    list = list.filter(function (p) {
      if (f.q && (SG.playerName(p) + ' ' + SG.teamName(p.club) + ' ' + p.sottoruolo).toLowerCase().indexOf(f.q.toLowerCase()) < 0) return false;
      if (f.ruolo && p.ruolo !== f.ruolo) return false;
      if (f.sottoruolo && p.sottoruolo !== f.sottoruolo) return false;
      if (f.club && p.club !== f.club) return false;
      if (f.camp && p.campionato !== f.camp) return false;
      if (f.piede && p.piede !== f.piede) return false;
      if (f.scout && p.scout !== f.scout) return false;
      if (f.stato && p.stato !== f.stato) return false;
      if (f.priorita && p.priorita !== f.priorita) return false;
      if (f.etaMin && SG.age(p) < +f.etaMin) return false;
      if (f.etaMax && SG.age(p) > +f.etaMax) return false;
      if (f.ovrMin && SG.overall(p) < +f.ovrMin) return false;
      if (f.potMin && p.potenziale < +f.potMin) return false;
      return true;
    });
    list.sort(function (a, b) { return SG.overall(b) - SG.overall(a); });

    var filtersHtml = SG.state.filtersOpen ? '<div class="filters">' +
      '<div class="field"><label>Cerca</label><input type="text" data-filter="q" value="' + esc(f.q || '') + '" placeholder="Nome, club, ruolo..."></div>' +
      '<div class="field"><label>Ruolo</label><select data-filter="ruolo">' + SG.selectOpts(SG.RUOLI, f.ruolo, 'Tutti') + '</select></div>' +
      '<div class="field"><label>Sottoruolo</label><select data-filter="sottoruolo">' + SG.selectOpts([].concat.apply([], SG.RUOLI.map(function (r) { return SG.SOTTORUOLI[r]; })), f.sottoruolo, 'Tutti') + '</select></div>' +
      '<div class="field"><label>Club</label><select data-filter="club">' + SG.selectOpts(SG.DB.teams.map(function (t) { return { value: t.id, label: t.nome }; }), f.club, 'Tutti') + '</select></div>' +
      '<div class="field"><label>Competizione</label><select data-filter="camp">' + SG.selectOpts(SG.DB.competitions.map(function (c) { return { value: c.id, label: c.nome }; }), f.camp, 'Tutte') + '</select></div>' +
      '<div class="field"><label>Piede</label><select data-filter="piede">' + SG.selectOpts(['Destro', 'Sinistro', 'Ambidestro'], f.piede, 'Tutti') + '</select></div>' +
      '<div class="field"><label>Scout</label><select data-filter="scout">' + SG.selectOpts(SG.DB.scouts.map(function (s) { return { value: s.id, label: s.nome }; }), f.scout, 'Tutti') + '</select></div>' +
      '<div class="field"><label>Stato</label><select data-filter="stato">' + SG.selectOpts(SG.STATI, f.stato, 'Tutti') + '</select></div>' +
      '<div class="field"><label>Priorità</label><select data-filter="priorita">' + SG.selectOpts(SG.PRIORITA, f.priorita, 'Tutte') + '</select></div>' +
      '<div class="field"><label>Età min</label><input type="number" data-filter="etaMin" value="' + esc(f.etaMin || '') + '" placeholder="16"></div>' +
      '<div class="field"><label>Età max</label><input type="number" data-filter="etaMax" value="' + esc(f.etaMax || '') + '" placeholder="35"></div>' +
      '<div class="field"><label>Valutazione min</label><input type="number" step="0.1" data-filter="ovrMin" value="' + esc(f.ovrMin || '') + '" placeholder="6.0"></div>' +
      '</div>' : '';

    var body = '';
    if (view === 'table') {
      body = '<div class="table-wrap"><table><thead><tr><th style="width:34px"><input type="checkbox" id="selAll" aria-label="Seleziona tutti"></th><th>Giocatore</th><th>Età</th><th>Club</th><th>Ruolo</th><th>Piede</th><th>Scout</th><th>Ultima oss.</th><th>Valutazione</th><th>Potenziale</th><th>Stato</th><th>Priorità</th></tr></thead><tbody>' +
        list.map(function (p) {
          var last = SG.lastObs(p.id);
          var sel = SG.state.compare.indexOf(p.id) > -1;
          return '<tr class="clickable" data-row="player" data-id="' + p.id + '">' +
            '<td><input type="checkbox" data-action="compare-toggle" data-id="' + p.id + '"' + (sel ? ' checked' : '') + ' aria-label="Seleziona"></td>' +
            '<td>' + SG.playerCell(p) + '</td>' +
            '<td>' + SG.age(p) + '</td>' +
            '<td>' + esc(SG.teamName(p.club)) + '</td>' +
            '<td>' + SG.roleTag(p) + '</td>' +
            '<td>' + esc(p.piede) + '</td>' +
            '<td>' + esc(SG.scoutName(p.scout)) + '</td>' +
            '<td>' + (last ? SG.fmtDate(last.data) : '—') + '</td>' +
            '<td>' + SG.scoreBadge(SG.overall(p)) + '</td>' +
            '<td>' + SG.fmtScore(p.potenziale) + '</td>' +
            '<td>' + SG.badgeStato(p.stato) + '</td>' +
            '<td>' + SG.badgePriorita(p.priorita) + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    } else if (view === 'cards') {
      body = '<div class="cards-grid">' + list.map(function (p) {
        return '<a class="pcard" href="#/player/' + p.id + '">' +
          '<div class="pcard-top">' + SG.avatarOf(p, 'sm') + '<div><b>' + esc(SG.playerName(p)) + '</b><span>' + esc(p.sottoruolo) + ' · ' + SG.age(p) + ' anni</span></div><span class="score">' + SG.fmtScore(SG.overall(p)) + '</span></div>' +
          '<div class="pcard-meta">' + esc(SG.teamName(p.club)) + ' · ' + esc(SG.compName(p.campionato)) + '</div>' +
          '<div class="pcard-tags">' + SG.badgeStato(p.stato) + SG.badgePriorita(p.priorita) + '</div>' +
        '</a>';
      }).join('') + '</div>';
    } else {
      body = '<div class="panel-body">' + list.map(function (p) {
        return '<a class="list-row" href="#/player/' + p.id + '">' + SG.avatarOf(p, 'sm') +
          '<div class="list-main"><b>' + esc(SG.playerName(p)) + '</b><span>' + esc(p.sottoruolo) + ' · ' + esc(SG.teamName(p.club)) + ' · ' + SG.age(p) + ' anni</span></div>' +
          SG.badgeStato(p.stato) +
          '<span class="score">' + SG.fmtScore(SG.overall(p)) + '</span></a>';
      }).join('') + '</div>';
    }

    return '<div class="page">' +
      pageHead('Database', 'Giocatori', 'La base dati completa: profili, valutazioni, osservazioni e stato scouting.', btnIcon('plus', 'Nuovo giocatore', 'new-player') + '<button class="btn ghost" data-action="export-players">' + icon('external') + ' Esporta</button>') +
      '<div class="panel">' +
        '<div class="toolbar">' +
          '<button class="btn ghost" data-action="toggle-filters">' + icon('filter') + ' Filtri</button>' +
          '<div class="view-toggle">' +
            '<button class="' + (view === 'table' ? 'active' : '') + '" data-action="players-view" data-view="table">Tabella</button>' +
            '<button class="' + (view === 'cards' ? 'active' : '') + '" data-action="players-view" data-view="cards">Card</button>' +
            '<button class="' + (view === 'list' ? 'active' : '') + '" data-action="players-view" data-view="list">Lista</button>' +
          '</div>' +
          '<span class="spacer"></span><span class="muted">' + list.length + ' risultati</span>' +
        '</div>' +
        (SG.state.compare.length ? '<div class="bulkbar"><b>' + SG.state.compare.length + ' selezionati</b><span class="spacer"></span><button class="btn" data-action="compare-go">Confronta</button><button class="btn ghost" data-action="compare-clear">Annulla</button></div>' : '') +
        filtersHtml +
        body +
      '</div>' +
    '</div>';
  };
  /* SG.age è definita in core.js */

  SG.routes.newplayer = function () {
    return '<div class="page">' + pageHead('Nuovo', 'Nuovo giocatore', 'Inserisci il profilo con il wizard guidato.') +
      '<div class="panel"><div class="panel-body">' +
      '<p>Il wizard si apre in una finestra dedicata. Se non si apre, clicca il pulsante qui sotto.</p>' +
      '<button class="btn" data-action="new-player">Apri wizard nuovo giocatore</button></div></div></div>';
  };

  /* ============ PROFILO GIOCATORE ============ */
  SG.routes.player = function (id, tab) {
    var p = SG.player(id);
    if (!p) return '<div class="page">' + SG.emptyState('Giocatore non trovato.', 'players') + '</div>';
    tab = tab || 'overview';
    var areas = SG.areasFor(p);
    var obs = SG.DB.observations.filter(function (o) { return o.giocatore === id; });
    var reps = SG.DB.reports.filter(function (r) { return r.giocatore === id; });
    var clips = SG.DB.clips.filter(function (c) { return c.giocatore === id; });
    var sl = SG.DB.shortlist.filter(function (s) { return s.giocatore === id; })[0];

    var tabs = [['overview', 'Overview'], ['reports', 'Report'], ['ratings', 'Valutazioni'], ['video', 'Video'], ['storico', 'Storico'], ['note', 'Note']];
    var tabsHtml = '<div class="tabs">' + tabs.map(function (t) {
      return '<a class="tab ' + (tab === t[0] ? 'active' : '') + '" href="#/player/' + id + '/' + t[0] + '">' + esc(t[1]) + '</a>';
    }).join('') + '</div>';

    var tabBody = '';
    if (tab === 'overview') {
      var lastRep = reps[reps.length - 1];
      tabBody = '<div class="split">' +
        '<div>' +
          '<div class="panel"><div class="panel-head"><h2>Informazioni</h2></div><div class="panel-body info-grid">' +
            SG.info('Nascita', p.nascita ? SG.fmtDate(p.nascita) : '—') +
            SG.info('Età', SG.age(p) + ' anni') +
            SG.info('Nazionalità', p.nazionalita + (p.secondaNazionalita ? ' / ' + p.secondaNazionalita : '')) +
            SG.info('Club', SG.teamName(p.club)) +
            SG.info('Competizione', SG.compName(p.campionato)) +
            SG.info('Ruolo', p.ruolo + ' · ' + p.sottoruolo) +
            SG.info('Piede', p.piede) +
            SG.info('Altezza', p.altezza + ' cm') +
            SG.info('Peso', p.peso ? p.peso + ' kg' : '—') +
            SG.info('Scout', SG.scoutName(p.scout)) +
            SG.info('Scoperto il', SG.fmtDate(p.dataScoperta)) +
            SG.info('Stato', p.stato) +
          '</div></div>' +
          '<div class="panel"><div class="panel-head"><h2>Ultimo report</h2><span class="spacer"></span>' + (lastRep ? '<a class="link" href="#/report/' + lastRep.id + '">Apri</a>' : '') + '</div><div class="panel-body">' +
            (lastRep ? '<div class="report-summary"><div class="rs-head"><b>' + esc(SG.scoutName(lastRep.scout)) + '</b><span>' + SG.fmtDate(lastRep.data) + ' · ' + esc(lastRep.stato) + '</span></div><p>' + esc(lastRep.giudizio) + '</p><div class="rs-meta"><span class="badge">' + esc(lastRep.raccomandazione) + '</span><span class="badge">Voto ' + SG.fmtScore(lastRep.valutazione) + '</span></div></div>' : '<p class="muted">Nessun report ancora.</p>') +
          '</div></div>' +
          '<div class="panel"><div class="panel-head"><h2>Punti di forza</h2></div><div class="panel-body"><p>' + esc(p.puntiForza || '—') + '</p></div></div>' +
          '<div class="panel"><div class="panel-head"><h2>Aree di miglioramento</h2></div><div class="panel-body"><p>' + esc(p.areeMiglioramento || '—') + '</p></div></div>' +
        '</div>' +
        '<div>' +
          '<div class="panel"><div class="panel-head"><h2>Valutazione</h2></div><div class="panel-body"><div class="rating-hero">' +
            '<div class="rating-big">' + SG.fmtScore(SG.overall(p)) + '</div><div><b>Valutazione complessiva</b><span>Potenziale ' + SG.fmtScore(p.potenziale) + '</span></div></div>' +
            '<div class="area-bars">' + Object.keys(areas).map(function (k) {
              var v = SG.areaScore(p, k);
              return '<div class="abar"><span>' + esc(areas[k].label) + '</span><div class="bar-track"><div class="bar-fill" style="width:' + ((v || 0) * 10) + '%"></div></div><b>' + (v ? SG.fmtScore(v) : '—') + '</b></div>';
            }).join('') + '</div>' +
          '</div></div>' +
          '<div class="panel"><div class="panel-head"><h2>Radar</h2></div><div class="panel-body">' + SG.radar(p) + '</div></div>' +
          '<div class="panel"><div class="panel-head"><h2>Ultime osservazioni</h2><span class="spacer"></span><a class="link" href="#/observations">Tutte</a></div><div class="panel-body">' +
            (obs.length ? obs.slice(-3).reverse().map(function (o) {
              return '<div class="obs-mini"><div><b>' + SG.fmtDate(o.data) + '</b><span>' + esc(o.tipo) + ' · ' + esc(o.giudizio) + '</span></div><span class="score">' + SG.fmtScore(o.valutazione) + '</span></div>';
            }).join('') : '<p class="muted">Nessuna osservazione.</p>') +
          '</div></div>' +
          '<div class="panel"><div class="panel-head"><h2>Prossima attività</h2></div><div class="panel-body">' +
            (p.rivalutazione ? '<p><b>Rivalutazione:</b> ' + SG.fmtDate(p.rivalutazione) + '</p>' : '<p class="muted">Nessuna attività programmata.</p>') +
            (sl ? '<p><b>Shortlist:</b> ' + esc(sl.stato) + ' · priorità ' + esc(sl.priorita) + '</p>' : '') +
          '</div></div>' +
        '</div>' +
      '</div>';
    } else if (tab === 'reports') {
      tabBody = '<div class="panel"><div class="table-wrap"><table><thead><tr><th>Data</th><th>Scout</th><th>Partita</th><th>Valutazione</th><th>Stato</th><th></th></tr></thead><tbody>' +
        (reps.length ? reps.map(function (r) {
          return '<tr><td>' + SG.fmtDate(r.data) + '</td><td>' + esc(SG.scoutName(r.scout)) + '</td><td>' + (r.partita ? esc(SG.matchLabel(r.partita)) : '—') + '</td><td>' + SG.scoreBadge(r.valutazione) + '</td><td>' + SG.badgeReport(r.stato) + '</td><td><a class="link" href="#/report/' + r.id + '">Apri</a></td></tr>';
        }).join('') : '<tr><td colspan="6" class="muted">Nessun report.</td></tr>') +
        '</tbody></table></div></div>';
    } else if (tab === 'ratings') {
      tabBody = '<div class="split"><div class="panel"><div class="panel-head"><h2>Valutazioni per area</h2></div><div class="panel-body">' +
        Object.keys(areas).map(function (k) {
          var area = areas[k];
          var v = SG.areaScore(p, k);
          return '<div class="area-block"><div class="area-head"><h3>' + esc(area.label) + '</h3><span class="score">' + (v ? SG.fmtScore(v) : '—') + '</span></div>' +
            area.items.map(function (it) {
              var val = p.parametri ? SG.param(p, it) : null;
              return '<div class="param-row"><span>' + esc(it) + '</span><div class="bar-track"><div class="bar-fill" style="width:' + ((val || 0) * 10) + '%"></div></div><b>' + (val ? val : '—') + '</b></div>';
            }).join('') + '</div>';
        }).join('') +
      '</div></div><div class="panel"><div class="panel-head"><h2>Radar</h2></div><div class="panel-body">' + SG.radar(p) + '</div></div></div>';
    } else if (tab === 'video') {
      tabBody = '<div class="panel"><div class="panel-head"><h2>Clip e video</h2></div><div class="panel-body">' +
        (clips.length ? clips.map(function (c) {
          return '<div class="clip-row"><div class="clip-thumb">' + icon('play') + '</div><div><b>' + esc(c.titolo) + '</b><span>' + esc(c.tipo) + ' · ' + esc(c.categoria) + ' · ' + esc(c.timestamp) + '</span><p>' + esc(c.nota) + '</p></div></div>';
        }).join('') : '<p class="muted">Nessuna clip associata.</p>') +
      '</div></div>';
    } else if (tab === 'storico') {
      var events = [];
      obs.forEach(function (o) { events.push({ d: o.data, t: 'Osservazione', txt: o.tipo + ' · ' + o.giudizio, badge: SG.fmtScore(o.valutazione) }); });
      reps.forEach(function (r) { events.push({ d: r.data, t: 'Report', txt: r.stato, badge: SG.fmtScore(r.valutazione) }); });
      if (sl) events.push({ d: sl.createdAt, t: 'Shortlist', txt: sl.stato, badge: '' });
      events.push({ d: p.createdAt, t: 'Inserimento', txt: 'Giocatore aggiunto al database', badge: '' });
      events.sort(function (a, b) { return b.d.localeCompare(a.d); });
      tabBody = '<div class="panel"><div class="panel-head"><h2>Player Timeline</h2></div><ul class="timeline">' +
        events.map(function (e) {
          return '<li><span class="tl-dot"></span><div><b>' + esc(e.t) + '</b><span>' + esc(e.txt) + '</span></div><span class="tl-date">' + SG.fmtDate(e.d) + '</span>' + (e.badge ? '<span class="badge">' + esc(e.badge) + '</span>' : '') + '</li>';
        }).join('') + '</ul></div>';
    } else if (tab === 'note') {
      tabBody = '<div class="panel"><div class="panel-head"><h2>Note interne</h2></div><div class="panel-body">' +
        '<div class="note-box">' + esc(p.note || 'Nessuna nota.') + '</div>' +
        '<div class="chiprow" style="margin-top:12px">' + (p.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div>' +
      '</div></div>';
    }

    return '<div class="page">' +
      '<div class="profile-head">' +
        '<div class="ph-avatar">' + SG.avatarOf(p, 'lg') + '</div>' +
        '<div class="ph-main"><h1>' + esc(SG.playerName(p)) + '</h1><div class="ph-meta">' + esc(p.ruolo) + ' · ' + esc(p.sottoruolo) + ' · ' + SG.age(p) + ' anni · ' + esc(SG.teamName(p.club)) + '</div>' +
          '<div class="ph-tags">' + SG.badgeStato(p.stato) + SG.badgePriorita(p.priorita) + '</div></div>' +
        '<div class="ph-actions">' +
          '<button class="btn ghost" data-action="new-observation" data-id="' + p.id + '">Nuova osservazione</button>' +
          '<button class="btn ghost" data-action="new-report" data-id="' + p.id + '">Nuovo report</button>' +
          '<button class="btn ghost" data-action="toggle-shortlist" data-id="' + p.id + '">' + (sl ? 'In shortlist' : 'Shortlist') + '</button>' +
          '<button class="btn ghost" data-action="compare-add" data-id="' + p.id + '">Confronta</button>' +
          '<button class="btn" data-action="edit-player" data-id="' + p.id + '">Modifica</button>' +
        '</div>' +
      '</div>' +
      tabsHtml + tabBody +
    '</div>';
  };

  /* ============ OSSERVAZIONI ============ */
  SG.routes.observations = function () {
    var f = SG.state.filters.observations;
    var list = SG.DB.observations.slice().filter(function (o) {
      if (f.q && (SG.playerName(SG.player(o.giocatore)) + ' ' + o.note).toLowerCase().indexOf(f.q.toLowerCase()) < 0) return false;
      if (f.scout && o.scout !== f.scout) return false;
      if (f.tipo && o.tipo !== f.tipo) return false;
      if (f.stato && o.stato !== f.stato) return false;
      if (f.giocatore && o.giocatore !== f.giocatore) return false;
      return true;
    }).sort(function (a, b) { return b.data.localeCompare(a.data); });

    return '<div class="page">' +
      pageHead('Osservazioni', 'Osservazioni', 'Osservazioni live e video, con valutazione rapida e collegamento al report.', btnIcon('plus', 'Nuova osservazione', 'new-observation', 'btn')) +
      '<div class="panel">' +
        '<div class="toolbar">' +
          '<button class="btn ghost" data-action="toggle-filters">' + icon('filter') + ' Filtri</button>' +
          '<span class="spacer"></span><span class="muted">' + list.length + ' osservazioni</span>' +
        '</div>' +
        (SG.state.filtersOpen ? '<div class="filters">' +
          '<div class="field"><label>Cerca</label><input type="text" data-filter="q" value="' + esc(f.q || '') + '"></div>' +
          '<div class="field"><label>Giocatore</label><select data-filter="giocatore">' + SG.selectOpts(SG.playerOptions(), f.giocatore, 'Tutti') + '</select></div>' +
          '<div class="field"><label>Scout</label><select data-filter="scout">' + SG.selectOpts(SG.DB.scouts.map(function (s) { return { value: s.id, label: s.nome }; }), f.scout, 'Tutti') + '</select></div>' +
          '<div class="field"><label>Tipo</label><select data-filter="tipo">' + SG.selectOpts(['Live', 'Video'], f.tipo, 'Tutti') + '</select></div>' +
          '<div class="field"><label>Stato</label><select data-filter="stato">' + SG.selectOpts(['Bozza', 'Completata'], f.stato, 'Tutti') + '</select></div>' +
        '</div>' : '') +
        '<div class="table-wrap"><table><thead><tr><th>Giocatore</th><th>Data</th><th>Partita</th><th>Scout</th><th>Tipo</th><th>Stato</th><th>Valutazione</th><th></th></tr></thead><tbody>' +
          (list.length ? list.map(function (o) {
            var p = SG.player(o.giocatore);
            return '<tr><td>' + SG.playerCell(p) + '</td><td>' + SG.fmtDate(o.data) + '</td><td>' + (o.partita ? esc(SG.matchLabel(o.partita)) : '—') + '</td><td>' + esc(SG.scoutName(o.scout)) + '</td><td><span class="badge">' + esc(o.tipo) + '</span></td><td><span class="badge ' + (o.stato === 'Completata' ? 'good' : '') + '">' + esc(o.stato) + '</span></td><td>' + SG.scoreBadge(o.valutazione) + '</td><td><button class="link" data-action="open-observation" data-id="' + o.id + '">Apri</button></td></tr>';
          }).join('') : '<tr><td colspan="8" class="muted">Nessuna osservazione.</td></tr>') +
        '</tbody></table></div>' +
      '</div>' +
    '</div>';
  };

  /* ============ PARTITE ============ */
  SG.routes.matches = function () {
    var f = SG.state.filters.matches;
    var list = SG.DB.matches.slice().filter(function (m) {
      if (f.q && (SG.matchLabel(m.id) + ' ' + SG.compName(m.competizione)).toLowerCase().indexOf(f.q.toLowerCase()) < 0) return false;
      if (f.scout && m.scouts.indexOf(f.scout) < 0) return false;
      if (f.stato && m.stato !== f.stato) return false;
      if (f.comp && m.competizione !== f.comp) return false;
      return true;
    }).sort(function (a, b) { return a.data.localeCompare(b.data); });

    return '<div class="page">' +
      pageHead('Partite', 'Partite', 'Calendario scouting, incarichi, target e osservazioni collegate.', btnIcon('plus', 'Nuova partita', 'new-match', 'btn')) +
      '<div class="panel">' +
        '<div class="toolbar">' +
          '<button class="btn ghost" data-action="toggle-filters">' + icon('filter') + ' Filtri</button>' +
          '<a class="btn ghost" href="#/calendar">' + icon('calendar') + ' Calendario</a>' +
          '<span class="spacer"></span><span class="muted">' + list.length + ' partite</span>' +
        '</div>' +
        (SG.state.filtersOpen ? '<div class="filters">' +
          '<div class="field"><label>Cerca</label><input type="text" data-filter="q" value="' + esc(f.q || '') + '"></div>' +
          '<div class="field"><label>Scout</label><select data-filter="scout">' + SG.selectOpts(SG.DB.scouts.map(function (s) { return { value: s.id, label: s.nome }; }), f.scout, 'Tutti') + '</select></div>' +
          '<div class="field"><label>Competizione</label><select data-filter="comp">' + SG.selectOpts(SG.DB.competitions.map(function (c) { return { value: c.id, label: c.nome }; }), f.comp, 'Tutte') + '</select></div>' +
          '<div class="field"><label>Stato</label><select data-filter="stato">' + SG.selectOpts(['Programmata', 'Completata'], f.stato, 'Tutti') + '</select></div>' +
        '</div>' : '') +
        '<div class="table-wrap"><table><thead><tr><th>Data</th><th>Partita</th><th>Competizione</th><th>Campo</th><th>Scout</th><th>Target</th><th>Stato</th><th></th></tr></thead><tbody>' +
          (list.length ? list.map(function (m) {
            return '<tr><td>' + SG.fmtDate(m.data) + '<span class="sub">' + esc(m.ora) + '</span></td>' +
              '<td class="name-cell">' + esc(SG.teamName(m.casa)) + ' – ' + esc(SG.teamName(m.trasferta)) + (m.risultato ? '<span class="sub">' + esc(m.risultato) + '</span>' : '') + '</td>' +
              '<td>' + esc(SG.compName(m.competizione)) + '</td>' +
              '<td>' + esc(m.campo) + '</td>' +
              '<td>' + esc(m.scouts.map(function (s) { return SG.scoutName(s); }).join(', ')) + '</td>' +
              '<td>' + m.target.length + '</td>' +
              '<td><span class="badge ' + (m.stato === 'Completata' ? 'good' : '') + '">' + esc(m.stato) + '</span></td>' +
              '<td><a class="link" href="#/match/' + m.id + '">Apri</a></td></tr>';
          }).join('') : '<tr><td colspan="8" class="muted">Nessuna partita.</td></tr>') +
        '</tbody></table></div>' +
      '</div>' +
    '</div>';
  };

  SG.routes.match = function (id) {
    var m = SG.byId(SG.DB.matches, id);
    if (!m) return '<div class="page">' + SG.emptyState('Partita non trovata.', 'match') + '</div>';
    var obs = SG.DB.observations.filter(function (o) { return o.partita === id; });
    return '<div class="page">' +
      pageHead('Partita', SG.teamName(m.casa) + ' – ' + SG.teamName(m.trasferta), SG.compName(m.competizione) + ' · ' + SG.fmtDate(m.data) + ' ' + m.ora + ' · ' + m.campo, '<button class="btn ghost" data-action="new-observation" data-match="' + m.id + '">Nuova osservazione</button>') +
      '<div class="split">' +
        '<div><div class="panel"><div class="panel-head"><h2>Dettaglio</h2></div><div class="panel-body info-grid">' +
          SG.info('Data', SG.fmtDate(m.data)) + SG.info('Ora', m.ora) + SG.info('Competizione', SG.compName(m.competizione)) +
          SG.info('Campo', m.campo) + SG.info('Stato', m.stato) + SG.info('Risultato', m.risultato || '—') +
        '</div></div>' +
        '<div class="panel"><div class="panel-head"><h2>Scout assegnati</h2></div><div class="panel-body">' +
          m.scouts.map(function (s) { var sc = SG.byId(SG.DB.scouts, s); return '<div class="mini-row">' + SG.avatar(sc.nome, 'sm') + '<div><b>' + esc(sc.nome) + '</b><span>' + esc(sc.ruolo) + '</span></div></div>'; }).join('') +
        '</div></div>' +
        '<div class="panel"><div class="panel-head"><h2>Osservazioni collegate</h2></div><div class="panel-body">' +
          (obs.length ? obs.map(function (o) { return '<div class="mini-row"><div><b>' + esc(SG.playerName(SG.player(o.giocatore))) + '</b><span>' + esc(o.tipo) + ' · ' + SG.fmtScore(o.valutazione) + '</span></div></div>'; }).join('') : '<p class="muted">Nessuna osservazione.</p>') +
        '</div></div></div>' +
        '<div><div class="panel"><div class="panel-head"><h2>Target</h2></div><div class="panel-body">' +
          (m.target.length ? m.target.map(function (pid) { var p = SG.player(pid); return '<a class="mini-row" href="#/player/' + p.id + '">' + SG.avatarOf(p, 'sm') + '<div><b>' + esc(SG.playerName(p)) + '</b><span>' + esc(p.sottoruolo) + '</span></div></a>'; }).join('') : '<p class="muted">Nessun target.</p>') +
        '</div></div></div>' +
      '</div>' +
    '</div>';
  };

  /* ============ SHORTLIST ============ */
  SG.routes.shortlist = function () {
    var view = SG.state.shortlistView;
    var items = SG.DB.shortlist.slice();
    var body = '';
    if (view === 'kanban') {
      body = '<div class="kanban">' + SG.KANBAN_COLS.map(function (col) {
        var colItems = items.filter(function (s) { return s.stato === col; });
        return '<div class="kcol"><div class="kcol-head"><h3>' + esc(col) + '</h3><span class="badge">' + colItems.length + '</span></div>' +
          colItems.map(function (s) {
            var p = SG.player(s.giocatore);
            return '<div class="kcard" data-shortlist="' + s.id + '"><div class="kcard-head">' + SG.avatarOf(p, 'sm') + '<div><b>' + esc(SG.playerName(p)) + '</b><span>' + esc(p.sottoruolo) + ' · ' + SG.age(p) + ' anni</span></div><span class="score">' + SG.fmtScore(SG.overall(p)) + '</span></div>' +
              '<div class="kcard-meta">' + esc(SG.teamName(p.club)) + '</div>' +
              '<div class="kcard-foot">' + SG.badgePriorita(s.priorita) + '<span class="badge">' + esc(SG.scoutName(s.scout)) + '</span></div></div>';
          }).join('') +
        '</div>';
      }).join('') + '</div>';
    } else {
      body = '<div class="table-wrap"><table><thead><tr><th>Giocatore</th><th>Età</th><th>Club</th><th>Stato</th><th>Priorità</th><th>Scout</th><th>Ultima oss.</th><th>Valutazione</th></tr></thead><tbody>' +
        items.map(function (s) {
          var p = SG.player(s.giocatore);
          return '<tr><td>' + SG.playerCell(p) + '</td><td>' + SG.age(p) + '</td><td>' + esc(SG.teamName(p.club)) + '</td><td>' + SG.badgeStato(s.stato) + '</td><td>' + SG.badgePriorita(s.priorita) + '</td><td>' + esc(SG.scoutName(s.scout)) + '</td><td>' + SG.fmtDate(s.ultimaOsservazione) + '</td><td>' + SG.scoreBadge(SG.overall(p)) + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    }
    return '<div class="page">' +
      pageHead('Shortlist', 'Shortlist', 'Monitoraggio e decisioni sui giocatori più interessanti.', '<button class="btn ghost" data-action="export-shortlist">' + icon('external') + ' Esporta</button>') +
      '<div class="panel"><div class="toolbar">' +
        '<div class="view-toggle"><button class="' + (view === 'kanban' ? 'active' : '') + '" data-action="shortlist-view" data-view="kanban">Kanban</button><button class="' + (view === 'table' ? 'active' : '') + '" data-action="shortlist-view" data-view="table">Tabella</button></div>' +
        '<span class="spacer"></span><span class="muted">' + items.length + ' giocatori</span>' +
      '</div>' + body + '</div>' +
    '</div>';
  };

  /* ============ REPORT ============ */
  SG.routes.reports = function () {
    var f = SG.state.filters.reports;
    var list = SG.DB.reports.slice().filter(function (r) {
      if (f.q && (SG.playerName(SG.player(r.giocatore)) + ' ' + r.giudizio).toLowerCase().indexOf(f.q.toLowerCase()) < 0) return false;
      if (f.scout && r.scout !== f.scout) return false;
      if (f.stato && r.stato !== f.stato) return false;
      return true;
    }).sort(function (a, b) { return b.data.localeCompare(a.data); });

    return '<div class="page">' +
      pageHead('Report', 'Report scouting', 'Bozze, revisioni, approvati ed esportazione PDF.', btnIcon('plus', 'Nuovo report', 'new-report', 'btn')) +
      '<div class="panel">' +
        '<div class="toolbar"><button class="btn ghost" data-action="toggle-filters">' + icon('filter') + ' Filtri</button><span class="spacer"></span><span class="muted">' + list.length + ' report</span></div>' +
        (SG.state.filtersOpen ? '<div class="filters">' +
          '<div class="field"><label>Cerca</label><input type="text" data-filter="q" value="' + esc(f.q || '') + '"></div>' +
          '<div class="field"><label>Scout</label><select data-filter="scout">' + SG.selectOpts(SG.DB.scouts.map(function (s) { return { value: s.id, label: s.nome }; }), f.scout, 'Tutti') + '</select></div>' +
          '<div class="field"><label>Stato</label><select data-filter="stato">' + SG.selectOpts(SG.STATI_REPORT, f.stato, 'Tutti') + '</select></div>' +
        '</div>' : '') +
        '<div class="table-wrap"><table><thead><tr><th>Giocatore</th><th>Data</th><th>Scout</th><th>Partita</th><th>Valutazione</th><th>Stato</th><th>Raccomandazione</th><th></th></tr></thead><tbody>' +
          (list.length ? list.map(function (r) {
            return '<tr><td>' + SG.playerCell(SG.player(r.giocatore)) + '</td><td>' + SG.fmtDate(r.data) + '</td><td>' + esc(SG.scoutName(r.scout)) + '</td><td>' + (r.partita ? esc(SG.matchLabel(r.partita)) : '—') + '</td><td>' + SG.scoreBadge(r.valutazione) + '</td><td>' + SG.badgeReport(r.stato) + '</td><td>' + esc(r.raccomandazione) + '</td><td><a class="link" href="#/report/' + r.id + '">Apri</a></td></tr>';
          }).join('') : '<tr><td colspan="8" class="muted">Nessun report.</td></tr>') +
        '</tbody></table></div>' +
      '</div>' +
    '</div>';
  };

  SG.routes.report = function (id) {
    var r = SG.report(id);
    if (!r) return '<div class="page">' + SG.emptyState('Report non trovato.', 'note') + '</div>';
    var p = SG.player(r.giocatore);
    var sections = [['profilo', 'Profilo'], ['contesto', 'Contesto'], ['descrizione', 'Descrizione generale'], ['tecnica', 'Analisi tecnica'], ['tattica', 'Analisi tattica'], ['fisica', 'Analisi fisica'], ['mentale', 'Analisi mentale'], ['punti', 'Punti di forza'], ['aree', 'Aree di miglioramento'], ['potenziale', 'Potenziale'], ['giudizio', 'Giudizio finale']];
    return '<div class="page">' +
      pageHead('Report', 'Report di ' + SG.playerName(p), SG.fmtDate(r.data) + ' · ' + SG.scoutName(r.scout) + ' · ' + esc(r.stato), '<button class="btn ghost" data-action="print-report" data-id="' + r.id + '">' + icon('external') + ' PDF</button><button class="btn ghost" data-action="duplicate-report" data-id="' + r.id + '">Duplica</button>') +
      '<div class="split"><div class="panel"><div class="panel-head"><h2>Contenuto</h2><span class="spacer"></span>' + SG.badgeReport(r.stato) + '</div><div class="panel-body">' +
        sections.map(function (s) {
          if (!r[s[0]]) return '';
          return '<div class="report-section"><label>' + esc(s[1]) + '</label><p>' + esc(r[s[0]]) + '</p></div>';
        }).join('') +
        '<div class="report-section"><label>Raccomandazione</label><p><b>' + esc(r.raccomandazione) + '</b></p></div>' +
        '<div class="divider"></div><div class="chiprow"><button class="btn" data-action="approve-report" data-id="' + r.id + '">Approva</button><button class="btn ghost" data-action="request-changes" data-id="' + r.id + '">Richiedi modifiche</button><button class="btn ghost" data-action="reject-report" data-id="' + r.id + '">Rifiuta</button></div>' +
      '</div></div>' +
      '<div><div class="panel"><div class="panel-head"><h2>Giocatore</h2></div><div class="panel-body">' +
        '<a class="mini-row" href="#/player/' + p.id + '">' + SG.avatarOf(p, 'sm') + '<div><b>' + esc(SG.playerName(p)) + '</b><span>' + esc(p.sottoruolo) + ' · ' + esc(SG.teamName(p.club)) + '</span></div></a>' +
        '<div class="info-grid" style="margin-top:12px">' + SG.info('Valutazione', SG.fmtScore(r.valutazione)) + SG.info('Potenziale', SG.fmtScore(r.potenziale)) + SG.info('Versione', r.versioni) + '</div>' +
      '</div></div>' +
      '<div class="panel"><div class="panel-head"><h2>Valutazioni</h2></div><div class="panel-body">' + SG.radar(p) + '</div></div></div>' +
      '</div>' +
    '</div>';
  };

  /* ============ VIDEO ============ */
  SG.routes.video = function () {
    var f = SG.state.filters.video;
    var list = SG.DB.clips.slice().filter(function (c) {
      if (f.q && (c.titolo + ' ' + c.nota).toLowerCase().indexOf(f.q.toLowerCase()) < 0) return false;
      return true;
    });
    return '<div class="page">' +
      pageHead('Video', 'Archivio video', 'Clip, video partita, timestamp e annotazioni.', btnIcon('plus', 'Nuova clip', 'new-clip', 'btn')) +
      '<div class="panel"><div class="toolbar"><input class="input" type="search" data-filter="q" placeholder="Cerca clip..." value="' + esc(f.q || '') + '"><span class="spacer"></span><span class="muted">' + list.length + ' media</span></div>' +
        '<div class="table-wrap"><table><thead><tr><th>Titolo</th><th>Giocatore</th><th>Partita</th><th>Tipo</th><th>Categoria</th><th>Timestamp</th><th>Scout</th></tr></thead><tbody>' +
          (list.length ? list.map(function (c) {
            return '<tr><td class="name-cell">' + esc(c.titolo) + '</td><td>' + esc(SG.playerName(SG.player(c.giocatore))) + '</td><td>' + (c.partita ? esc(SG.matchLabel(c.partita)) : '—') + '</td><td><span class="badge">' + esc(c.tipo) + '</span></td><td>' + esc(c.categoria) + '</td><td>' + esc(c.timestamp) + '</td><td>' + esc(SG.scoutName(c.scout)) + '</td></tr>';
          }).join('') : '<tr><td colspan="7" class="muted">Nessuna clip.</td></tr>') +
        '</tbody></table></div></div>' +
    '</div>';
  };

  /* ============ SQUADRE ============ */
  SG.routes.teams = function () {
    return '<div class="page">' +
      pageHead('Squadre', 'Squadre', 'Club, rose, giocatori osservati e partite.', btnIcon('plus', 'Nuova squadra', 'new-team', 'btn')) +
      '<div class="cards-grid">' + SG.DB.teams.map(function (t) {
        var players = SG.DB.players.filter(function (p) { return p.club === t.id; });
        return '<a class="pcard" href="#/team/' + t.id + '"><div class="pcard-top"><div class="team-logo">' + esc(t.nome.charAt(0)) + '</div><div><b>' + esc(t.nome) + '</b><span>' + esc(t.citta) + ' · ' + esc(t.competizione) + '</span></div></div>' +
          '<div class="pcard-meta">' + players.length + ' giocatori monitorati · All. ' + esc(t.allenatore) + '</div></a>';
      }).join('') + '</div>' +
    '</div>';
  };

  SG.routes.team = function (id) {
    var t = SG.byId(SG.DB.teams, id);
    if (!t) return '<div class="page">' + SG.emptyState('Squadra non trovata.', 'team') + '</div>';
    var players = SG.DB.players.filter(function (p) { return p.club === t.id; });
    var matches = SG.DB.matches.filter(function (m) { return m.casa === t.id || m.trasferta === t.id; });
    return '<div class="page">' +
      pageHead('Squadra', t.nome, t.citta + ' · ' + t.competizione + ' · Allenatore ' + t.allenatore) +
      '<div class="split"><div><div class="panel"><div class="panel-head"><h2>Rosa monitorata</h2></div><div class="table-wrap"><table><thead><tr><th>Giocatore</th><th>Età</th><th>Ruolo</th><th>Stato</th><th>Valutazione</th></tr></thead><tbody>' +
        (players.length ? players.map(function (p) {
          return '<tr><td>' + SG.playerCell(p) + '</td><td>' + SG.age(p) + '</td><td>' + SG.roleTag(p) + '</td><td>' + SG.badgeStato(p.stato) + '</td><td>' + SG.scoreBadge(SG.overall(p)) + '</td></tr>';
        }).join('') : '<tr><td colspan="5" class="muted">Nessun giocatore.</td></tr>') +
      '</tbody></table></div></div></div>' +
      '<div><div class="panel"><div class="panel-head"><h2>Partite</h2></div><div class="panel-body">' +
        (matches.length ? matches.map(function (m) { return '<a class="mini-row" href="#/match/' + m.id + '"><div><b>' + esc(SG.matchLabel(m.id)) + '</b><span>' + SG.fmtDate(m.data) + ' · ' + esc(m.stato) + '</span></div></a>'; }).join('') : '<p class="muted">Nessuna partita.</p>') +
      '</div></div></div></div>' +
    '</div>';
  };

  /* ============ COMPETIZIONI ============ */
  SG.routes.competitions = function () {
    return '<div class="page">' +
      pageHead('Competizioni', 'Competizioni', 'Campionati, tornei, stagioni e squadre monitorate.', btnIcon('plus', 'Nuova competizione', 'new-competition', 'btn')) +
      '<div class="cards-grid">' + SG.DB.competitions.map(function (c) {
        var teams = SG.DB.teams.filter(function (t) { return t.competizione === c.nome; });
        return '<a class="pcard" href="#/competition/' + c.id + '"><div class="pcard-top"><div class="team-logo">' + esc(c.nome.charAt(0)) + '</div><div><b>' + esc(c.nome) + '</b><span>' + esc(c.livello) + ' · ' + esc(c.categoria) + '</span></div></div><div class="pcard-meta">' + teams.length + ' squadre · ' + esc(c.nome) + '</div></a>';
      }).join('') + '</div>' +
    '</div>';
  };

  SG.routes.competition = function (id) {
    var c = SG.byId(SG.DB.competitions, id);
    if (!c) return '<div class="page">' + SG.emptyState('Competizione non trovata.', 'competition') + '</div>';
    var teams = SG.DB.teams.filter(function (t) { return t.competizione === c.nome; });
    return '<div class="page">' + pageHead('Competizione', c.nome, c.livello + ' · ' + c.categoria + ' · ' + c.nome) +
      '<div class="panel"><div class="panel-head"><h2>Squadre</h2></div><div class="panel-body">' +
        teams.map(function (t) { return '<a class="mini-row" href="#/team/' + t.id + '"><div><b>' + esc(t.nome) + '</b><span>' + esc(t.citta) + '</span></div></a>'; }).join('') +
      '</div></div></div>';
  };

  /* ============ SCOUT & TEAM ============ */
  SG.routes.scouts = function () {
    var db = SG.DB;
    return '<div class="page">' +
      pageHead('Scout & Team', 'Scout & Team', 'Membri del reparto, incarichi e performance operative.', btnIcon('plus', 'Nuovo membro', 'new-scout', 'btn')) +
      '<div class="panel"><div class="table-wrap"><table><thead><tr><th>Membro</th><th>Ruolo</th><th>Area</th><th>Report</th><th>Incarichi attivi</th><th>Stato</th></tr></thead><tbody>' +
        db.scouts.map(function (s) {
          var reps = db.reports.filter(function (r) { return r.scout === s.id; }).length;
          var tasks = db.tasks.filter(function (t) { return t.scout === s.id && t.stato === 'Aperto'; }).length;
          return '<tr><td>' + SG.avatar(s.nome, 'sm') + ' <b>' + esc(s.nome) + '</b></td><td>' + esc(s.ruolo) + '</td><td>' + esc(s.area) + '</td><td>' + reps + '</td><td>' + tasks + '</td><td><span class="badge good">Attivo</span></td></tr>';
        }).join('') +
      '</tbody></table></div></div>' +
      '<div class="panel"><div class="panel-head"><h2>Incarichi</h2></div><div class="table-wrap"><table><thead><tr><th>Scout</th><th>Giocatore</th><th>Obiettivo</th><th>Priorità</th><th>Scadenza</th><th>Stato</th></tr></thead><tbody>' +
        db.tasks.map(function (t) {
          return '<tr><td>' + esc(SG.byId(db.scouts, t.scout).nome) + '</td><td>' + esc(SG.playerName(SG.player(t.giocatore))) + '</td><td>' + esc(t.obiettivo) + '</td><td>' + SG.badgePriorita(t.priorita) + '</td><td>' + SG.fmtDate(t.scadenza) + '</td><td><span class="badge ' + (t.stato === 'Aperto' ? 'warn' : 'good') + '">' + esc(t.stato) + '</span></td></tr>';
        }).join('') +
      '</tbody></table></div></div>' +
    '</div>';
  };

  /* ============ ANALYTICS ============ */
  SG.routes.analytics = function () {
    var db = SG.DB;
    var byMonth = {};
    db.observations.forEach(function (o) { var k = o.data.slice(0, 7); byMonth[k] = (byMonth[k] || 0) + 1; });
    var months = Object.keys(byMonth).sort().slice(-6);
    var byRole = {};
    db.players.forEach(function (p) { byRole[p.ruolo] = (byRole[p.ruolo] || 0) + 1; });
    var byStatus = {};
    db.players.forEach(function (p) { byStatus[p.stato] = (byStatus[p.stato] || 0) + 1; });
    var byScout = {};
    db.reports.forEach(function (r) { byScout[r.scout] = (byScout[r.scout] || 0) + 1; });

    function barChart(data, labels) {
      var max = Math.max.apply(null, Object.keys(data).map(function (k) { return data[k]; }).concat([1]));
      return '<div class="bar-chart">' + Object.keys(data).map(function (k) {
        return '<div class="bar-col"><div class="bar-value">' + data[k] + '</div><div class="bar-track"><div class="bar-fill" style="height:' + Math.round(data[k] / max * 100) + '%"></div></div><span class="bar-label">' + esc(labels ? labels[k] || k : k) + '</span></div>';
      }).join('') + '</div>';
    }

    return '<div class="page">' +
      pageHead('Analytics', 'Analytics', 'Report, osservazioni, giocatori e performance per scout.') +
      '<div class="kpi-grid">' +
        SG.kpi('Giocatori osservati', db.players.length, 'nel database', 'players') +
        SG.kpi('Report prodotti', db.reports.length, 'totali', 'note') +
        SG.kpi('Osservazioni', db.observations.length, 'live e video', 'eye') +
        SG.kpi('Shortlist', db.shortlist.length, 'giocatori attivi', 'shortlist', 'warn') +
      '</div>' +
      '<div class="split"><div class="panel"><div class="panel-head"><h2>Osservazioni per mese</h2></div><div class="panel-body">' + barChart(months.reduce(function (acc, m) { acc[m] = byMonth[m]; return acc; }, {})) + '</div></div>' +
      '<div class="panel"><div class="panel-head"><h2>Giocatori per ruolo</h2></div><div class="panel-body">' + barChart(byRole) + '</div></div></div>' +
      '<div class="split"><div class="panel"><div class="panel-head"><h2>Distribuzione per stato</h2></div><div class="panel-body">' + barChart(byStatus) + '</div></div>' +
      '<div class="panel"><div class="panel-head"><h2>Report per scout</h2></div><div class="panel-body">' +
        Object.keys(byScout).map(function (s) { return '<div class="hbar"><span>' + esc(SG.scoutName(s)) + '</span><div class="bar-track"><div class="bar-fill" style="width:' + Math.round(byScout[s] / Math.max.apply(null, Object.keys(byScout).map(function (k) { return byScout[k]; })) * 100) + '%"></div></div><b>' + byScout[s] + '</b></div>'; }).join('') +
      '</div></div></div>' +
    '</div>';
  };

  /* ============ CALENDARIO ============ */
  SG.routes.calendar = function () {
    var now = new Date();
    var y = now.getFullYear(), m = now.getMonth();
    var first = new Date(y, m, 1);
    var start = new Date(first); start.setDate(1 - ((first.getDay() + 6) % 7));
    var cells = [];
    for (var i = 0; i < 42; i++) {
      var d = new Date(start); d.setDate(start.getDate() + i);
      var iso = d.toISOString().slice(0, 10);
      var evs = SG.DB.matches.filter(function (mt) { return mt.data === iso; });
      var isToday = iso === SG.todayISO();
      cells.push('<div class="cal-cell ' + (d.getMonth() !== m ? 'out' : '') + ' ' + (isToday ? 'today' : '') + '"><div class="cal-day">' + d.getDate() + '</div>' +
        evs.map(function (e) { return '<a class="cal-ev" href="#/match/' + e.id + '">' + esc(SG.teamName(e.casa)) + ' – ' + esc(SG.teamName(e.trasferta)) + '</a>'; }).join('') + '</div>');
    }
    return '<div class="page">' +
      pageHead('Calendario', 'Calendario', 'Partite, osservazioni e scadenze del mese.') +
      '<div class="panel"><div class="panel-head"><h2>' + first.toLocaleString('it-IT', { month: 'long', year: 'numeric' }) + '</h2><span class="spacer"></span><a class="btn ghost" href="#/matches">Lista partite</a></div>' +
        '<div class="calendar-grid"><div class="cal-dow">Lun</div><div class="cal-dow">Mar</div><div class="cal-dow">Mer</div><div class="cal-dow">Gio</div><div class="cal-dow">Ven</div><div class="cal-dow">Sab</div><div class="cal-dow">Dom</div>' +
        cells.join('') + '</div></div>' +
    '</div>';
  };

  /* ============ IMPOSTAZIONI ============ */
  SG.routes.settings = function () {
    var s = SG.DB.settings;
    return '<div class="page">' +
      pageHead('Impostazioni', 'Impostazioni', 'Profilo, società, metodologia, permessi e notifiche.') +
      '<div class="split"><div class="panel"><div class="panel-head"><h2>Profilo</h2></div><div class="panel-body">' +
        '<div class="field-row"><div class="field"><label>Nome</label><input type="text" value="Marco"></div><div class="field"><label>Cognome</label><input type="text" value="Lazzeri"></div></div>' +
        '<div class="field"><label>Email</label><input type="email" value="marco.lazzeri@scoutgest.it"></div>' +
        '<div class="field"><label>Lingua</label><select><option>Italiano</option><option>English</option></select></div>' +
        '<div class="field"><label>Fuso orario</label><select><option>Europe/Rome</option></select></div>' +
        '<button class="btn" data-action="save-settings">Salva</button>' +
      '</div></div>' +
      '<div><div class="panel"><div class="panel-head"><h2>Società</h2></div><div class="panel-body">' +
        '<div class="field"><label>Nome società</label><input type="text" value="' + esc(s.societa.nome) + '"></div>' +
        '<div class="field"><label>Colori</label><input type="text" value="' + esc(s.societa.colori) + '"></div>' +
        '<div class="field"><label>Struttura</label><input type="text" value="' + esc(s.societa.struttura) + '"></div>' +
      '</div></div>' +
      '<div class="panel"><div class="panel-head"><h2>Metodologia</h2></div><div class="panel-body">' +
        '<div class="field"><label>Scala valutazione</label><select><option>1-10</option><option>1-5</option></select></div>' +
        '<div class="field"><label>Pesi aree</label><input type="text" value="Tecnica 30%, Tattica 30%, Fisica 20%, Mentalità 20%"></div>' +
        '<div class="field"><label>Rivalutazione automatica</label><select><option>90 giorni</option><option>60 giorni</option><option>30 giorni</option></select></div>' +
      '</div></div></div></div>' +
      '<div class="panel"><div class="panel-head"><h2>Notifiche</h2></div><div class="panel-body">' +
        '<div class="notif-settings">' +
          '<label><input type="checkbox" checked> In-app</label>' +
          '<label><input type="checkbox" checked> Email</label>' +
          '<label><input type="checkbox"> Push</label>' +
        '</div>' +
      '</div></div>' +
      '<div class="panel"><div class="panel-head"><h2>Dati</h2></div><div class="panel-body">' +
        '<div class="chiprow"><button class="btn ghost" data-action="export-players">Esporta giocatori CSV</button><button class="btn ghost" data-action="export-reports">Esporta report CSV</button><button class="btn ghost" data-action="reset-demo">Ripristina dati demo</button></div>' +
      '</div></div>' +
    '</div>';
  };

  /* ============ CONFRONTO ============ */
  SG.routes.compare = function () {
    var ids = SG.state.compare;
    var players = ids.map(function (id) { return SG.player(id); }).filter(Boolean);
    if (!players.length) return '<div class="page">' + pageHead('Confronto', 'Confronta giocatori', 'Seleziona fino a 4 giocatori dal database.') + '<div class="panel"><div class="panel-body">' + SG.emptyState('Nessun giocatore selezionato. Vai al database e usa il confronto.', 'compare') + '</div></div></div>';
    var areas = SG.AREAS;
    return '<div class="page">' + pageHead('Confronto', 'Confronta giocatori', players.length + ' giocatori a confronto') +
      '<div class="panel"><div class="table-wrap"><table><thead><tr><th>Parametro</th>' + players.map(function (p) { return '<th>' + esc(SG.playerName(p)) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        '<tr><td><b>Ruolo</b></td>' + players.map(function (p) { return '<td>' + SG.roleTag(p) + '</td>'; }).join('') + '</tr>' +
        '<tr><td><b>Età</b></td>' + players.map(function (p) { return '<td>' + SG.age(p) + '</td>'; }).join('') + '</tr>' +
        '<tr><td><b>Club</b></td>' + players.map(function (p) { return '<td>' + esc(SG.teamName(p.club)) + '</td>'; }).join('') + '</tr>' +
        '<tr><td><b>Valutazione</b></td>' + players.map(function (p) { return '<td>' + SG.scoreBadge(SG.overall(p)) + '</td>'; }).join('') + '</tr>' +
        '<tr><td><b>Potenziale</b></td>' + players.map(function (p) { return '<td>' + SG.fmtScore(p.potenziale) + '</td>'; }).join('') + '</tr>' +
        '<tr><td><b>Osservazioni</b></td>' + players.map(function (p) { return '<td>' + SG.obsCount(p.id) + '</td>'; }).join('') + '</tr>' +
        Object.keys(areas).map(function (k) { return '<tr><td><b>' + esc(areas[k].label) + '</b></td>' + players.map(function (p) { return '<td>' + SG.fmtScore(SG.areaScore(p, k)) + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table></div></div>' +
      '<div class="panel"><div class="panel-head"><h2>Radar</h2></div><div class="panel-body"><div class="radar-grid">' + players.map(function (p) { return '<div class="radar-cell"><h3>' + esc(SG.playerName(p)) + '</h3>' + SG.radar(p) + '</div>'; }).join('') + '</div></div></div>' +
    '</div>';
  };

  /* ============ NOTIFICHE ============ */
  SG.routes.notifications = function () {
    return '<div class="page">' + pageHead('Notifiche', 'Notifiche', 'Incarichi, report, giocatori, commenti e sistema.') +
      SG.renderNotifPanel() + '</div>';
  };

  /* ============ AI ASSISTANT ============ */
  SG.routes.ai = function () {
    return '<div class="page">' + pageHead('AI Assistant', 'Assistente scouting', 'Sintesi, confronti e dati mancanti. Nessuna modifica automatica.') +
      '<div class="panel"><div class="panel-body">' +
        '<div class="ai-box"><div class="ai-head">' + icon('sparkle') + '<b>Riassunto contestuale</b></div><p>Questo pannello è pronto per integrare un assistente basato sui dati del database. Mostra sintesi, punti di forza, aree da approfondire e dati mancanti, sempre con citazione delle fonti interne.</p>' +
        '<div class="chiprow"><button class="btn ghost" data-action="ai-summary">Sintesi profilo</button><button class="btn ghost" data-action="ai-compare">Confronta shortlist</button><button class="btn ghost" data-action="ai-gaps">Dati mancanti</button></div>' +
        '<div class="ai-result" id="aiResult"></div></div>' +
      '</div></div></div>';
  };
})();
