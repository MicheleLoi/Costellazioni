# Costellazioni

[Demo online](https://costellazioni-officina-9834.loimichele.chatgpt.site) · [Personalizza avatar](https://costellazioni-officina-9834.loimichele.chatgpt.site/#avatar) · [Profili](https://costellazioni-officina-9834.loimichele.chatgpt.site/#persone) · [Progetto degli incontri](INCONTRI.md) · [Principi etici](CARTA-ETICA.md) · [Scelte di design](SCELTE-DI-DESIGN.md)

Costellazioni è un progetto a codice aperto dedicato all’amicizia e all’accesso alla cultura. La pagina iniziale affianca la cerchia dei profili alla libreria comune. Il progetto è pensato per i 13–15 anni. Un fumetto può portare a una raccolta sul mare, e da lì a un film o a una stampa di Hokusai. La semplice consultazione è già una forma di partecipazione.

Questa è una **demo per adulti**. Le opere sono reali, le raccolte iniziali sono esempi e le persone e le loro conversazioni sono inventate. Non ci sono iscrizioni, scambi in rete tra visitatori, moderazione o assistenza in tempo reale. Per le prove si usano dati di fantasia.

## Profili e avatar

[Il mio profilo](https://costellazioni-officina-9834.loimichele.chatgpt.site/#profile) → [Personalizza avatar](https://costellazioni-officina-9834.loimichele.chatgpt.site/#avatar) apre l’editor. Il personaggio disegnato occupa il posto della foto profilo. Le cinque sezioni **Viso**, **Capelli**, **Vestiti**, **Accessori** e **Sfondo** offrono un’anteprima immediata. Si può annullare una modifica, ripristinare il ritratto originale o salvare per la sessione. Tutti gli elementi del ritratto sono disegni SVG originali incorporati nella pagina. Non si carica una foto.

L’avatar ha un pubblico proprio, inizialmente **Solo io**. Aprendo [La città incantata](https://costellazioni-officina-9834.loimichele.chatgpt.site/#incroci/treno) si ritrovano i ritratti di Eli, Dani, Teo e Ira. Una firma con il solo pseudonimo di una raccolta resta separata dal profilo.

[Contatti e sicurezza](https://costellazioni-officina-9834.loimichele.chatgpt.site/#sicurezza) consente di silenziare, bloccare e simulare una segnalazione. Gli [scenari](https://costellazioni-officina-9834.loimichele.chatgpt.site/#scenari) provano la gestione del tutore a 13 e 14 anni e quella autonoma a 15, sulla base della [proposta europea EU KIDS Act](https://digital-strategy.ec.europa.eu/it/faqs/kids-act-explained). La demo conta solo il tempo della pagina visibile. Non verifica età o autorizzazioni e non invia segnalazioni.

## Libreria e raccolte

La libreria comprende libri, fumetti, film, musica, videogiochi e arte. La ricerca considera il titolo, l’autore e le raccolte. Il filtro **Opere integrali online** distingue le opere consultabili per intero sui siti esterni dalle semplici schede.

Per aggiungere un’opera basta il titolo. Le raccolte possono mescolare linguaggi diversi e uno stesso titolo può comparire in più elenchi. I segnalibri restano personali.

Lo scambio fra persone avviene tramite file JSON. In una raccolta, **Scarica elenco** mostra i dati prima del download. Da **Raccolte → Da file** si può esaminare un elenco ricevuto e importarlo. **Importa** dentro una raccolta esistente permette di unire gli elenchi senza ripetere i titoli già presenti.

Il file contiene solo il nome della raccolta e, per ogni voce, titolo, tipo di opera e autore. Il profilo, gli appunti, i segnalibri e gli allegati restano fuori. Lo scambio del file è manuale. Chi riceve l’elenco può conservarne una copia.

## Incontri e profili

In [Incroci](https://costellazioni-officina-9834.loimichele.chatgpt.site/#incroci/journey) lo stesso videogioco compare in tre raccolte. Una conversazione riguarda una sola opera in una sola raccolta. È possibile leggere, salvare una conversazione, lasciare un appunto, rispondere o segnalare un altro titolo. Ogni nota può essere privata, senza firma, firmata con uno pseudonimo locale o collegata al profilo.

Alcune firme rimandano a profili di esempio. [Ira](https://costellazioni-officina-9834.loimichele.chatgpt.site/#persona/ira) ha scelto di mostrare interessi, raccolte e un suo testo. La cronologia delle conversazioni resta fuori dal profilo.

[Il mio profilo](https://costellazioni-officina-9834.loimichele.chatgpt.site/#profile) raccoglie avatar, soprannome, presentazione, interessi, raccolte e lavori facoltativi. Ciascuna voce parte da **Solo io**. La sua etichetta permette di scegliere singole persone o la propria cerchia di contatti autorizzati. **Vedi come…** consente di controllare l’effetto per ogni persona. Le modifiche al contenuto riportano quella voce a **Solo io**. Il pubblico di una raccolta vede l’elenco dei titoli. I lavori collegati hanno ciascuno il proprio pubblico. Si può mostrare titolo e testo tenendo il file per sé. Per includere il file occorre selezionare la casella apposita, anche dopo un cambio di destinatari. La simulazione è locale e chi usa la stessa pagina può cambiare punto di vista.

Da **Incroci** si può usare [Vedi come… su Journey](https://costellazioni-officina-9834.loimichele.chatgpt.site/#vista/other/journey) per controllare quali raccolte del proprio profilo sono visibili da quell’opera. Il collegamento riapre il profilo con lo stesso punto di vista. **Torna a Solo io** ritira la singola voce da entrambe le anteprime.

Il documento [Incontri intorno alle opere](INCONTRI.md) illustra l’ipotesi sugli oggetti di confine, i casi di prova e i limiti della simulazione.

## Tavoli

Nei tavoli simulati si può partire da un’opera o lasciare libero l’argomento. Anche la sola lettura consente di partecipare. Il passaggio da una a due e poi a tre persone richiede il consenso di tutti. Al cambio dei partecipanti i contributi tornano privati.

La sezione **Per gli adulti** conserva l’archivio delle attività guidate delle versioni precedenti.

## Uso locale e dati

Dopo aver scaricato ed estratto il repository, basta aprire [index.html](index.html) in un browser. La pagina contiene il catalogo iniziale, la logica, gli stili, i caratteri e le illustrazioni. Funziona offline. I collegamenti alle opere e alle fonti richiedono una connessione.

Ricaricare la pagina cancella i dati della sessione. Gli elenchi già scaricati rimangono sul dispositivo. La demo non pubblica le aggiunte e non le sincronizza con altri browser.

## Verifica e licenza

Dalla radice del repository, con Node.js 22 o successivo, il comando `node verifica.cjs` esegue i test con un DOM simulato. Copre catalogo, ricerca, segnalibri, raccolte, importazione ed esportazione, incroci, conversazioni, profili, editor degli avatar, blocco, limiti di tempo, pubblico per singola voce, allegati, tavoli, consensi, cancellazione e archivio. Restano da verificare in un browser reale la resa mobile, il focus da tastiera e la lettura assistita.

Costellazioni adatta componenti di Skillagram di Michele Loi e mantiene una propria cronologia. Il codice è rilasciato sotto [AGPL-3.0](LICENSE.txt). I caratteri incorporati sono distribuiti con le rispettive licenze OFL di [DM Sans](dm-sans-OFL.txt), [Nunito](nunito-OFL.txt) e [Fraunces](fraunces-OFL.txt).
