# Costellazioni

**Porta una domanda. Vediamo dove ci porta.**

Costellazioni è un progetto a codice aperto dedicato all’amicizia, alla curiosità e alla partecipazione tra gli 8 e i 12 anni. Questo repository contiene una demo per adulti con personaggi inventati. Non ci sono iscrizioni, chat o gruppi reali.

## Da dove iniziare

1. [Principi etici](CARTA-ETICA.md) raccoglie i dodici principi del progetto e un criterio per affrontare i conflitti tra valori.
2. [Dai principi alle scelte di design](SCELTE-DI-DESIGN.md) spiega come applichiamo i principi e quali ipotesi restano da verificare.
3. Per provare il prototipo scarica il repository, estrai i file e apri [index.html](index.html) nel browser. Funziona anche senza connessione e senza installare nulla.

## Una prova di cinque minuti

1. In Esplora scegli Parole e apri “Una lingua tutta nostra”. Dai un significato a una parola inventata. Scrivi un appunto e cercalo nel tuo spazio.
2. Scegli “Crea una variante” e trasforma la consegna in una lingua per esseri che comunicano con i colori. La scheda originale rimane intatta.
3. Dall’Officina seleziona la pesca, chiamala “Il cambio di prospettiva” e inserisci tre righe con “come lo vede un gatto”, “come lo vede un albero” e “come lo vede la Luna”. Fai una prova e aggiungi lo strumento. Riaprilo dalla piazza e rimuovilo.
4. Per inventare qualcosa fuori dai due modelli, apri “Posso scegliere altre funzioni?” e scrivi una proposta. Rimane una bozza privata.
5. In Tavoli scegli una delle tre attività. Conserva una parola o passa. Prova prima in due. Mostra una parola con la sola lettura e prova a ritirarla. Valuta il terzo posto. La simulazione permette di provare sia il consenso unanime sia un rifiuto.
6. Concludi il tavolo. Le tre domande sono facoltative e non generano una valutazione individuale. In Il mio spazio puoi cancellare tutte le prove. Anche ricaricare la pagina le elimina.

I contenuti sono fittizi. Nessun altro partecipante riceve le prove. Non c’è una persona che legga richieste d’aiuto. Usare dati inventati. La demo non implementa una comunità operativa per minori.

## Come funziona

Il catalogo presenta dodici attività in sette universi. Puoi filtrarle per tipo di contributo o modalità di partecipazione. Ogni tavolo nasce con un posto occupato e può crescere fino a tre, solo con l’accordo di tutti. La demo simula questi passaggi e permette di provare il ritiro di un contributo.

L’Officina permette di creare e rimuovere strumenti personali a partire da due modelli. Una variante copia la configurazione senza gli appunti o i contenuti precedenti. Nessuna funzione esegue codice inviato dai partecipanti.

I dati di esempio, gli stili e la logica sono inclusi nella pagina. Le prove restano in memoria fino al ricaricamento. La demo non richiede un server, chiavi o servizi di intelligenza artificiale.

## Verifica e licenza

Eseguire `node verifica.cjs` con Node 22 o successivo nella cartella della demo. Il test esegue la logica in un DOM simulato. Copre i dati, i filtri, le bozze, gli appunti, i due strumenti, la rimozione, il ripristino, i consensi progressivi, il cambio di pseudonimo, i permessi e i riferimenti tra i due documenti. Restano da verificare in un browser reale la resa mobile, il focus da tastiera e la lettura assistita. La verifica del codice non sostituisce le prove con moderatori o la valutazione preventiva di tutela dei minori e protezione dei dati.

Il catalogo adatta componenti di Skillagram di Michele Loi. Costellazioni è un progetto autonomo con una propria cronologia. Codice rilasciato sotto [AGPL-3.0](LICENSE.txt).
