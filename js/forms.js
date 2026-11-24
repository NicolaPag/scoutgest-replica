/* ScoutGest — azioni, form, wizard, salvataggi */
(function () {
  'use strict';
  var SG = window.SG, $ = SG.$, $$ = SG.$$, esc = SG.esc;

  /* ---------- helper form ---------- */
  function field(label, id, type, value, attrs) {
    return '<div class="field"><label for="' + id + '">' + esc(label) + '</label><input id="' + id + '" type="' + (type || 'text') + '" value="' + esc(value || '') + '" ' + (attrs || '') + '></div>';
  }
  function selectField(label, id, options, value, attrs) {
    return '<div class="field"><label for="' + id + '">' + esc(label) + '</label><select id="' + id + '" ' + (attrs || '') + '>' + SG.selectOpts(options, value) + '</select></div>';
  }
  function textareaField(label, id, value, attrs) {
    return '<div class="field"><label for="' + id + '">' + esc(label) + '</label><textarea id="' + id + '" ' + (attrs || '') + '>' + esc(value || '') + '</textarea></div>';
  }
  function val(id) { var el = $('#' + id); return el ? el.value.trim() : ''; }
  function num(id) { var v = val(id); return v === '' ? null : Number(v); }

  /* ---------- nuovo giocatore (wizard 3 step) ---------- */
  SG.openNewPlayer = function () {
    var body = '<div class="wizard">' +
      '<div class="wizard-steps"><div class="wstep active" data-step="1"><span>1</span> Personale</div><div class="wstep" data-step="2"><span>2</span> Sportivo</div><div class="wstep" data-step="3"><span>3</span> Scouting</div></div>' +
      '<div class="wizard-body">' +
        '<div class="wstep-panel" data-panel="1">' +
          '<div class="field-row">' + field('Nome *', 'npNome', 'text', '', 'required') + field('Cognome *', 'npCognome', 'text', '', 'required') + '</div>' +
          '<div class="field-row">' + field('Data di nascita', 'npNascita', 'date') + field('Nazionalità', 'npNaz', 'text', 'Italiana') + '</div>' +
          '<div class="field-row">' + field('Seconda nazionalità', 'npNaz2', 'text') + field('Altezza (cm)', 'npAlt', 'number', '', 'min="120" max="220"') + '</div>' +
          '<div class="field-row">' + field('Peso (kg)', 'npPeso', 'number', '', 'min="30" max="140"') + selectField('Piede', 'npPiede', ['Destro', 'Sinistro', 'Ambidestro'], 'Destro') + '</div>' +
        '</div>' +
        '<div class="wstep-panel" data-panel="2" hidden>' +
          '<div class="field-row">' + selectField('Ruolo principale', 'npRuolo', SG.RUOLI, 'Centrocampista') + selectField('Sottoruolo', 'npSottoruolo', SG.SOTTORUOLI['Centrocampista'], '') + '</div>' +
          '<div class="field-row">' + selectField('Club', 'npClub', SG.DB.teams.map(function (t) { return { value: t.id, label: t.nome }; }), '') + selectField('Campionato', 'npCampionato', SG.DB.competitions.map(function (c) { return { value: c.id, label: c.nome }; }), '') + '</div>' +
          '<div class="field-row">' + selectField('Categoria', 'npCategoria', ['Prima Squadra', 'Primavera', 'U19', 'U17', 'U15', 'Allievi', 'Giovanissimi'], 'Prima Squadra') + field('Squadra', 'npSquadra', 'text') + '</div>' +
        '</div>' +
        '<div class="wstep-panel" data-panel="3" hidden>' +
          '<div class="field-row">' + selectField('Scout scopritore', 'npScout', SG.DB.scouts.map(function (s) { return { value: s.id, label: s.nome }; }), '') + field('Data scoperta', 'npDataScoperta', 'date', SG.todayISO()) + '</div>' +
          '<div class="field-row">' + selectField('Stato', 'npStato', SG.STATI, 'Segnalato') + selectField('Priorità', 'npPriorita', SG.PRIORITA, 'Normale') + '</div>' +
          '<div class="field"><label>Tag</label><div class="chiprow" id="npTags">' + SG.TAGS.map(function (t) { return '<button type="button" class="chip" data-tag="' + esc(t) + '">' + esc(t) + '</button>'; }).join('') + '</div></div>' +
          textareaField('Nota iniziale', 'npNota', '', 'rows="3"') +
        '</div>' +
      '</div>' +
      '<div class="wizard-foot"><button class="btn ghost" data-action="wizard-prev">Indietro</button><span class="spacer"></span><button class="btn ghost" data-action="wizard-cancel">Annulla</button><button class="btn" data-action="wizard-next">Avanti</button><button class="btn" data-action="save-player" hidden>Salva giocatore</button></div>' +
    '</div>';
    SG.openModal('Nuovo giocatore', body, '', true);
    SG.wizardStep = 1;
    SG.updateWizard();
    var ruoloSel = $('#npRuolo');
    if (ruoloSel) ruoloSel.addEventListener('change', function () {
      var sub = $('#npSottoruolo');
      if (sub) sub.innerHTML = SG.selectOpts(SG.SOTTORUOLI[ruoloSel.value] || [], '');
    });
    var tags = $('#npTags');
    if (tags) tags.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tag]');
      if (b) b.classList.toggle('active');
    });
  };
  SG.updateWizard = function () {
    $$('.wstep').forEach(function (s) { s.classList.toggle('active', +s.getAttribute('data-step') === SG.wizardStep); });
    $$('.wstep-panel').forEach(function (p) { p.hidden = +p.getAttribute('data-panel') !== SG.wizardStep; });
    var next = $('[data-action="wizard-next"]'), save = $('[data-action="save-player"]'), prev = $('[data-action="wizard-prev"]');
    if (next) next.hidden = SG.wizardStep === 3;
    if (save) save.hidden = SG.wizardStep !== 3;
    if (prev) prev.hidden = SG.wizardStep === 1;
  };
  SG.savePlayer = function () {
    var nome = val('npNome'), cognome = val('npCognome');
    if (!nome || !cognome) { SG.toast('Nome e cognome sono obbligatori.', 'bad'); SG.wizardStep = 1; SG.updateWizard(); return; }
    var dup = SG.DB.players.some(function (p) { return p.nome.toLowerCase() === nome.toLowerCase() && p.cognome.toLowerCase() === cognome.toLowerCase(); });
    if (dup && !confirm('Esiste già un giocatore con lo stesso nome. Procedere comunque?')) return;
    var tags = $$('#npTags .chip.active').map(function (b) { return b.getAttribute('data-tag'); });
    var p = {
      id: SG.uid('p'), nome: nome, cognome: cognome, nascita: val('npNascita'), nazionalita: val('npNaz'), secondaNazionalita: val('npNaz2'),
      altezza: num('npAlt'), peso: num('npPeso'), piede: val('npPiede'), ruolo: val('npRuolo'), sottoruolo: val('npSottoruolo'),
      club: val('npClub'), squadra: val('npSquadra'), campionato: val('npCampionato'), categoria: val('npCategoria'),
      scout: val('npScout'), dataScoperta: val('npDataScoperta'), stato: val('npStato'), priorita: val('npPriorita'),
      tags: tags, ratings: {}, parametri: {}, puntiForza: '', areeMiglioramento: '', note: val('npNota'), createdAt: SG.todayISO()
    };
    SG.DB.players.push(p);
    SG.pushNotif({ titolo: 'Nuovo giocatore', testo: SG.playerName(p) + ' aggiunto al database', tipo: 'giocatori', link: '#/player/' + p.id });
    SG.saveDB();
    SG.closeModal();
    SG.toast('Giocatore salvato.', 'good');
    SG.go('#/player/' + p.id);
  };

  /* ---------- osservazione ---------- */
  /* Quick Observation: pochi secondi, durante la partita */
  SG.openQuickObservation = function () {
    var body = '<div class="quick-obs">' +
      '<div class="field"><label>Giocatore *</label><select id="qoPlayer">' + SG.selectOpts(SG.playerOptions(), '') + '</select></div>' +
      '<div class="field"><label>Nota</label><textarea id="qoNote" rows="3" placeholder="32\' — riceve orientato, gioca rapidamente in avanti, buona scansione prima di ricevere"></textarea></div>' +
      '<div class="field"><label>Tag</label><div class="tag-pick" id="qoTags">' + SG.TAGS.map(function (t) { return '<button type="button" data-tag="' + esc(t) + '">' + esc(t) + '</button>'; }).join('') + '</div></div>' +
      '<div class="field"><label>Valutazione rapida</label><div class="seg" id="qoRating" data-rating="quick">' +
        [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return '<button type="button" data-val="' + n + '">' + n + '</button>'; }).join('') + '</div></div>' +
      '</div>';
    SG.openModal('Quick Observation', body, '<button class="btn ghost" data-action="close-modal">Annulla</button><button class="btn" data-action="save-quick-obs">Salva osservazione</button>', true);
    var picked = 0;
    var seg = $('#qoRating');
    if (seg) seg.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      picked = +b.getAttribute('data-val');
      $$('button', seg).forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
    });
    var tags = $('#qoTags');
    if (tags) tags.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tag]'); if (b) b.classList.toggle('on');
    });
    SG.quickRating = function () { return picked; };
  };
  SG.saveQuickObservation = function () {
    var pid = val('qoPlayer');
    if (!pid) { SG.toast('Seleziona un giocatore.', 'bad'); return; }
    var tags = $$('#qoTags button.on').map(function (b) { return b.getAttribute('data-tag'); });
    var rating = SG.quickRating ? SG.quickRating() : 0;
    var o = {
      id: SG.uid('o'), giocatore: pid, data: SG.todayISO(), partita: '', scout: SG.DB.scouts[0].id,
      tipo: 'Live', stato: 'Completata', minuti: 0, ruolo: '', note: val('qoNote'),
      impressione: '', giudizio: 'Da monitorare', priorita: 'Normale', rivalutazione: '',
      valutazione: rating || null, tags: tags, quick: true
    };
    SG.DB.observations.unshift(o);
    var p = SG.player(pid);
    if (p) { p.ultimaOsservazione = o.data; if (rating) p.ratings = p.ratings || {}; }
    SG.saveDB(); SG.closeModal(); SG.toast('Osservazione rapida salvata.', 'good'); SG.render();
  };

  SG.openNewObservation = function (playerId, matchId) {
    var body = '<div class="form-grid">' +
      '<div class="field"><label>Giocatore *</label><select id="obPlayer">' + SG.selectOpts(SG.playerOptions(), playerId || '') + '</select></div>' +
      '<div class="field"><label>Partita</label><select id="obMatch">' + SG.selectOpts([{ value: '', label: '— Nessuna partita —' }].concat(SG.DB.matches.map(function (m) { return { value: m.id, label: SG.matchLabel(m) }; })), matchId || '') + '</select></div>' +
      '<div class="field"><label>Data</label><input type="date" id="obDate" value="' + SG.todayISO() + '"></div>' +
      '<div class="field"><label>Tipo</label><select id="obType"><option>Live</option><option>Video</option></select></div>' +
      '<div class="field"><label>Minuti osservati</label><input type="number" id="obMin" min="0" max="120" value="90"></div>' +
      '<div class="field"><label>Ruolo effettivo</label><input type="text" id="obRole" placeholder="es. Mediano"></div>' +
      '</div>' +
      '<div class="field"><label>Note</label><textarea id="obNotes" rows="4" placeholder="Es. 32\' — riceve orientato, gioca rapidamente in avanti..."></textarea></div>' +
      '<div class="field"><label>Impressione generale</label><textarea id="obImpression" rows="2"></textarea></div>' +
      '<div class="rating-grid">' +
        '<div class="rating-group"><div class="area-title">Tecnica</div>' + ratingInputs('tech', ['Controllo', 'Passaggio', 'Dribbling', 'Conduzione', 'Finalizzazione']) + '</div>' +
        '<div class="rating-group"><div class="area-title">Tattica</div>' + ratingInputs('tact', ['Posizionamento', 'Visione', 'Decisioni', 'Movimenti']) + '</div>' +
        '<div class="rating-group"><div class="area-title">Fisico</div>' + ratingInputs('phys', ['Velocità', 'Forza', 'Agilità', 'Resistenza']) + '</div>' +
        '<div class="rating-group"><div class="area-title">Mentalità</div>' + ratingInputs('ment', ['Personalità', 'Concentrazione', 'Leadership', 'Competitività']) + '</div>' +
      '</div>' +
      '<div class="field-row"><div class="field"><label>Giudizio</label><select id="obVerdict"><option>Interessante</option><option>Da monitorare</option><option>Da rivedere</option><option>Non prioritario</option></select></div>' +
      '<div class="field"><label>Priorità</label><select id="obPriority"><option>Normale</option><option>Alta</option><option>Urgente</option><option>Bassa</option></select></div>' +
      '<div class="field"><label>Rivalutazione</label><input type="date" id="obReeval"></div></div>' +
      '<div class="field"><label><input type="checkbox" id="obShortlist"> Aggiungi alla shortlist</label></div>';
    SG.openModal('Nuova osservazione', body, '<button class="btn ghost" data-action="close-modal">Annulla</button><button class="btn ghost" data-action="save-observation" data-mode="draft">Salva bozza</button><button class="btn" data-action="save-observation" data-mode="complete">Completa osservazione</button>', true);
    $$('.rating-input').forEach(function (group) {
      group.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b) return;
        $$('button', group).forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
      });
    });
  };
  function ratingInputs(prefix, items) {
    return items.map(function (it, i) {
      var id = prefix + '_' + i;
      return '<div class="rating-row"><span>' + esc(it) + '</span><div class="rating-input" data-rating="' + id + '">' +
        [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return '<button type="button" data-score="' + n + '">' + n + '</button>'; }).join('') + '</div></div>';
    }).join('');
  }
  function readRating(id) {
    var group = $('[data-rating="' + id + '"]');
    if (!group) return null;
    var active = group.querySelector('button.active');
    return active ? Number(active.getAttribute('data-score')) : null;
  }
  SG.saveObservation = function (mode) {
    var pid = val('obPlayer');
    if (!pid) { SG.toast('Seleziona un giocatore.', 'bad'); return; }
    var o = {
      id: SG.uid('o'), giocatore: pid, partita: val('obMatch'), data: val('obDate'), tipo: val('obType'),
      minuti: num('obMin'), ruolo: val('obRole'), note: val('obNotes'), impressione: val('obImpression'),
      stato: mode === 'draft' ? 'Bozza' : 'Completata', giudizio: val('obVerdict'), priorita: val('obPriority'),
      rivalutazione: val('obReeval'), scout: SG.DB.scouts[0].id, createdAt: SG.todayISO(),
      ratings: {
        tecnica: readRating('tech_0'), tattica: readRating('tact_0'), fisico: readRating('phys_0'), mentalita: readRating('ment_0')
      }
    };
    SG.DB.observations.push(o);
    if ($('#obShortlist') && $('#obShortlist').checked) {
      var exists = SG.DB.shortlist.some(function (s) { return s.giocatore === pid; });
      if (!exists) SG.DB.shortlist.push({ id: SG.uid('s'), giocatore: pid, stato: 'Osservato', priorita: 'Normale', scout: SG.DB.scouts[0].id, ultimaOsservazione: o.data, createdAt: SG.todayISO() });
    }
    SG.pushNotif({ titolo: 'Nuova osservazione', testo: SG.playerName(SG.player(pid)) + ' — ' + o.tipo, tipo: 'giocatori', link: '#/player/' + pid });
    SG.saveDB();
    SG.closeModal();
    SG.toast(mode === 'draft' ? 'Bozza salvata.' : 'Osservazione completata.', 'good');
    SG.render();
  };

  /* ---------- nuovo report ---------- */
  SG.openNewReport = function (playerId) {
    var body = '<div class="field-row">' +
      '<div class="field"><label>Giocatore *</label><select id="rpPlayer">' + SG.selectOpts(SG.playerOptions(), playerId || '') + '</select></div>' +
      '<div class="field"><label>Partita</label><select id="rpMatch">' + SG.selectOpts([{ value: '', label: '— Nessuna —' }].concat(SG.DB.matches.map(function (m) { return { value: m.id, label: SG.matchLabel(m) }; })), '') + '</select></div>' +
      '<div class="field"><label>Data</label><input type="date" id="rpDate" value="' + SG.todayISO() + '"></div>' +
      '</div>' +
      '<div class="field-row"><div class="field"><label>Raccomandazione</label><select id="rpRec">' + SG.selectOpts(SG.RACCOMANDAZIONI, 'Da monitorare') + '</select></div>' +
      '<div class="field"><label>Valutazione</label><input type="number" id="rpScore" min="1" max="10" step="0.1" value="6.5"></div>' +
      '<div class="field"><label>Potenziale</label><input type="number" id="rpPotential" min="1" max="10" step="0.1" value="7.0"></div></div>' +
      ['Profilo', 'Contesto', 'Descrizione generale', 'Analisi tecnica', 'Analisi tattica', 'Analisi fisica', 'Analisi mentale', 'Punti di forza', 'Aree di miglioramento', 'Potenziale', 'Giudizio finale'].map(function (s, i) {
        return '<div class="report-section"><label>' + s + '</label><textarea id="rpSec' + i + '" rows="2"></textarea></div>';
      }).join('');
    SG.openModal('Nuovo report', body, '<button class="btn ghost" data-action="close-modal">Annulla</button><button class="btn ghost" data-action="save-report" data-mode="draft">Salva bozza</button><button class="btn" data-action="save-report" data-mode="submit">Invia in revisione</button>', true);
  };
  SG.saveReport = function (mode) {
    var pid = val('rpPlayer');
    if (!pid) { SG.toast('Seleziona un giocatore.', 'bad'); return; }
    var keys = ['profilo', 'contesto', 'descrizione', 'tecnica', 'tattica', 'fisica', 'mentale', 'punti', 'aree', 'potenziale', 'giudizio'];
    var r = { id: SG.uid('r'), giocatore: pid, partita: val('rpMatch'), data: val('rpDate'), scout: SG.DB.scouts[0].id, stato: mode === 'draft' ? 'Bozza' : 'In revisione', raccomandazione: val('rpRec'), valutazione: num('rpScore'), potenziale: num('rpPotential'), versioni: 1, createdAt: SG.todayISO() };
    keys.forEach(function (k, i) { r[k] = val('rpSec' + i); });
    SG.DB.reports.push(r);
    SG.pushNotif({ titolo: 'Report creato', testo: SG.playerName(SG.player(pid)) + ' — ' + r.stato, tipo: 'report', link: '#/report/' + r.id });
    SG.saveDB();
    SG.closeModal();
    SG.toast(mode === 'draft' ? 'Bozza report salvata.' : 'Report inviato in revisione.', 'good');
    SG.go('#/report/' + r.id);
  };

  /* ---------- nuova partita ---------- */
  SG.openNewMatch = function () {
    var body = '<div class="field-row">' +
      '<div class="field"><label>Data *</label><input type="date" id="mtDate" value="' + SG.todayISO() + '"></div>' +
      '<div class="field"><label>Ora</label><input type="time" id="mtTime" value="15:00"></div>' +
      '<div class="field"><label>Competizione</label><select id="mtComp">' + SG.selectOpts(SG.DB.competitions.map(function (c) { return { value: c.id, label: c.nome }; }), '') + '</select></div>' +
      '</div>' +
      '<div class="field-row"><div class="field"><label>Squadra casa *</label><select id="mtHome">' + SG.selectOpts(SG.DB.teams.map(function (t) { return { value: t.id, label: t.nome }; }), '') + '</select></div>' +
      '<div class="field"><label>Squadra ospite *</label><select id="mtAway">' + SG.selectOpts(SG.DB.teams.map(function (t) { return { value: t.id, label: t.nome }; }), '') + '</select></div></div>' +
      '<div class="field-row"><div class="field"><label>Campo</label><input type="text" id="mtField"></div>' +
      '<div class="field"><label>Scout assegnati</label><select id="mtScout" multiple size="4">' + SG.DB.scouts.map(function (s) { return '<option value="' + s.id + '">' + esc(s.nome) + '</option>'; }).join('') + '</select></div></div>' +
      '<div class="field"><label>Target</label><select id="mtTargets" multiple size="6">' + SG.playerOptions().map(function (o) { return '<option value="' + o.value + '">' + esc(o.label) + '</option>'; }).join('') + '</select></div>';
    SG.openModal('Nuova partita', body, '<button class="btn ghost" data-action="close-modal">Annulla</button><button class="btn" data-action="save-match">Salva partita</button>', true);
  };
  SG.saveMatch = function () {
    var home = val('mtHome'), away = val('mtAway');
    if (!home || !away) { SG.toast('Seleziona entrambe le squadre.', 'bad'); return; }
    var scouts = Array.prototype.slice.call($('#mtScout').selectedOptions).map(function (o) { return o.value; });
    var targets = Array.prototype.slice.call($('#mtTargets').selectedOptions).map(function (o) { return o.value; });
    var m = { id: SG.uid('m'), data: val('mtDate'), ora: val('mtTime'), casa: home, trasferta: away, competizione: val('mtComp'), campo: val('mtField'), scouts: scouts, stato: 'Da assegnare', target: targets };
    SG.DB.matches.push(m);
    SG.saveDB();
    SG.closeModal();
    SG.toast('Partita aggiunta.', 'good');
    SG.render();
  };

  /* ---------- shortlist toggle ---------- */
  SG.toggleShortlist = function (pid) {
    var idx = -1;
    SG.DB.shortlist.forEach(function (s, i) { if (s.giocatore === pid) idx = i; });
    if (idx > -1) {
      SG.DB.shortlist.splice(idx, 1);
      SG.toast('Rimosso dalla shortlist.', 'good');
    } else {
      var p = SG.player(pid);
      SG.DB.shortlist.push({ id: SG.uid('s'), giocatore: pid, stato: 'Segnalato', priorita: p.priorita || 'Normale', scout: p.scout, ultimaOsservazione: SG.todayISO(), createdAt: SG.todayISO() });
      SG.toast('Aggiunto alla shortlist.', 'good');
    }
    SG.saveDB();
    SG.render();
  };

  /* ---------- confronto ---------- */
  SG.addToCompare = function (pid) {
    if (SG.state.compare.indexOf(pid) > -1) { SG.toast('Già in confronto.', 'bad'); return; }
    if (SG.state.compare.length >= 4) { SG.toast('Massimo 4 giocatori.', 'bad'); return; }
    SG.state.compare.push(pid);
    SG.toast('Aggiunto al confronto (' + SG.state.compare.length + '/4).', 'good');
    if (SG.state.compare.length >= 2) SG.go('#/compare');
  };

  /* ---------- azioni globali ---------- */
  SG.handleAction = function (action, el) {
    switch (action) {
      case 'open-new-menu': SG.openNewMenu(); break;
      case 'new-player': SG.openNewPlayer(); break;
      case 'new-observation': SG.openNewObservation(el.getAttribute('data-id'), el.getAttribute('data-match')); break;
      case 'new-report': SG.openNewReport(el.getAttribute('data-id')); break;
      case 'new-match': SG.openNewMatch(); break;
      case 'new-clip': SG.openNewClip(); break;
      case 'new-team': SG.openNewTeam(); break;
      case 'new-competition': SG.openNewCompetition(); break;
      case 'new-scout': SG.openNewScout(); break;
      case 'wizard-next': SG.wizardStep = Math.min(3, SG.wizardStep + 1); SG.updateWizard(); break;
      case 'wizard-prev': SG.wizardStep = Math.max(1, SG.wizardStep - 1); SG.updateWizard(); break;
      case 'wizard-cancel': SG.closeModal(); break;
      case 'save-player': SG.savePlayer(); break;
      case 'save-observation': SG.saveObservation(el.getAttribute('data-mode')); break;
      case 'save-report': SG.saveReport(el.getAttribute('data-mode')); break;
      case 'save-match': SG.saveMatch(); break;
      case 'save-clip': SG.saveClip(); break;
      case 'save-team': SG.saveTeam(); break;
      case 'save-competition': SG.saveCompetition(); break;
      case 'save-scout': SG.saveScout(); break;
      case 'toggle-shortlist': SG.toggleShortlist(el.getAttribute('data-id')); break;
      case 'compare-add': SG.addToCompare(el.getAttribute('data-id')); break;
      case 'compare-toggle': {
        var cid = el.getAttribute('data-id');
        var ix = SG.state.compare.indexOf(cid);
        if (ix > -1) SG.state.compare.splice(ix, 1);
        else if (SG.state.compare.length >= 4) { SG.toast('Massimo 4 giocatori.', 'bad'); el.checked = false; return; }
        else SG.state.compare.push(cid);
        SG.render();
        break;
      }
      case 'compare-go':
        if (SG.state.compare.length < 2) { SG.toast('Seleziona almeno 2 giocatori.', 'bad'); return; }
        SG.go('#/compare');
        break;
      case 'compare-clear': SG.state.compare = []; SG.render(); break;
      case 'quick-obs': SG.openQuickObservation(); break;
      case 'save-quick-obs': SG.saveQuickObservation(); break;
      case 'edit-player': SG.editPlayer(el.getAttribute('data-id')); break;
      case 'open-observation': SG.openObservationModal(el.getAttribute('data-id')); break;
      case 'print-report': SG.printReport(el.getAttribute('data-id')); break;
      case 'duplicate-report': SG.duplicateReport(el.getAttribute('data-id')); break;
      case 'approve-report': SG.setReportState(el.getAttribute('data-id'), 'Approvato'); break;
      case 'reject-report': SG.setReportState(el.getAttribute('data-id'), 'Rifiutato'); break;
      case 'request-changes': SG.setReportState(el.getAttribute('data-id'), 'Modifiche richieste'); break;
      case 'toggle-filters': SG.state.filtersOpen = !SG.state.filtersOpen; SG.render(); break;
      case 'players-view': SG.state.playersView = el.getAttribute('data-view'); SG.render(); break;
      case 'shortlist-view': SG.state.shortlistView = el.getAttribute('data-view'); SG.render(); break;
      case 'notif-filter': SG.state.notifFilter = el.getAttribute('data-filter'); SG.render(); break;
      case 'mark-all-read': SG.DB.notifications.forEach(function (n) { n.read = true; }); SG.saveDB(); SG.render(); break;
      case 'read-notif': SG.markRead(el.getAttribute('data-id')); break;
      case 'export-players': SG.exportPlayers(); break;
      case 'export-reports': SG.exportReports(); break;
      case 'export-shortlist': SG.exportShortlist(); break;
      case 'reset-demo': if (confirm('Ripristinare i dati demo? Le modifiche locali andranno perse.')) SG.resetDB(); break;
      case 'save-settings': SG.saveDB(); SG.toast('Impostazioni salvate.', 'good'); break;
      case 'ai-summary': SG.aiSummary(); break;
      case 'ai-compare': SG.aiCompare(); break;
      case 'ai-gaps': SG.aiGaps(); break;
      case 'close-modal': SG.closeModal(); break;
      case 'open-search': SG.openSearch(); break;
      case 'toggle-sidebar': var sb = $('#sidebar'); if (sb) sb.classList.toggle('open'); break;
      case 'shortlist-status': SG.setShortlistStatus(el.getAttribute('data-id'), el.value); break;
      default: break;
    }
  };

  /* ---------- modali accessori ---------- */
  SG.openNewClip = function () {
    var body = '<div class="field-row">' +
      '<div class="field"><label>Giocatore *</label><select id="clPlayer">' + SG.selectOpts(SG.playerOptions(), '') + '</select></div>' +
      '<div class="field"><label>Partita</label><select id="clMatch">' + SG.selectOpts([{ value: '', label: '— Nessuna —' }].concat(SG.DB.matches.map(function (m) { return { value: m.id, label: SG.matchLabel(m) }; })), '') + '</select></div></div>' +
      '<div class="field-row"><div class="field"><label>Inizio</label><input type="text" id="clStart" placeholder="00:00"></div><div class="field"><label>Fine</label><input type="text" id="clEnd" placeholder="00:00"></div></div>' +
      '<div class="field-row"><div class="field"><label>Categoria</label><select id="clCat">' + SG.selectOpts(SG.CLIP_CATEGORIE, '') + '</select></div><div class="field"><label>Titolo</label><input type="text" id="clTitle"></div></div>' +
      '<div class="field"><label>Nota</label><textarea id="clNote" rows="2"></textarea></div>';
    SG.openModal('Nuova clip', body, '<button class="btn ghost" data-action="close-modal">Annulla</button><button class="btn" data-action="save-clip">Salva clip</button>', true);
  };
  SG.saveClip = function () {
    var pid = val('clPlayer');
    if (!pid) { SG.toast('Seleziona un giocatore.', 'bad'); return; }
    SG.DB.clips.push({ id: SG.uid('v'), giocatore: pid, partita: val('clMatch'), scout: SG.DB.scouts[0].id, titolo: val('clTitle'), categoria: val('clCat'), timestamp: val('clStart') + '–' + val('clEnd'), nota: val('clNote'), createdAt: SG.todayISO() });
    SG.saveDB(); SG.closeModal(); SG.toast('Clip salvata.', 'good'); SG.render();
  };
  SG.openNewTeam = function () {
    var body = '<div class="field-row"><div class="field"><label>Nome *</label><input id="tmName"></div><div class="field"><label>Città</label><input id="tmCity"></div></div>' +
      '<div class="field-row"><div class="field"><label>Paese</label><input id="tmCountry" value="Italia"></div><div class="field"><label>Competizione</label><input id="tmComp"></div></div>' +
      '<div class="field-row"><div class="field"><label>Categoria</label><input id="tmCat"></div><div class="field"><label>Allenatore</label><input id="tmCoach"></div></div>';
    SG.openModal('Nuova squadra', body, '<button class="btn ghost" data-action="close-modal">Annulla</button><button class="btn" data-action="save-team">Salva squadra</button>', true);
  };
  SG.saveTeam = function () {
    var name = val('tmName');
    if (!name) { SG.toast('Il nome è obbligatorio.', 'bad'); return; }
    SG.DB.teams.push({ id: SG.uid('t'), nome: name, citta: val('tmCity'), paese: val('tmCountry'), competizione: val('tmComp'), categoria: val('tmCat'), allenatore: val('tmCoach') });
    SG.saveDB(); SG.closeModal(); SG.toast('Squadra salvata.', 'good'); SG.render();
  };
  SG.openNewCompetition = function () {
    var body = '<div class="field-row"><div class="field"><label>Nome *</label><input id="cpName"></div><div class="field"><label>Paese</label><input id="cpCountry" value="Italia"></div></div>' +
      '<div class="field-row"><div class="field"><label>Livello</label><input id="cpLevel"></div><div class="field"><label>Categoria</label><input id="cpCat"></div></div>' +
      '<div class="field-row"><div class="field"><label>Stagione</label><input id="cpSeason" value="2026/27"></div><div class="field"><label>Girone</label><input id="cpGroup"></div></div>';
    SG.openModal('Nuova competizione', body, '<button class="btn ghost" data-action="close-modal">Annulla</button><button class="btn" data-action="save-competition">Salva competizione</button>', true);
  };
  SG.saveCompetition = function () {
    var name = val('cpName');
    if (!name) { SG.toast('Il nome è obbligatorio.', 'bad'); return; }
    SG.DB.competitions.push({ id: SG.uid('c'), nome: name, paese: val('cpCountry'), livello: val('cpLevel'), categoria: val('cpCat'), stagione: val('cpSeason'), girone: val('cpGroup') });
    SG.saveDB(); SG.closeModal(); SG.toast('Competizione salvata.', 'good'); SG.render();
  };
  SG.openNewScout = function () {
    var body = '<div class="field-row"><div class="field"><label>Nome *</label><input id="scName"></div><div class="field"><label>Ruolo</label><select id="scRole">' + SG.selectOpts(SG.RUOLI_SCOUT, 'Scout') + '</select></div></div>' +
      '<div class="field-row"><div class="field"><label>Area</label><input id="scArea"></div><div class="field"><label>Email</label><input type="email" id="scEmail"></div></div>';
    SG.openModal('Nuovo membro', body, '<button class="btn ghost" data-action="close-modal">Annulla</button><button class="btn" data-action="save-scout">Salva membro</button>', true);
  };
  SG.saveScout = function () {
    var name = val('scName');
    if (!name) { SG.toast('Il nome è obbligatorio.', 'bad'); return; }
    SG.DB.scouts.push({ id: SG.uid('s'), nome: name, ruolo: val('scRole'), area: val('scArea'), email: val('scEmail'), attivo: true });
    SG.saveDB(); SG.closeModal(); SG.toast('Membro salvato.', 'good'); SG.render();
  };

  /* ---------- report workflow ---------- */
  SG.setReportState = function (id, state) {
    var r = SG.byId(SG.DB.reports, id);
    if (!r) return;
    r.stato = state;
    SG.pushNotif({ titolo: 'Report ' + state.toLowerCase(), testo: SG.playerName(SG.player(r.giocatore)), tipo: 'report', link: '#/report/' + r.id });
    SG.saveDB(); SG.toast('Report aggiornato: ' + state, 'good'); SG.render();
  };
  SG.duplicateReport = function (id) {
    var r = SG.byId(SG.DB.reports, id);
    if (!r) return;
    var copy = JSON.parse(JSON.stringify(r));
    copy.id = SG.uid('r'); copy.stato = 'Bozza'; copy.data = SG.todayISO(); copy.createdAt = SG.todayISO();
    SG.DB.reports.push(copy); SG.saveDB(); SG.toast('Report duplicato.', 'good'); SG.go('#/report/' + copy.id);
  };

  /* ---------- azioni secondarie ---------- */
  SG.openNewMenu = function () {
    var body = '<div class="quick-menu">' +
      '<button class="quick-item" data-action="new-player">' + SG.icon('plus') + '<div><b>Nuovo giocatore</b><span>Inserisci un nuovo profilo</span></div></button>' +
      '<button class="quick-item" data-action="new-observation">' + SG.icon('eye') + '<div><b>Nuova osservazione</b><span>Registra una valutazione</span></div></button>' +
      '<button class="quick-item" data-action="new-report">' + SG.icon('note') + '<div><b>Nuovo report</b><span>Crea una relazione</span></div></button>' +
      '<button class="quick-item" data-action="new-match">' + SG.icon('calendar') + '<div><b>Aggiungi partita</b><span>Pianifica un\'osservazione</span></div></button>' +
      '</div>';
    SG.openModal('Cosa vuoi aggiungere?', body, '');
  };
  SG.openObservationModal = function (id) {
    var o = SG.byId(SG.DB.observations, id);
    if (!o) return;
    var p = SG.player(o.giocatore);
    var body = '<div class="panel-body">' +
      '<div class="mini-row">' + SG.avatarOf(p, 'sm') + '<div><b>' + esc(SG.playerName(p)) + '</b><span>' + esc(SG.teamName(p.club)) + '</span></div></div>' +
      '<div class="info-grid" style="margin-top:12px">' + SG.info('Data', SG.fmtDate(o.data)) + SG.info('Tipo', o.tipo) + SG.info('Stato', o.stato) + SG.info('Giudizio', o.giudizio) + '</div>' +
      '<div class="divider"></div><div class="note-box">' + esc(o.note || 'Nessuna nota.') + '</div>' +
      '<div class="divider"></div><div class="chiprow"><button class="btn ghost" data-action="close-modal">Chiudi</button></div>' +
      '</div>';
    SG.openModal('Osservazione', body, '');
  };
  SG.markRead = function (id) {
    var n = SG.byId(SG.DB.notifications, id);
    if (n) { n.read = true; SG.saveDB(); SG.render(); }
  };
  SG.setShortlistStatus = function (id, status) {
    var s = SG.byId(SG.DB.shortlist, id);
    if (s) { s.stato = status; SG.saveDB(); SG.render(); }
  };
  SG.editPlayer = function (id) {
    var p = SG.player(id);
    if (!p) return;
    var body = '<div class="field-row">' + field('Nome', 'epNome', 'text', p.nome) + field('Cognome', 'epCognome', 'text', p.cognome) + '</div>' +
      '<div class="field-row">' + field('Data di nascita', 'epNascita', 'date', p.nascita) + selectField('Piede', 'epPiede', ['Destro', 'Sinistro', 'Ambidestro'], p.piede) + '</div>' +
      '<div class="field-row">' + selectField('Ruolo', 'epRuolo', SG.RUOLI, p.ruolo) + field('Sottoruolo', 'epSottoruolo', 'text', p.sottoruolo) + '</div>' +
      '<div class="field-row">' + selectField('Club', 'epClub', SG.DB.teams.map(function (t) { return { value: t.id, label: t.nome }; }), p.club) + selectField('Stato', 'epStato', SG.STATI, p.stato) + '</div>' +
      '<div class="field-row">' + selectField('Priorità', 'epPriorita', SG.PRIORITA, p.priorita) + field('Altezza (cm)', 'epAlt', 'number', p.altezza) + '</div>' +
      '<div class="field"><label>Note</label><textarea id="epNote" rows="2">' + esc(p.note) + '</textarea></div>';
    SG.openModal('Modifica giocatore', body, '<button class="btn ghost" data-action="close-modal">Annulla</button><button class="btn" data-action="update-player" data-id="' + p.id + '">Salva modifiche</button>', true);
  };
  SG.updatePlayer = function (id) {
    var p = SG.player(id);
    if (!p) return;
    p.nome = val('epNome'); p.cognome = val('epCognome'); p.nascita = val('epNascita'); p.piede = val('epPiede');
    p.ruolo = val('epRuolo'); p.sottoruolo = val('epSottoruolo'); p.club = val('epClub'); p.stato = val('epStato');
    p.priorita = val('epPriorita'); p.altezza = num('epAlt'); p.note = val('epNote');
    SG.saveDB(); SG.closeModal(); SG.toast('Giocatore aggiornato.', 'good'); SG.render();
  };

  /* ---------- AI assistant (locale, basato sui dati) ---------- */
  SG.aiSummary = function () {
    var p = SG.player(SG.state.aiPlayer || SG.DB.players[0].id);
    var obs = SG.DB.observations.filter(function (o) { return o.giocatore === p.id; });
    var reps = SG.DB.reports.filter(function (r) { return r.giocatore === p.id; });
    var last = obs[obs.length - 1];
    var out = 'Sintesi basata su ' + obs.length + ' osservazioni e ' + reps.length + ' report. ' +
      'Valutazione complessiva attuale: ' + SG.fmtScore(SG.overall(p)) + '/10. ' +
      'Punti di forza: ' + (p.puntiForza || 'non specificati') + '. ' +
      'Aree da approfondire: ' + (p.areeMiglioramento || 'non specificate') + '. ' +
      (last ? 'Ultima osservazione: ' + SG.fmtDate(last.data) + ' — ' + (last.giudizio || 'n.d.') + '.' : 'Nessuna osservazione recente.');
    var box = $('#aiResult');
    if (box) box.innerHTML = '<div class="summary-box">' + esc(out) + '</div>';
  };
  SG.aiCompare = function () {
    var out = 'Confronto disponibile per ' + SG.state.compare.length + ' giocatori. Dati mancanti: ' + (SG.state.compare.length === 0 ? 'nessun giocatore selezionato.' : 'nessuno.') + ' Contestualizza gli score: numero di osservazioni e date diverse.';
    var box = $('#aiResult');
    if (box) box.innerHTML = '<div class="summary-box">' + esc(out) + '</div>';
  };
  SG.aiGaps = function () {
    var out = 'Giocatori con meno di 2 osservazioni: ' + SG.DB.players.filter(function (p) { return SG.obsCount(p.id) < 2; }).length + '. Report in bozza: ' + SG.DB.reports.filter(function (r) { return r.stato === 'Bozza'; }).length + '. Rivalutazioni scadute: ' + SG.DB.players.filter(function (p) { return p.rivalutazione && p.rivalutazione < SG.todayISO(); }).length + '.';
    var box = $('#aiResult');
    if (box) box.innerHTML = '<div class="summary-box">' + esc(out) + '</div>';
  };

  /* ---------- eventi globali ---------- */
  SG.afterRender = function (route) {
    $$('[data-row="player"]').forEach(function (tr) {
      tr.addEventListener('click', function (e) {
        if (e.target.closest('input,button,a,select')) return;
        SG.go('#/player/' + tr.getAttribute('data-id'));
      });
    });
    $$('[data-filter]').forEach(function (el) {
      var key = el.getAttribute('data-filter');
      var view = route.view || SG.current.view;
      var handler = SG.debounce(function () {
        if (!SG.state.filters[view]) SG.state.filters[view] = {};
        SG.state.filters[view][key] = el.value;
        SG.render();
      }, 280);
      el.addEventListener('input', handler);
      el.addEventListener('change', function () {
        if (!SG.state.filters[view]) SG.state.filters[view] = {};
        SG.state.filters[view][key] = el.value;
        SG.render();
      });
    });
    $$('[data-action="update-player"]').forEach(function (b) {
      b.addEventListener('click', function () { SG.updatePlayer(b.getAttribute('data-id')); });
    });
    $$('[data-action="shortlist-status"]').forEach(function (sel) {
      sel.addEventListener('change', function () { SG.setShortlistStatus(sel.getAttribute('data-id'), sel.value); });
    });
    $$('.rating-input').forEach(function (group) {
      group.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b) return;
        $$('button', group).forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
      });
    });
  };
})();
