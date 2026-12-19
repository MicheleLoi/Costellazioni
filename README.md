# Costellazioni

[Demo online](https://costellazioni-officina-9834.loimichele.chatgpt.site) · [Principi etici](CARTA-ETICA.md) · [Scelte di design](SCELTE-DI-DESIGN.md)

Costellazioni è un progetto a codice aperto dedicato all’amicizia e all’accesso alla cultura. Si entra dalla libreria comune. Un fumetto può portare a una raccolta sul mare, e da lì a un film o a una stampa di Hokusai. La semplice consultazione è già una forma di partecipazione.

Questa è una **demo per adulti**. Le opere sono reali, le raccolte iniziali sono esempi e le persone ai tavoli sono simulate. Non ci sono iscrizioni, chat, moderazione o assistenza in tempo reale. Per le prove si usano dati di fantasia.

## Libreria e raccolte

La libreria comprende libri, fumetti, film, musica, videogiochi e arte. La ricerca considera il titolo, l’autore e le raccolte. Il filtro **Opere integrali online** distingue le opere consultabili per intero sui siti esterni dalle semplici schede.

Per aggiungere un’opera basta il titolo. Le raccolte possono mescolare linguaggi diversi e uno stesso titolo può comparire in più elenchi. I segnalibri restano personali.

Lo scambio fra persone avviene tramite file JSON. In una raccolta, **Scarica elenco** mostra i dati prima del download. Da **Raccolte → Da file** si può esaminare un elenco ricevuto e importarlo. **Importa** dentro una raccolta esistente permette di unire gli elenchi senza ripetere i titoli già presenti.

Il file contiene solo il nome della raccolta e, per ogni voce, titolo, tipo di opera e autore. Il profilo, gli appunti, i segnalibri e gli allegati restano fuori. Lo scambio del file è manuale. Chi riceve l’elenco può conservarne una copia.

## Spazio personale e tavoli

La presentazione, le passioni e i lavori personali sono facoltativi. Nei tavoli simulati si può partire da un’opera o lasciare libero l’argomento. Anche la sola lettura consente di partecipare. Il passaggio da una a due e poi a tre persone richiede il consenso di tutti. Al cambio dei partecipanti i contributi tornano privati.

La sezione **Per gli adulti** conserva l’archivio delle attività guidate delle versioni precedenti.

## Uso locale e dati

Dopo aver scaricato ed estratto il repository, basta aprire [index.html](index.html) in un browser. La pagina contiene il catalogo iniziale, la logica, gli stili, i caratteri e le illustrazioni. Funziona offline. I collegamenti alle opere e alle fonti richiedono una connessione.

Ricaricare la pagina cancella i dati della sessione. Gli elenchi già scaricati rimangono sul dispositivo. La demo non pubblica le aggiunte e non le sincronizza con altri browser.

## Verifica e licenza

Dalla radice del repository, con Node.js 22 o successivo, il comando `node verifica.cjs` esegue i test con un DOM simulato. Copre catalogo, ricerca, segnalibri, raccolte, importazione ed esportazione, allegati, tavoli, consensi, cancellazione e archivio. Restano da verificare in un browser reale la resa mobile, il focus da tastiera e la lettura assistita.

Costellazioni adatta componenti di Skillagram di Michele Loi e mantiene una propria cronologia. Il codice è rilasciato sotto [AGPL-3.0](LICENSE.txt). I caratteri incorporati sono distribuiti con le rispettive licenze OFL di [DM Sans](dm-sans-OFL.txt), [Nunito](nunito-OFL.txt) e [Fraunces](fraunces-OFL.txt).
