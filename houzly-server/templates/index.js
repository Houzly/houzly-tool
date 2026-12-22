/**
 * Registro dei template contrattuali.
 *
 * VERSIONE_ATTIVA è quella usata per ogni nuova pratica.
 * Le versioni vecchie restano qui per sempre: servono a rigenerare o rileggere
 * un contratto firmato anni prima. Non si modifica mai un file già usato da
 * una pratica: si crea la versione successiva.
 *
 * 1.5 → prima versione operativa.
 * 1.6 → art. 11-bis riscritto: la commissione dell'art. 7 è unica e totale,
 *       i servizi accessori (verde e piscina) si attivano singolarmente e non
 *       comportano alcuna commissione aggiuntiva.
 * 1.7 → comproprietà: le parti in epigrafe diventano più d'una con le rispettive
 *       quote, documento d'identità e visura diventano obbligatori (art. 5.1),
 *       l'IBAN entra nell'art. 9 con accredito unico o suddiviso per quota.
 * 1.8 → art. 5.1: il documento d'identità va acquisito fronte e retro.
 * 1.9 → condizioni variabili decise da Houzly alla creazione: durata, regime IVA
 *       sul compenso, art. 8 sdoppiato (persona fisica con ritenuta 21% /
 *       soggetto d'impresa che fattura in proprio), art. 20 pattuizioni
 *       particolari con clausola di prevalenza. Campi anagrafici separati.
 * 2.0 → rinnovi: premessa g) che richiama il contratto rinnovato, art. 4.1 a
 *       scadenza fissa senza rinnovo tacito, articoli aggiuntivi numerati
 *       nell'art. 20, ognuno con l'eventuale approvazione specifica.
 * 2.1 → pulizie: artt. 7.3-7.5 (costo pagato dall'ospite, partita di giro,
 *       esempio numerico), artt. 7.1 e 8.3 con pulizie e tassa di soggiorno
 *       escluse dalla base, voce del report "Pulizie pagate dall'ospite".
 * 2.2 → art. 11-bis.1: apertura e chiusura stagionale della piscina escluse
 *       dal servizio, a cura e carico del Mandante.
 * 2.3 → art. 11-bis riscritto: il servizio verde e piscina è solo cura
 *       ordinaria e pulizia; impianti, irrigazione, apertura e chiusura della
 *       piscina e interventi straordinari restano al Mandante (11-bis.2).
 */

const v15 = require('./mandato-v1.5');
const v16 = require('./mandato-v1.6');
const v17 = require('./mandato-v1.7');
const v18 = require('./mandato-v1.8');
const v19 = require('./mandato-v1.9');
const v20 = require('./mandato-v2.0');
const v21 = require('./mandato-v2.1');
const v22 = require('./mandato-v2.2');
const v23 = require('./mandato-v2.3');

const TEMPLATES = {
  '1.5': v15,
  '1.6': v16,
  '1.7': v17,
  '1.8': v18,
  '1.9': v19,
  '2.0': v20,
  '2.1': v21,
  '2.2': v22,
  '2.3': v23,
};

const VERSIONE_ATTIVA = '2.3';

function getTemplate(versione = VERSIONE_ATTIVA) {
  const t = TEMPLATES[versione];
  if (!t) throw new Error(`Template contratto versione "${versione}" non trovato`);
  return t;
}

module.exports = { getTemplate, VERSIONE_ATTIVA, TEMPLATES };
