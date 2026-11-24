/* ScoutGest — dati demo (seed) */
(function () {
  'use strict';
  var SG = window.SG;

  SG.seedDB = function () {
    var T = {
      curi: 't_curi', fano: 't_fano', siena: 't_siena', perugia: 't_perugia',
      ternana: 't_ternana', cesena: 't_cesena', pescara: 't_pescara', recanatese: 't_recanatese'
    };
    var C = {
      serieD: 'c_d', serieC: 'c_c', primavera: 'c_pr', u17: 'c_u17', u19: 'c_u19'
    };
    var S = {
      marco: 's_marco', luca: 's_luca', giulia: 's_giulia', andrea: 's_andrea', paolo: 's_paolo'
    };
    var P = {
      rossi: 'p_rossi', bianchi: 'p_bianchi', ricci: 'p_ricci', galli: 'p_galli',
      conti: 'p_conti', moretti: 'p_moretti', ferrari: 'p_ferrari', romano: 'p_romano',
      cozzi: 'p_cozzi', bernardi: 'p_bernardi', testa: 'p_testa', lodi: 'p_lodi'
    };

    var teams = [
      { id: T.curi, nome: 'Renato Curi Angullara', citta: 'Pescara', paese: 'Italia', competizione: 'Serie D', categoria: 'Prima squadra', allenatore: 'M. D\'Agostino', logo: '' },
      { id: T.fano, nome: 'Fano Calcio', citta: 'Fano', paese: 'Italia', competizione: 'Serie D', categoria: 'Prima squadra', allenatore: 'S. Mancini', logo: '' },
      { id: T.siena, nome: 'Siena FC', citta: 'Siena', paese: 'Italia', competizione: 'Serie C', categoria: 'Prima squadra', allenatore: 'R. Bianchi', logo: '' },
      { id: T.perugia, nome: 'Perugia Calcio', citta: 'Perugia', paese: 'Italia', competizione: 'Serie C', categoria: 'Prima squadra', allenatore: 'L. Ferretti', logo: '' },
      { id: T.ternana, nome: 'Ternana', citta: 'Terni', paese: 'Italia', competizione: 'Serie C', categoria: 'Prima squadra', allenatore: 'C. Lucarelli', logo: '' },
      { id: T.cesena, nome: 'Cesena FC', citta: 'Cesena', paese: 'Italia', competizione: 'Serie C', categoria: 'Prima squadra', allenatore: 'D. Viali', logo: '' },
      { id: T.pescara, nome: 'Pescara', citta: 'Pescara', paese: 'Italia', competizione: 'Primavera', categoria: 'Primavera', allenatore: 'E. Ferrari', logo: '' },
      { id: T.recanatese, nome: 'Recanatese', citta: 'Recanati', paese: 'Italia', competizione: 'Serie D', categoria: 'Prima squadra', allenatore: 'G. Pagliari', logo: '' }
    ];

    var competitions = [
      { id: C.serieD, nome: 'Serie D', paese: 'Italia', livello: 'Semi-professionistico', categoria: 'Prima squadra', stagione: '2026/27', girone: 'Girone F', squadre: 18 },
      { id: C.serieC, nome: 'Serie C', paese: 'Italia', livello: 'Professionistico', categoria: 'Prima squadra', stagione: '2026/27', girone: 'Girone B', squadre: 20 },
      { id: C.primavera, nome: 'Primavera 1', paese: 'Italia', livello: 'Giovanile', categoria: 'Primavera', stagione: '2026/27', girone: 'Girone A', squadre: 16 },
      { id: C.u17, nome: 'Under 17', paese: 'Italia', livello: 'Giovanile', categoria: 'U17', stagione: '2026/27', girone: 'Girone C', squadre: 14 },
      { id: C.u19, nome: 'Under 19', paese: 'Italia', livello: 'Giovanile', categoria: 'U19', stagione: '2026/27', girone: 'Girone B', squadre: 14 }
    ];

    var scouts = [
      { id: S.marco, nome: 'Marco Lazzeri', ruolo: 'Head of Scouting', area: 'Abruzzo', email: 'marco.lazzeri@scoutgest.it', telefono: '+39 333 120 4471', account: 'Attivo', competenze: ['Centrocampisti', 'Prima squadra', 'Serie C/D'] },
      { id: S.luca, nome: 'Luca Marchetti', ruolo: 'Scout', area: 'Marche', email: 'luca.marchetti@scoutgest.it', telefono: '+39 340 882 1190', account: 'Attivo', competenze: ['Difensori', 'Giovanili'] },
      { id: S.giulia, nome: 'Giulia Fontana', ruolo: 'Responsabile area', area: 'Toscana', email: 'giulia.fontana@scoutgest.it', telefono: '+39 347 551 8802', account: 'Attivo', competenze: ['Attaccanti', 'U17-U19'] },
      { id: S.andrea, nome: 'Andrea Rossi', ruolo: 'Video Scout', area: 'Lazio', email: 'andrea.rossi@scoutgest.it', telefono: '+39 328 664 2277', account: 'Attivo', competenze: ['Video analysis', 'Portieri'] },
      { id: S.paolo, nome: 'Paolo Venturi', ruolo: 'Viewer', area: 'Umbria', email: 'paolo.venturi@scoutgest.it', telefono: '+39 366 220 7781', account: 'Attivo', competenze: ['Consultazione'] }
    ];

    var players = [
      {
        id: P.rossi, nome: 'Matteo', cognome: 'Rossi', nascita: '2007-03-14', nazionalita: 'Italia', secondaNazionalita: '',
        altezza: 181, peso: 72, piede: 'Destro', ruolo: 'Centrocampista', sottoruolo: 'Regista',
        club: T.curi, squadra: 'Renato Curi Angullara', campionato: C.serieD, categoria: 'Prima squadra',
        scout: S.marco, dataScoperta: '2026-02-10', stato: 'Monitoraggio', priorita: 'Alta',
        tags: ['Interessante', 'Alto potenziale', 'Progressione'],
        ratings: { tecnica: 7.4, tattica: 7.8, fisico: 6.6, mentalita: 7.2 },
        parametri: { controllo: 7, passaggio: 8, dribbling: 7, conduzione: 7, finalizzazione: 6, posizionamento: 8, visione: 8, decisioni: 7, movimenti: 7, velocita: 6, forza: 6, agilita: 7, resistenza: 7, coordinazione: 7, personalita: 7, concentrazione: 8, leadership: 7, competitivita: 7 },
        puntiForza: 'Visione di gioco, lettura della seconda fase, qualità del passaggio filtrante.',
        areeMiglioramento: 'Duelli aerei, aggressività nel recupero, gestione del ritmo sotto pressione.',
        potenziale: 8.4, note: 'Giocatore che cresce molto con il contesto. Da rivedere contro avversari di livello superiore.',
        createdAt: '2026-02-10'
      },
      {
        id: P.bianchi, nome: 'Luca', cognome: 'Bianchi', nascita: '2006-11-02', nazionalita: 'Italia', secondaNazionalita: '',
        altezza: 176, peso: 68, piede: 'Sinistro', ruolo: 'Attaccante', sottoruolo: 'Ala',
        club: T.fano, squadra: 'Fano Calcio', campionato: C.serieD, categoria: 'Prima squadra',
        scout: S.luca, dataScoperta: '2026-03-04', stato: 'Shortlist', priorita: 'Urgente',
        tags: ['Tecnico', 'Dinamico', 'Pronto per il salto'],
        ratings: { tecnica: 8.1, tattica: 7.1, fisico: 7.6, mentalita: 7.4 },
        parametri: { controllo: 8, passaggio: 7, dribbling: 9, conduzione: 8, finalizzazione: 7, posizionamento: 7, visione: 7, decisioni: 7, movimenti: 8, velocita: 9, forza: 7, agilita: 8, resistenza: 7, coordinazione: 8, personalita: 7, concentrazione: 7, leadership: 6, competitivita: 8 },
        puntiForza: 'Uno contro uno, cambio di passo, attacco dello spazio in profondità.',
        areeMiglioramento: 'Scelta nell\'ultimo passaggio, contributo difensivo, continuità nel secondo tempo.',
        potenziale: 8.8, note: 'Profilo già pronto per una categoria superiore. Verificare personalità in partite decisive.',
        createdAt: '2026-03-04'
      },
      {
        id: P.ricci, nome: 'Alessandro', cognome: 'Ricci', nascita: '2008-06-21', nazionalita: 'Italia', secondaNazionalita: '',
        altezza: 187, peso: 78, piede: 'Destro', ruolo: 'Difensore', sottoruolo: 'Centrale',
        club: T.siena, squadra: 'Siena FC', campionato: C.serieC, categoria: 'Prima squadra',
        scout: S.giulia, dataScoperta: '2026-01-18', stato: 'Da osservare', priorita: 'Media',
        tags: ['Versatile', 'Leader'],
        ratings: { tecnica: 6.6, tattica: 7.4, fisico: 7.9, mentalita: 7.6 },
        parametri: { controllo: 6, passaggio: 7, dribbling: 6, conduzione: 6, finalizzazione: 4, posizionamento: 8, visione: 6, decisioni: 7, movimenti: 7, velocita: 7, forza: 9, agilita: 6, resistenza: 8, coordinazione: 7, personalita: 8, concentrazione: 8, leadership: 9, competitivita: 8 },
        puntiForza: 'Duelli aerei, leadership, anticipo sul primo palo.',
        areeMiglioramento: 'Costruzione dal basso, rapidità nelle transizioni, uso del piede debole.',
        potenziale: 7.9, note: 'Difensore solido, da verificare contro attaccanti veloci.',
        createdAt: '2026-01-18'
      },
      {
        id: P.galli, nome: 'Davide', cognome: 'Galli', nascita: '2009-09-09', nazionalita: 'Italia', secondaNazionalita: '',
        altezza: 173, peso: 63, piede: 'Ambidestro', ruolo: 'Centrocampista', sottoruolo: 'Mezzala',
        club: T.perugia, squadra: 'Perugia Calcio', campionato: C.primavera, categoria: 'Primavera',
        scout: S.marco, dataScoperta: '2026-04-22', stato: 'Osservato', priorita: 'Media',
        tags: ['Under radar', 'Progressione'],
        ratings: { tecnica: 7.2, tattica: 7.5, fisico: 7.0, mentalita: 7.0 },
        parametri: { controllo: 7, passaggio: 8, dribbling: 7, conduzione: 7, finalizzazione: 6, posizionamento: 7, visione: 8, decisioni: 7, movimenti: 8, velocita: 7, forza: 6, agilita: 7, resistenza: 7, coordinazione: 7, personalita: 7, concentrazione: 7, leadership: 6, competitivita: 7 },
        puntiForza: 'Inserimenti senza palla, ampiezza del passo, tecnica in spazi stretti.',
        areeMiglioramento: 'Forza nei contrasti, continuità di rendimento.',
        potenziale: 8.1, note: 'Prima osservazione positiva, da rivedere in altre due partite.',
        createdAt: '2026-04-22'
      },
      {
        id: P.conti, nome: 'Federico', cognome: 'Conti', nascita: '2005-12-30', nazionalita: 'Italia', secondaNazionalita: 'Argentina',
        altezza: 184, peso: 76, piede: 'Sinistro', ruolo: 'Attaccante', sottoruolo: 'Punta centrale',
        club: T.ternana, squadra: 'Ternana', campionato: C.serieC, categoria: 'Prima squadra',
        scout: S.giulia, dataScoperta: '2025-11-12', stato: 'Priorità alta', priorita: 'Urgente',
        tags: ['Alto potenziale', 'Pronto per il salto'],
        ratings: { tecnica: 7.7, tattica: 7.0, fisico: 8.2, mentalita: 7.3 },
        parametri: { controllo: 8, passaggio: 7, dribbling: 7, conduzione: 7, finalizzazione: 9, posizionamento: 8, visione: 6, decisioni: 7, movimenti: 8, velocita: 8, forza: 8, agilita: 7, resistenza: 7, coordinazione: 8, personalita: 7, concentrazione: 7, leadership: 7, competitivita: 8 },
        puntiForza: 'Fiuto del gol, attacco della profondità, protezione del pallone.',
        areeMiglioramento: 'Partecipazione al gioco, pressing organizzato.',
        potenziale: 8.6, note: 'Bomber della categoria. Da valutare contesto e contratto.',
        createdAt: '2025-11-12'
      },
      {
        id: P.moretti, nome: 'Simone', cognome: 'Moretti', nascita: '2008-04-08', nazionalita: 'Italia', secondaNazionalita: '',
        altezza: 190, peso: 80, piede: 'Destro', ruolo: 'Portiere', sottoruolo: 'Portiere moderno',
        club: T.cesena, squadra: 'Cesena FC', campionato: C.serieC, categoria: 'Prima squadra',
        scout: S.andrea, dataScoperta: '2026-02-28', stato: 'Monitoraggio', priorita: 'Alta',
        tags: ['Interessante', 'Versatile'],
        ratings: { tecnica: 7.3, tattica: 7.0, fisico: 7.5, mentalita: 7.2 },
        parametri: { presa: 8, riflessi: 8, uscite: 7, piedi: 7, area: 7, posizionamento: 7, comunicazione: 7, costruzione: 7, esplosivita: 8, reattivita: 8, stabilita: 7, concentrazione: 7, personalita: 7, leadership: 7, competitivita: 7 },
        puntiForza: 'Riflessi, sicurezza nelle uscite alte, piede educato.',
        areeMiglioramento: 'Gestione dell\'area piccola, comunicazione con la linea difensiva.',
        potenziale: 8.0, note: 'Portiere moderno, profilo interessante per il futuro.',
        createdAt: '2026-02-28'
      },
      {
        id: P.ferrari, nome: 'Lorenzo', cognome: 'Ferrari', nascita: '2007-07-15', nazionalita: 'Italia', secondaNazionalita: '',
        altezza: 178, peso: 70, piede: 'Destro', ruolo: 'Difensore', sottoruolo: 'Terzino',
        club: T.pescara, squadra: 'Pescara Primavera', campionato: C.primavera, categoria: 'Primavera',
        scout: S.luca, dataScoperta: '2026-05-02', stato: 'Da osservare', priorita: 'Bassa',
        tags: ['Dinamico', 'Under radar'],
        ratings: { tecnica: 6.9, tattica: 7.0, fisico: 7.4, mentalita: 6.8 },
        parametri: { controllo: 7, passaggio: 7, dribbling: 7, conduzione: 7, finalizzazione: 5, posizionamento: 7, visione: 6, decisioni: 7, movimenti: 7, velocita: 8, forza: 7, agilita: 8, resistenza: 8, coordinazione: 7, personalita: 6, concentrazione: 7, leadership: 6, competitivita: 7 },
        puntiForza: 'Corsa, sovrapposizioni, intensità.',
        areeMiglioramento: 'Tempi di copertura, scelta del cross, posizionamento difensivo.',
        potenziale: 7.6, note: 'Profilo da monitorare, ancora discontinuo.',
        createdAt: '2026-05-02'
      },
      {
        id: P.romano, nome: 'Gabriele', cognome: 'Romano', nascita: '2009-01-25', nazionalita: 'Italia', secondaNazionalita: '',
        altezza: 175, peso: 66, piede: 'Sinistro', ruolo: 'Centrocampista', sottoruolo: 'Trequartista',
        club: T.curi, squadra: 'Renato Curi Angullara', campionato: C.u17, categoria: 'U17',
        scout: S.marco, dataScoperta: '2026-06-11', stato: 'Segnalato', priorita: 'Media',
        tags: ['Tecnico', 'Alto potenziale'],
        ratings: { tecnica: 7.6, tattica: 7.2, fisico: 6.4, mentalita: 6.9 },
        parametri: { controllo: 8, passaggio: 8, dribbling: 8, conduzione: 7, finalizzazione: 6, posizionamento: 7, visione: 8, decisioni: 7, movimenti: 7, velocita: 6, forza: 5, agilita: 7, resistenza: 6, coordinazione: 7, personalita: 7, concentrazione: 7, leadership: 6, competitivita: 7 },
        puntiForza: 'Tecnica, visione, calcio a due tocchi.',
        areeMiglioramento: 'Fisico, intensità, contrasti.',
        potenziale: 8.7, note: 'Molto interessante per la fascia d\'età, da seguire con continuità.',
        createdAt: '2026-06-11'
      },
      {
        id: P.cozzi, nome: 'Edoardo', cognome: 'Cozzi', nascita: '2006-08-19', nazionalita: 'Italia', secondaNazionalita: '',
        altezza: 180, peso: 74, piede: 'Destro', ruolo: 'Centrocampista', sottoruolo: 'Mediano',
        club: T.recanatese, squadra: 'Recanatese', campionato: C.serieD, categoria: 'Prima squadra',
        scout: S.luca, dataScoperta: '2026-03-19', stato: 'Decisione', priorita: 'Alta',
        tags: ['Interessante', 'Pronto per il salto'],
        ratings: { tecnica: 7.0, tattica: 7.7, fisico: 7.8, mentalita: 7.9 },
        parametri: { controllo: 7, passaggio: 7, dribbling: 6, conduzione: 7, finalizzazione: 5, posizionamento: 9, visione: 7, decisioni: 8, movimenti: 8, velocita: 7, forza: 8, agilita: 6, resistenza: 9, coordinazione: 7, personalita: 8, concentrazione: 8, leadership: 8, competitivita: 9 },
        puntiForza: 'Schermo davanti alla difesa, intensità, leadership.',
        areeMiglioramento: 'Ritmo di gioco, smarcamento.',
        potenziale: 7.8, note: 'Giocatore pronto per il salto di categoria, da valutare economicamente.',
        createdAt: '2026-03-19'
      },
      {
        id: P.bernardi, nome: 'Riccardo', cognome: 'Bernardi', nascita: '2008-12-05', nazionalita: 'Italia', secondaNazionalita: '',
        altezza: 182, peso: 75, piede: 'Destro', ruolo: 'Attaccante', sottoruolo: 'Seconda punta',
        club: T.siena, squadra: 'Siena FC', campionato: C.serieC, categoria: 'Prima squadra',
        scout: S.giulia, dataScoperta: '2026-04-30', stato: 'Da osservare', priorita: 'Media',
        tags: ['Tecnico', 'Fragilità'],
        ratings: { tecnica: 7.5, tattica: 6.8, fisico: 6.9, mentalita: 6.6 },
        parametri: { controllo: 8, passaggio: 7, dribbling: 8, conduzione: 7, finalizzazione: 7, posizionamento: 7, visione: 7, decisioni: 6, movimenti: 7, velocita: 7, forza: 6, agilita: 8, resistenza: 6, coordinazione: 7, personalita: 6, concentrazione: 6, leadership: 5, competitivita: 6 },
        puntiForza: 'Tecnica, dribbling, fantasia.',
        areeMiglioramento: 'Continuità, resistenza, gestione della frustrazione.',
        potenziale: 7.7, note: 'Talento da verificare, con margini di crescita.',
        createdAt: '2026-04-30'
      },
      {
        id: P.testa, nome: 'Andrea', cognome: 'Testa', nascita: '2007-02-17', nazionalita: 'Italia', secondaNazionalita: '',
        altezza: 179, peso: 71, piede: 'Destro', ruolo: 'Difensore', sottoruolo: 'Wing-back',
        club: T.fano, squadra: 'Fano Calcio', campionato: C.serieD, categoria: 'Prima squadra',
        scout: S.marco, dataScoperta: '2026-05-25', stato: 'Shortlist', priorita: 'Media',
        tags: ['Dinamico', 'Versatile'],
        ratings: { tecnica: 7.1, tattica: 7.2, fisico: 7.9, mentalita: 7.0 },
        parametri: { controllo: 7, passaggio: 7, dribbling: 7, conduzione: 7, finalizzazione: 5, posizionamento: 7, visione: 7, decisioni: 7, movimenti: 8, velocita: 8, forza: 7, agilita: 8, resistenza: 9, coordinazione: 7, personalita: 7, concentrazione: 7, leadership: 7, competitivita: 8 },
        puntiForza: 'Corsa, costanza, doppia fase.',
        areeMiglioramento: 'Cross, lettura difensiva in area.',
        potenziale: 7.9, note: 'Profilo adatto a un sistema con esterni a tutta fascia.',
        createdAt: '2026-05-25'
      },
      {
        id: P.lodi, nome: 'Pietro', cognome: 'Lodi', nascita: '2009-10-03', nazionalita: 'Italia', secondaNazionalita: '',
        altezza: 171, peso: 62, piede: 'Sinistro', ruolo: 'Attaccante', sottoruolo: 'Ala',
        club: T.perugia, squadra: 'Perugia Primavera', campionato: C.u19, categoria: 'U19',
        scout: S.giulia, dataScoperta: '2026-07-08', stato: 'Segnalato', priorita: 'Bassa',
        tags: ['Tecnico', 'Under radar'],
        ratings: { tecnica: 7.3, tattica: 6.6, fisico: 6.5, mentalita: 6.8 },
        parametri: { controllo: 8, passaggio: 7, dribbling: 8, conduzione: 7, finalizzazione: 6, posizionamento: 6, visione: 7, decisioni: 6, movimenti: 7, velocita: 7, forza: 5, agilita: 8, resistenza: 6, coordinazione: 7, personalita: 6, concentrazione: 7, leadership: 6, competitivita: 7 },
        puntiForza: 'Tecnica, dribbling, calcio in spazi stretti.',
        areeMiglioramento: 'Fisico, scelta di tempo, contributo difensivo.',
        potenziale: 8.2, note: 'Prima segnalazione, da verificare con altre osservazioni.',
        createdAt: '2026-07-08'
      }
    ];

    var matches = [
      { id: 'm_1', data: '2026-11-08', ora: '15:00', casa: T.curi, trasferta: T.recanatese, competizione: C.serieD, campo: 'Stadio P. Romagnoli', scouts: [S.marco], stato: 'Completata', target: [P.rossi, P.cozzi], risultato: '2-1' },
      { id: 'm_2', data: '2026-11-15', ora: '14:30', casa: T.fano, trasferta: T.curi, competizione: C.serieD, campo: 'Stadio Mancini', scouts: [S.luca], stato: 'Programmata', target: [P.bianchi, P.testa], risultato: '' },
      { id: 'm_3', data: '2026-11-22', ora: '15:00', casa: T.siena, trasferta: T.perugia, competizione: C.serieC, campo: 'Stadio Artemio Franchi', scouts: [S.giulia], stato: 'Programmata', target: [P.ricci, P.bernardi], risultato: '' },
      { id: 'm_4', data: '2026-11-29', ora: '15:00', casa: T.ternana, trasferta: T.cesena, competizione: C.serieC, campo: 'Stadio Libero Liberati', scouts: [S.giulia, S.andrea], stato: 'Programmata', target: [P.conti, P.moretti], risultato: '' },
      { id: 'm_5', data: '2026-12-06', ora: '11:00', casa: T.pescara, trasferta: T.curi, competizione: C.primavera, campo: 'Campo C. Pescara', scouts: [S.luca], stato: 'Programmata', target: [P.ferrari, P.galli], risultato: '' },
      { id: 'm_6', data: '2026-10-25', ora: '15:00', casa: T.curi, trasferta: T.fano, competizione: C.serieD, campo: 'Stadio P. Romagnoli', scouts: [S.marco], stato: 'Completata', target: [P.rossi, P.bianchi], risultato: '1-1' }
    ];

    var observations = [
      { id: 'o_1', giocatore: P.rossi, data: '2026-11-08', partita: 'm_1', scout: S.marco, tipo: 'Live', stato: 'Completata', minuti: 90, ruolo: 'Regista', valutazione: 7.2, note: 'Ottima gestione del possesso, sempre orientato. Qualche difficoltà nei duelli aerei.', impressione: 'Giocatore intelligente, il cervello della squadra.', tecnica: 7.4, tattica: 7.8, fisico: 6.6, mentalita: 7.2, giudizio: 'Da monitorare', rivalutazione: '2026-12-15', shortlist: true, quick: false, createdAt: '2026-11-08' },
      { id: 'o_2', giocatore: P.bianchi, data: '2026-10-25', partita: 'm_6', scout: S.luca, tipo: 'Live', stato: 'Completata', minuti: 88, ruolo: 'Ala sinistra', valutazione: 7.8, note: 'Nel primo tempo ha creato due occasioni da gol. Nel secondo tempo è calato fisicamente.', impressione: 'Impatto importante sulla partita, tecnica sopra la media.', tecnica: 8.1, tattica: 7.1, fisico: 7.6, mentalita: 7.4, giudizio: 'Interessante', rivalutazione: '2026-12-01', shortlist: true, quick: false, createdAt: '2026-10-25' },
      { id: 'o_3', giocatore: P.cozzi, data: '2026-11-08', partita: 'm_1', scout: S.marco, tipo: 'Live', stato: 'Completata', minuti: 90, ruolo: 'Mediano', valutazione: 7.5, note: 'Schermo davanti alla difesa, grande intensità. Pochi errori in uscita.', impressione: 'Giocatore di personalità, pronto per il salto.', tecnica: 7.0, tattica: 7.7, fisico: 7.8, mentalita: 7.9, giudizio: 'Raccomandato', rivalutazione: '2027-01-10', shortlist: true, quick: false, createdAt: '2026-11-08' },
      { id: 'o_4', giocatore: P.ricci, data: '2026-09-20', partita: '', scout: S.giulia, tipo: 'Video', stato: 'Completata', minuti: 90, ruolo: 'Centrale', valutazione: 7.1, note: 'Solido nei duelli aerei, da rivedere nella costruzione dal basso.', impressione: 'Profilo fisico interessante.', tecnica: 6.6, tattica: 7.4, fisico: 7.9, mentalita: 7.6, giudizio: 'Da osservare nuovamente', rivalutazione: '2026-12-20', shortlist: false, quick: false, createdAt: '2026-09-20' },
      { id: 'o_5', giocatore: P.conti, data: '2026-10-12', partita: '', scout: S.giulia, tipo: 'Live', stato: 'Completata', minuti: 90, ruolo: 'Punta', valutazione: 8.0, note: 'Due gol, uno su rigore. Sempre nel posto giusto.', impressione: 'Bomber vero, da verificare contro difese più strutturate.', tecnica: 7.7, tattica: 7.0, fisico: 8.2, mentalita: 7.3, giudizio: 'Raccomandato', rivalutazione: '2026-12-05', shortlist: true, quick: false, createdAt: '2026-10-12' },
      { id: 'o_6', giocatore: P.romano, data: '2026-11-02', partita: '', scout: S.marco, tipo: 'Live', stato: 'Bozza', minuti: 70, ruolo: 'Trequartista', valutazione: 7.0, note: '32\' — riceve orientato, gioca rapidamente in avanti, buona scansione prima di ricevere.', impressione: 'Tecnico, da seguire.', tecnica: 7.6, tattica: 7.2, fisico: 6.4, mentalita: 6.9, giudizio: 'Interessante', rivalutazione: '', shortlist: false, quick: true, createdAt: '2026-11-02' },
      { id: 'o_7', giocatore: P.moretti, data: '2026-11-16', partita: 'm_4', scout: S.andrea, tipo: 'Video', stato: 'Completata', minuti: 90, ruolo: 'Portiere', valutazione: 7.4, note: 'Due interventi decisivi nel primo tempo. Buon piede sotto pressione.', impressione: 'Portiere moderno, profilo completo.', tecnica: 7.3, tattica: 7.0, fisico: 7.5, mentalita: 7.2, giudizio: 'Da monitorare', rivalutazione: '2027-01-15', shortlist: false, quick: false, createdAt: '2026-11-16' }
    ];

    var reports = [
      {
        id: 'r_1', giocatore: P.rossi, scout: S.marco, data: '2026-11-09', partita: 'm_1', stato: 'Approvato', valutazione: 7.2, potenziale: 8.4,
        raccomandazione: 'Raccomandato', profilo: 'Centrocampista centrale, regista, 19 anni, piede destro, altezza 181 cm.',
        contesto: 'Serie D, Girone F. Partita casalinga contro la Recanatese, campo in buone condizioni, avversario fisico e chiuso.',
        descrizione: 'Giocatore che gestisce i tempi della squadra, sempre disponibile al passaggio. Ha giocato con grande intelligenza tattica, calando solo negli ultimi 15 minuti.',
        tecnica: 'Primo controllo pulito, passaggio filtrante preciso, buona conduzione palla. Da migliorare il piede debole e la conclusione da fuori.',
        tattica: 'Eccellente lettura della seconda fase, si posiziona sempre tra le linee. Buona capacità di cambiare gioco.',
        fisico: 'Buona struttura, ma non ancora dominante nei duelli. Resistenza adeguata, velocità nella media.',
        mentale: 'Personalità solida, comunicativo con i compagni. Ha mantenuto la concentrazione anche nei momenti di difficoltà.',
        punti: 'Visione di gioco, lettura della seconda fase, qualità del passaggio filtrante.',
        aree: 'Duelli aerei, aggressività nel recupero, gestione del ritmo sotto pressione.',
        giudizio: 'Giocatore molto interessante per la categoria, con margini di crescita importanti. Da rivedere contro avversari di livello superiore prima di una valutazione definitiva.',
        versioni: 2, createdAt: '2026-11-09'
      },
      {
        id: 'r_2', giocatore: P.bianchi, scout: S.luca, data: '2026-10-26', partita: 'm_6', stato: 'Approvato', valutazione: 7.8, potenziale: 8.8,
        raccomandazione: 'Raccomandato', profilo: 'Ala sinistra, 20 anni, piede sinistro, altezza 176 cm.',
        contesto: 'Serie D, Girone F. Derby contro la Renato Curi Angullara, grande intensità e pubblico numeroso.',
        descrizione: 'Ha dominato la fascia nel primo tempo, creando due occasioni da gol. Nel secondo tempo è calato fisicamente, ma ha mantenuto la pericolosità.',
        tecnica: 'Uno contro uno eccellente, cambio di passo, dribbling nello stretto. Buona conclusione.',
        tattica: 'Attacca bene la profondità, ma deve migliorare la scelta nell\'ultimo passaggio.',
        fisico: 'Velocità e agilità sopra la media. Resistenza da migliorare.',
        mentale: 'Personalità forte, non si nasconde nei momenti difficili.',
        punti: 'Uno contro uno, cambio di passo, attacco dello spazio in profondità.',
        aree: 'Scelta nell\'ultimo passaggio, contributo difensivo, continuità nel secondo tempo.',
        giudizio: 'Profilo già pronto per una categoria superiore. Verificare personalità in partite decisive.',
        versioni: 1, createdAt: '2026-10-26'
      },
      {
        id: 'r_3', giocatore: P.cozzi, scout: S.marco, data: '2026-11-09', partita: 'm_1', stato: 'In revisione', valutazione: 7.5, potenziale: 7.8,
        raccomandazione: 'Raccomandato', profilo: 'Mediano, 20 anni, piede destro, altezza 180 cm.',
        contesto: 'Serie D, Girone F. Partita contro la Recanatese.',
        descrizione: 'Schermo davanti alla difesa, grande intensità e leadership. Ha coperto molto campo.',
        tecnica: 'Passaggio semplice ma preciso, buon controllo.',
        tattica: 'Eccellente posizionamento, grande lettura delle seconde palle.',
        fisico: 'Fisico pronto, resistenza elevata.',
        mentale: 'Leader carismatico, competitivo.',
        punti: 'Schermo davanti alla difesa, intensità, leadership.',
        aree: 'Ritmo di gioco, smarcamento.',
        giudizio: 'Giocatore pronto per il salto di categoria, da valutare economicamente.',
        versioni: 1, createdAt: '2026-11-09'
      },
      {
        id: 'r_4', giocatore: P.conti, scout: S.giulia, data: '2026-10-13', partita: '', stato: 'Bozza', valutazione: 8.0, potenziale: 8.6,
        raccomandazione: 'Interessante', profilo: 'Punta centrale, 21 anni, piede sinistro, altezza 184 cm.',
        contesto: 'Serie C, Girone B. Partita casalinga contro la Ternana.',
        descrizione: 'Due gol, uno su rigore. Sempre nel posto giusto, grande fiuto del gol.',
        tecnica: 'Finalizzazione eccellente, buon controllo.',
        tattica: 'Attacca bene la profondità, ma deve partecipare di più al gioco.',
        fisico: 'Fisico dominante, velocità buona.',
        mentale: 'Personalità da bomber.',
        punti: 'Fiuto del gol, attacco della profondità, protezione del pallone.',
        aree: 'Partecipazione al gioco, pressing organizzato.',
        giudizio: 'Bomber della categoria. Da valutare contesto e contratto.',
        versioni: 1, createdAt: '2026-10-13'
      }
    ];

    var shortlist = [
      { id: 'sl_1', giocatore: P.bianchi, stato: 'Shortlist', priorita: 'Urgente', scout: S.luca, ultimaOsservazione: '2026-10-25', nota: 'Profilo pronto per il salto.', createdAt: '2026-10-26' },
      { id: 'sl_2', giocatore: P.rossi, stato: 'Monitoraggio', priorita: 'Alta', scout: S.marco, ultimaOsservazione: '2026-11-08', nota: 'Rivalutare a dicembre.', createdAt: '2026-11-09' },
      { id: 'sl_3', giocatore: P.cozzi, stato: 'Decisione', priorita: 'Alta', scout: S.luca, ultimaOsservazione: '2026-11-08', nota: 'Valutare economicamente.', createdAt: '2026-11-09' },
      { id: 'sl_4', giocatore: P.conti, stato: 'Priorità alta', priorita: 'Urgente', scout: S.giulia, ultimaOsservazione: '2026-10-12', nota: 'Contratto in scadenza 2027.', createdAt: '2026-10-13' },
      { id: 'sl_5', giocatore: P.testa, stato: 'Shortlist', priorita: 'Media', scout: S.marco, ultimaOsservazione: '2026-05-25', nota: 'Doppia fase, profilo interessante.', createdAt: '2026-05-26' },
      { id: 'sl_6', giocatore: P.ricci, stato: 'Da osservare', priorita: 'Media', scout: S.giulia, ultimaOsservazione: '2026-09-20', nota: 'Da rivedere in costruzione.', createdAt: '2026-09-21' },
      { id: 'sl_7', giocatore: P.romano, stato: 'Da osservare', priorita: 'Media', scout: S.marco, ultimaOsservazione: '2026-11-02', nota: 'Giovane, alto potenziale.', createdAt: '2026-11-03' }
    ];

    var tasks = [
      { id: 'k_1', scout: S.marco, giocatore: P.rossi, partita: '', obiettivo: 'Rivalutazione completa dopo 3 mesi', priorita: 'Alta', scadenza: '2026-12-15', stato: 'Aperto', note: 'Concentrarsi su duelli aerei e gestione del ritmo.', createdAt: '2026-11-09' },
      { id: 'k_2', scout: S.luca, giocatore: P.bianchi, partita: 'm_2', obiettivo: 'Seconda osservazione live', priorita: 'Urgente', scadenza: '2026-11-15', stato: 'Aperto', note: 'Verificare continuità nel secondo tempo.', createdAt: '2026-11-01' },
      { id: 'k_3', scout: S.giulia, giocatore: P.conti, partita: 'm_4', obiettivo: 'Osservazione contro difesa strutturata', priorita: 'Alta', scadenza: '2026-11-29', stato: 'Aperto', note: 'Valutare partecipazione al gioco.', createdAt: '2026-11-10' },
      { id: 'k_4', scout: S.andrea, giocatore: P.moretti, partita: 'm_4', obiettivo: 'Video analysis completa', priorita: 'Media', scadenza: '2026-11-30', stato: 'Aperto', note: 'Clip su uscite e gioco con i piedi.', createdAt: '2026-11-12' },
      { id: 'k_5', scout: S.marco, giocatore: P.cozzi, partita: 'm_1', obiettivo: 'Report definitivo', priorita: 'Alta', scadenza: '2026-11-12', stato: 'Completato', note: '', createdAt: '2026-11-09' }
    ];

    var clips = [
      { id: 'v_1', giocatore: P.bianchi, partita: 'm_6', scout: S.luca, titolo: 'Uno contro uno fascia sinistra', tipo: 'Clip', categoria: 'Punto di forza', timestamp: '12:34', durata: '01:20', nota: 'Doppio dribbling e cross sul secondo palo.', createdAt: '2026-10-26' },
      { id: 'v_2', giocatore: P.rossi, partita: 'm_1', scout: S.marco, titolo: 'Passaggio filtrante 67\'', tipo: 'Clip', categoria: 'Punto di forza', timestamp: '67:12', durata: '00:45', nota: 'Apertura per l\'inserimento del terzino.', createdAt: '2026-11-09' },
      { id: 'v_3', giocatore: P.conti, partita: '', scout: S.giulia, titolo: 'Movimento su cross', tipo: 'Video partita', categoria: 'Tattica', timestamp: '23:40', durata: '02:10', nota: 'Attacco del primo palo, anticipo sul difensore.', createdAt: '2026-10-13' },
      { id: 'v_4', giocatore: P.moretti, partita: 'm_4', scout: S.andrea, titolo: 'Uscita alta 34\'', tipo: 'Clip', categoria: 'Punto di forza', timestamp: '34:02', durata: '00:30', nota: 'Uscita decisa su pallone in area.', createdAt: '2026-11-16' }
    ];

    var notifications = [
      { id: 'n_1', title: 'Incarico assegnato', text: 'Nuovo incarico per Luca Marchetti: osservazione live di Luca Bianchi.', cat: 'Incarichi', date: '2026-11-12', read: false, link: '#/scouts' },
      { id: 'n_2', title: 'Report da revisionare', text: 'Report di Andrea Cozzi in attesa di revisione.', cat: 'Report', date: '2026-11-11', read: false, link: '#/reports' },
      { id: 'n_3', title: 'Rivalutazione in scadenza', text: 'Matteo Rossi: rivalutazione prevista per il 15/12/2026.', cat: 'Giocatori', date: '2026-11-10', read: false, link: '#/player/p_rossi' },
      { id: 'n_4', title: 'Giocatore aggiunto alla shortlist', text: 'Andrea Testa è stato aggiunto alla shortlist.', cat: 'Giocatori', date: '2026-11-09', read: true, link: '#/shortlist' },
      { id: 'n_5', title: 'Partita imminente', text: 'Fano Calcio – Renato Curi Angullara il 15/11/2026 alle 14:30.', cat: 'Sistema', date: '2026-11-08', read: true, link: '#/matches' }
    ];

    var settings = {
      societa: { nome: 'ScoutGest Demo', logo: '', colori: 'Blu navy / Oro', struttura: 'Reparto scouting Abruzzo-Marche', competizioni: 'Serie C, Serie D, Primavera, U17, U19', aree: 'Abruzzo, Marche, Umbria, Toscana' },
      metodologia: { scala: '1-10', parametri: 'Tecnica, Tattica, Fisica, Mentalità', pesi: 'Tecnica 30%, Tattica 30%, Fisica 20%, Mentalità 20%', categorie: 'Prima squadra, Primavera, U17, U19', schedeRuolo: 'Portiere, Difensore, Centrocampista, Attaccante' },
      notifiche: { inApp: true, email: true, push: false, frequenza: 'Immediata' },
      profilo: { nome: 'Marco Lazzeri', email: 'marco.lazzeri@scoutgest.it', ruolo: 'Head of Scouting', lingua: 'Italiano', fuso: 'Europe/Rome' }
    };

    return {
      version: 2,
      teams: teams,
      competitions: competitions,
      scouts: scouts,
      players: players,
      matches: matches,
      observations: observations,
      reports: reports,
      shortlist: shortlist,
      tasks: tasks,
      clips: clips,
      notifications: notifications,
      settings: settings,
      tags: SG.TAGS.slice()
    };
  };
})();
