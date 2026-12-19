/* Test di logica e navigazione con DOM simulato. Avviare con node verifica.cjs */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const js=html.split('<script>')[1].split('</script>')[0];
assert(!/fetch\(|https?:\/\/[^w]|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|supabase|WebSocket|eval\(/i.test(js));
const all=new Map();
const get=id=>{if(!all.has(id))all.set(id,{value:'',classList:{toggle(){}},addEventListener(){},appendChild(){},replaceChildren(){},querySelector(){return get('h1')},querySelectorAll(){return []},setAttribute(key,v){this[key]=v},focus(){},reset(){}});return all.get(id)};
const document={getElementById:get,querySelectorAll:()=>[],querySelector:get,createElement:()=>({})};
const context=vm.createContext({document,window:{addEventListener(){},scrollTo(){}},location:{_h:'',get hash(){return this._h},set hash(v){this._h=v.startsWith('#')?v:'#'+v}},assert,event:{preventDefault(){}}});
vm.runInContext(js,context);
vm.runInContext(`
{
 const go=h=>{location.hash=h;route();return $('page').innerHTML}
 const names=new Set()
 for(const t of editions){
  const screen=go('scheda/'+t.id)
  assert(screen.includes('Altri sguardi')&&screen.includes('askHome'))
  assert(!/#(persona|voce|margine|incroci|tavolo)|Rispondi/.test(screen))
  for(const [name,text,k] of readings[t.id]){
   assert(!names.has(name)&&edition(k)&&screen.includes(esc(text)))
   names.add(name)
  }
 }
 assert.equal(names.size,31)
 go('scheda/treno');$('ownLine').value='Appunto <solo mio>';$('saveLine').onclick()
 $('askHome').onclick();$('cancelWish').onclick();assert(!wishes.size)
 $('askHome').onclick();$('passage').value='1';$('sendWish').onclick()
 assert.equal(wishes.size,1);assert(!prefs)
 const family=go('famiglie')
 assert(family.includes('Risacca')&&family.includes('criteri/treno')&&!family.includes('solo mio'))
 const choices=go('criteri/treno')
 assert(choices.includes('value="treno" checked')&&!choices.includes('Risacca'))
 $('allowPair').checked=true;$('signals').querySelectorAll=()=>[{value:'treno'}];$('pairForm').onsubmit(event)
 assert(matches().length===2)
 assert(go('scheda/treno').includes('Appunto &lt;solo mio&gt;'))
 $('undoWish').onclick();assert(!wishes.size&&!prefs)
 $('eraseLine').onclick();assert(!myPages.size)
 go('scheda/alice');$('askHome').onclick();$('passage').value='0';$('sendWish').onclick()
 assert(familyOptions().some(([id])=>id==='alice'))
 go('famiglie');$('closeWishalice').onclick()
 assert(!familyOptions().some(([id])=>id==='alice'))
 assert(go('design').includes('COM(2026) 681 final'))
 go('app')
}
`,context)
console.log('OK · 31 firme locali, 15 schede, appunti privati, richiesta, confronto per opera e ritiro')

vm.runInContext(`
{
 const go=hash=>{location.hash=hash;route();return $('page').innerHTML}
 assert(young&&saved.has('treno')&&!prefs)
 assert($('profileStrip').innerHTML.includes('Mia'))
 const art=portrait(myAvatar),shelf=lists.find(l=>l.mine)
 assert(!go('profile').includes('#pubblico/'))
 assert(!go('scheda/treno').includes('#persona/'))
 assert(!go('scaffale/acqua').includes('#margine/'))
 for(const path of ['persona/ira','margine/acqua/treno','tavolo','pubblico/avatar','anteprima','incroci/treno'])assert(go(path).includes('Un profilo che cresce'))
 const choose=(day='Entrambi')=>{
  go('criteri')
  $('signals').querySelectorAll=()=>[{value:'treno'},{value:interests[0].key},{value:'bogus'}]
  $('whenPair').value=day
  $('allowPair').checked=false;$('pairForm').onsubmit(event)
  assert($('pairError').textContent)
  $('allowPair').checked=true;$('pairForm').onsubmit(event);route()
 }
 choose()
 assert.equal(matches().length,2)
 assert.equal(matches()[0].name,'Marea')
 assert.equal(prefs.keys.length,2)
 $('pass1').onclick();assert.equal(matches().length,1)
 for(let i=0;i<4;i++)$('yes0').onclick()
 assert($('page').innerHTML.includes('slot0'))
 $('slot0').value='16.00';$('yes0').onclick()
 assert($('page').innerHTML.includes('Sabato alle 16.00'))
 $('yes0').onclick();$('yes0').onclick()
 assert.equal(meetings.get(0),1);assert(!plans.has(0))
 choose('Domenica');assert.equal(matches().length,1);assert(!meetings.size)
 $('stopPair').onclick();assert(!prefs&&!matches().length)
 choose();saveToggle('treno');shelf.ids=shelf.ids.filter(id=>id!=='treno');go('famiglie');assert(!prefs)
 include(shelf,'treno')
 go('crescita');$('phasejunior').onclick();route()
 assert(!young&&portrait(myAvatar)===art&&lists.includes(shelf)&&about.name==='Mia')
 assert(go('incroci/treno').includes('#persona/ira'))
 assert(!audience.size)
 changePhase('teen');assert(go('famiglie').includes('Un profilo che cresce'))
 audience.set('avatar','community');changePhase('child');assert(!audience.size)
 assert(lists.includes(shelf)&&interests.length===3)
 changePhase('junior');clearPersonal();clearLibrary();route()
}
`,context)
console.log('OK · tre fasi, archivio continuo, selezione, filtri, assensi, programma, secondo incontro e revoca')

vm.runInContext(`
assert.equal(catalog.length,12);
assert.equal($('catCount').textContent,'12 idee');
for(const w of worlds){
 switchCommunity(w);assert(ALL.length);assert(ALL.every(r=>r.community===w));
}
switchCommunity('Tutti');$('filterType').value='prompt';applyFilters();assert.equal($('catCount').textContent,'4 idee');
for(const r of catalog){location.hash='#skill/'+r.id;route();assert($('page').innerHTML.includes(r.title))}
location.hash='#skill/1';route();$('term').value='lumo';$('meaning').value='<foglia>';$('add').onsubmit(event);
assert($('entries').innerHTML.includes('&lt;foglia&gt;'));
$('note').value='prima prova';$('saveNote').onclick();assert.equal(notes.get('1'),'prima prova');
location.hash='#officina/1';route();$('maker').onsubmit(event);$('install').onclick();route();assert.equal(tools.length,1);assert($('installed').innerHTML.includes('dizionario'));
location.hash='#tool/t1';route();$('remove').onclick();assert.equal(tools.length,0);
workshop();$('items').value='a';$('maker').onsubmit(event);assert($('feedback').textContent);
$('items').value='a\\nb';$('maker').onsubmit(event);$('pick').onclick();const first=$('result').textContent;$('pick').onclick();assert.notEqual(first,$('result').textContent);
$('install').onclick();assert.equal(tools.length,1);
location.hash='#condividi/1';route();$('ctype').value='prompt';$('f_community').value='Parole';$('f_area').value='Immaginare';$('ideaForm').onsubmit(event);assert.equal(drafts.length,1);route();$('deleteDraft').onclick();assert.equal(drafts.length,0);
for(const hash of ['#proposta','#regole','#aiuto','#info','#profile']){location.hash=hash;route()}
$('reset').onclick();assert.equal(notes.size+samples.size+tools.length+drafts.length,0);
`,context);
console.log('OK · 12 idee, 7 universi, filtri, appunti, bozze, varianti, dizionario, pesca, installazione, rimozione, reset');
vm.runInContext(`
for(const l of labs){
 newTable(l.id);const g=table;
 assert.equal(g.members.length,1);assert(!requestSeat(g));
 newTable('0');assert.equal(table,g);
 g.turn=true;assert(requestSeat(g));
 assert(decide(g,[true,true]));assert.equal(g.members.length,2);
 const piece=privateCopy(g,'<test>');assert.equal(g.offer,null);
 assert(!offerPiece(g,{},'see','alias'));assert(!offerPiece(g,piece,'public','alias'));
 assert(offerPiece(g,piece,'see','hide'));assert.equal(g.offer.credit,'Firma nascosta');
 forgetOffer(g);assert.equal(g.offer,null);
 assert(offerPiece(g,piece,'adapt','alias'));assert.equal(g.offer.credit,g.members[0]);
 assert(!requestSeat(g));g.turn=true;assert(requestSeat(g));
 assert(decide(g,[true,true,true]));assert.equal(g.offer,null);assert.equal(g.members.length,3);
 g.turn=true;assert(!requestSeat(g));assert(!decide(g,[true,true,true,true]));
 assert.equal(g.members.length,3);leaveTable();
}
for(const v of [[true,false,true],[false,true,true],[true,true,false],[true,true],[true,true,'yes']]){
 newTable('1');const g=table;g.turn=true;requestSeat(g);decide(g,[true,true]);
 g.turn=true;requestSeat(g);assert(!decide(g,v));assert.equal(g.members.length,2);assert(!requestSeat(g));leaveTable();
}
location.hash='#tavolo';route();$('lab1').onclick();const alias=table.members[0];
$('pass').onclick();$('expand').onclick();$('accept').onclick();$('yes').onclick();
assert.equal(table.members.length,2);
$('piece').value='<hello>';$('hold').onclick();
$('pickPiece').value=table.pieces[0].id;$('scope').value='see';$('credit').value='hide';$('permission').onclick();
assert($('shown').innerHTML.includes('&lt;hello&gt;'));$('revoke').onclick();assert(!table.offer);
$('expand').onclick();$('accept').onclick();$('no').onclick();assert.equal(table.members.length,2);
$('finish').onclick();route();$('q1').value='no';$('reflect').onclick();assert($('result').innerHTML.includes('passare'));
assert(!table);newTable('0');assert.notEqual(alias,table.members[0]);leaveTable();
for(const hash of ['#riservatezza','#carta','#profile']){location.hash=hash;route()}
$('reset').onclick();assert.equal(scraps.length,0);
`,context);
assert(!/\b(special[ei]|divers[oaie])\b/i.test(html));
for(const line of js.split('\n').filter(l=>/plusdotazione/i.test(l)))assert(/^(const (carta|scelte)=| info:)/.test(line));
vm.runInContext(`
location.hash='#carta';route();assert($('page').innerHTML.includes('P12. Indipendenza'));
location.hash='#design';route();assert($('page').innerHTML.includes('P12 · Responsabilità'));
`,context);
const principles=fs.readFileSync(__dirname+'/CARTA-ETICA.md','utf8');
const design=fs.readFileSync(__dirname+'/SCELTE-DI-DESIGN.md','utf8');
for(let i=1;i<=12;i++){
 assert(principles.includes('## P'+i+'. '));
 assert(design.includes('P'+i+' · '));
}
for(const md of [principles,design])for(const line of md.split('\n').filter(l=>l.startsWith('## ')))assert(html.includes(line.slice(3)));
console.log('OK · tavoli progressivi, tre posti, dissenso, ritiro, alias, provenienza, accesso privato e riflessione');

context.URL=URL
context.File=File
vm.runInContext(`
location.hash='app';route()
assert.equal($('ideas').hidden,true)
assert.equal($('archive').hidden,true)
assert($('library').innerHTML.includes('La città incantata'))
assert(!$('library').innerHTML.includes('Mi presento'))
location.hash='tavolo';route();$('topic').value='treno';$('openTable').onclick()
assert.equal(labTitle(table),'La città incantata')
leaveTable()
location.hash='presentazione';route()
$('nick').value='<riservato>'
$('bio').value='Mi piace giocare'
$('passion').value='Passione personale'
$('introForm').onsubmit(event);route()
assert($('page').innerHTML.includes('&lt;riservato&gt;'))
location.hash='lavoro';route()
$('title').value='Un racconto'
$('workText').value='Brano privato <ciao>'
$('workForm').onsubmit(event);route()
assert.equal(works.length,1)
location.hash='lavoro';route()
$('title').value='Un foglio';$('workText').value=''
$('upload').files=[new File(['test'],'prova.pdf',{type:'application/pdf'})];$('upload').onchange()
$('workForm').onsubmit(event);route()
assert.equal(works.length,2)
assert($('page').innerHTML.includes('blob:'))
location.hash='anteprima';route()
assert(!$('page').innerHTML.includes('Brano privato'))
assert(!$('page').innerHTML.includes('blob:'))
assert($('page').innerHTML.includes('Nessun elemento visibile'))
assert(!$('page').innerHTML.includes('Contributi conservati'))
location.hash='app';route()
assert(!$('library').innerHTML.includes('Brano privato'))
newTable('musica');location.hash='tavolo';route()
assert(!$('bring').innerHTML.includes('riservato'))
assert(!$('bring').innerHTML.includes('blob:'))
$('sourceText').value='1';$('sourceText').onchange()
assert.equal($('extract').value,works[1].text)
$('copyText').onclick()
assert(!table.offer);assert.equal(table.pieces.length,1)
$('expand').onclick();$('accept').onclick();$('yes').onclick()
$('pickPiece').value=table.pieces[0].id;$('scope').value='see';$('credit').value='hide';$('permission').onclick()
assert($('shown').innerHTML.includes('Firma nascosta'))
assert($('shown').innerHTML.includes('Brano privato &lt;ciao&gt;'))
$('revoke').onclick();assert(!table.offer)
$('pass').onclick();$('expand').onclick();$('accept').onclick();$('yes').onclick()
assert(!table.offer)
location.hash='profile';route()
const erase=$('erase'+works[0].id)
erase.onclick();erase.onclick();assert.equal(works.length,1)
$('reset').onclick();assert.equal(works.length,0);assert(!hasIntro());assert(!table)
`,context)
console.log("OK · presentazioni, allegati, separazione dalla piazza, tavoli per passione, copia senza firma, ritiro, rimozione e cancellazione")

// Prove del catalogo, curate su più schermate, senza richieste a siti esterni.
vm.runInContext(`
location.hash='app';route()
assert($('archive').hidden)
assert.equal(editions.length,new Set(editions.map(e=>e.id)).size)
for(const entry of editions){
 assert(memberships(entry.id).length>0)
 assert($('art').innerHTML.includes('id="print-'+entry.id+'"'))
 location.hash='scheda/'+entry.id;route()
 assert($('page').innerHTML.includes(esc(entry.title)))
 $('keep').onclick();assert(saved.has(entry.id));$('keep').onclick()
}
assert.equal(saved.size,0)
location.hash="app";route();$("fullList").onclick();assert.equal(libraryMatches().length,6);$("fullList").onclick()
location.hash='app';route()
$('search').value='citta';$('search').oninput();assert.equal(libraryMatches()[0].id,'treno')
$('genre-music').onclick();assert.equal(libraryMatches().length,0)
$('resetSearch').onclick();assert.equal(libraryMatches().length,editions.length)
$('search').value='quando tutti dormono';$('search').oninput()
assert.equal(libraryMatches().length,collection('tardi').ids.length)
$('genre-music').onclick();assert(libraryMatches().every(e=>e.type==='music'))
clearLibrary()
location.hash='nuova';route()
$('listName').value='Letture & altro';$('newList').onsubmit(event);route()
const nuova=lists[0]
assert.equal(nuova.name,'Letture & altro')
location.hash='titolo';route()
$('entryTitle').value='   ';$('entryAuthor').value='';$('destination').value=nuova.id
$('titleForm').onsubmit(event);assert($('titleError').textContent)
$('entryTitle').value='<titolo>'; $('entryType').value='other';$('titleForm').onsubmit(event);route()
const personalItem=library[0]
assert.equal(personalItem.title,'<titolo>')
assert.equal(nuova.ids[0],personalItem.id)
assert($('page').innerHTML.includes('&lt;titolo&gt;'))
assert(!$('page').innerHTML.includes('<titolo>'))
location.hash='modifica/'+personalItem.id;route()
$('entryAuthor').value='Tizio';$('entryType').value='book';$('titleForm').onsubmit(event);route()
assert.equal(personalItem.author,'Tizio')
location.hash='riempi/'+nuova.id;route()
$('which').querySelectorAll=()=>[{value:personalItem.id},{value:'mare'}]
$('titles').onsubmit(event);route()
assert.equal(nuova.ids.length,2)
location.hash='organizza/treno/app';route()
$('which').querySelectorAll=()=>[{value:nuova.id}];$('listName').value=''
$('chooseLists').onsubmit(event);route()
assert(nuova.ids.includes('treno'))
assert(collection('acqua').ids.includes('treno'))
assert.equal(memberships('treno').length,3)
saveToggle('treno')
about={name:'riservato',bio:'bio privata',passion:'passione privata'}
works.push({id:'privato',title:'lavoro privato',text:'testo riservato'})
notes.set('1','nota riservata')
const dataOut=JSON.stringify(packList(nuova))
assert(!/bio privata|privato|riservat|passione privata|remark|url|saved/.test(dataOut))
location.hash='esporta/'+nuova.id;route()
assert($('page').innerHTML.includes('&lt;titolo&gt;'))
assert.throws(()=>unpackList('{}'))
assert.throws(()=>unpackList(dataOut.replace('"book"','"eseguibile"')))
const cloneData=unpackList(dataOut)
removeTitle(personalItem.id);assert(!nuova.ids.includes(personalItem.id))
absorb(cloneData);absorb(cloneData)
assert.equal(nuova.ids.length,3)
assert.equal(library.length,editions.length+1)
assert.equal(lists.length,collections.length+1)
const dup=contributeTitle({title:'  la  citta INCANTATA ',author:'',type:'other'},nuova)
assert.equal(dup.id,'treno')
assert.equal(nuova.ids.length,3)
location.hash='profile';route();$('reset').onclick();route()
assert.equal(lists.length,collections.length)
assert.equal(library.length,editions.length)
assert.equal(works.length,0);assert(!hasIntro());assert.equal(saved.size,0)
for(const c of collections)assert.deepEqual(collection(c.id).ids,c.base)
`,context)
const sourceIds=vm.runInContext('editions.map(e=>e.id)',context)
for (const id of sourceIds) assert(html.includes('id="ref-'+id+'"><a target="_blank" rel="noopener noreferrer" href="https://'))
console.log('OK · opere, filtri, fonti, segnalibri, raccolte, testi liberi, rimozione, scambio file, doppioni e riservatezza')

// Incontri: lo stesso titolo resta riconoscibile anche in raccolte lontane.
vm.runInContext(`
{
 const go=hash=>{location.hash=hash;route();return $('page').innerHTML}
 const inc=go('incroci/journey')
 assert.equal(memberships('journey').length,3)
 for(const l of memberships('journey')){
  assert(inc.includes(l.name))
  assert(inc.includes('#margine/'+l.id+'/journey'))
  assert(go('scaffale/'+l.id).includes('#margine/'+l.id+'/journey'))
 }
 assert(go('scheda/journey').includes('#incroci/journey'))
 for(const m of excerpts){
  assert(threadExists(m.group,m.item))
  assert(!m.related||edition(m.related))
  assert(aliases(m.group,m.voice))
  const p=profileFor(m)
  if(p)assert.equal(personFor(p).name,aliases(m.group,m.voice))
 }
 for(const e of mixedItems())assert(go('incroci/'+e.id).includes(esc(e.title)))
 const silence=go('margine/silenzio/journey')
 assert(silence.includes('Sulla neve')&&!silence.includes('La discesa'))
 assert(silence.includes('#persona/ira/')&&silence.includes('#voce/silenzio/1'))
 const ira=go('persona/ira/s10')
 assert(ira.includes('One Piece')&&ira.includes('Pianoforte')&&ira.includes('Ultima vasca'))
 assert(ira.includes('#scaffale/acqua')&&!ira.includes('Sulla neve'))
 assert(go('margine/acqua/onda').includes('#persona/ira/'))
 assert(go('voce/silenzio/1').includes('WALL')&&!$('page').innerHTML.includes('La discesa'))
 go('margine/silenzio/journey');$('pinThread').onclick()
 assert(go('salvati').includes('#margine/silenzio/journey'))
 go('margine/silenzio/journey')
 const first=threadNotes('silenzio','journey')[0]
 $('reply-'+first.id).onclick()
 assert.equal($('reach').value,'private')
 $('marginBody').value='Appunto <solo>'; $('moment').value='Sulla montagna';$('pairing').value=''
 $('marginForm').onsubmit(event)
 assert.equal(margins[0].reply,first.id)
 assert($('page').innerHTML.includes('Appunto &lt;solo&gt;'))
 $('scopeView').onclick()
 assert(!$('page').innerHTML.includes('Appunto')&&!$('page').innerHTML.includes('Sulla montagna'))
 $('scopeView').onclick(); $('pairTitle').onclick()
 $('marginBody').value='';$('pairing').value='';$('moment').value=''
 $('marginForm').onsubmit(event)
 assert($('noteAlert').textContent);assert.equal(margins.length,1)
 $('pairing').value='mare';$('reach').value='unsigned';$('marginForm').onsubmit(event)
 const pair=margins[1]
 assert.equal(pair.related,'mare')
 assert.equal(noteAuthor(pair),'Senza firma')
 assert(!authorTag(pair).includes('href='))
 assert(threadNotes('silenzio','journey',true).includes(pair))
 assert(!threadNotes('viaggio','journey',true).includes(pair))
 assert(!threadNotes('silenzio','spazio',true).includes(pair))
 $('edit-'+pair.id).onclick()
 $('reach').value='profile';$('marginBody').value='Titolo vicino';$('pairing').value='mare';$('marginForm').onsubmit(event)
 assert(authorTag(pair).includes('#anteprima'))
 $('scopeView').onclick();assert($('page').innerHTML.includes('Titolo vicino'))
 $('scopeView').onclick();$('pull-'+pair.id).onclick()
 assert(!threadNotes('silenzio','journey',true).includes(pair))
 assert(threadNotes('silenzio','journey').includes(pair))
 const drop=$('drop-'+pair.id);drop.onclick();drop.onclick()
 assert.equal(margins.length,1)
 assert(!keepNote('silenzio','mare',{text:'A',where:'',mode:'named'}))
 for(const path of ['margine/none/journey','margine/silenzio/none','voce/__proto__/1','persona/falso','pubblico/inesistente','incroci/falso'])go(path)
 clearLibrary()
 assert.equal(margins.length+pins.size,0)
}
`,context)
console.log('OK · tre incroci di Journey, profili scelti, pseudonimi locali, note, risposte, segnalazioni senza testo, ritiro e cancellazione')

// Il pubblico viene valutato per elemento. Solo i dati visibili entrano nel profilo di prova.
vm.runInContext(`
{
 const go=hash=>{location.hash=hash;route();return $('page').innerHTML}
 const show=(key,mode,persons=[],includeFile=false)=>{
  go('pubblico/'+key)
  $('audience').value=mode;$('audience').onchange()
  assert.equal($('recipients').hidden,mode!=='chosen')
  $('recipients').querySelectorAll=()=>persons.map(value=>({value}))
  if(includeFile){
   assert.equal($('fileChoice').hidden,false)
   $('includeFile').checked=true
  }
  $('audienceForm').onsubmit(event)
 }
 go('presentazione')
 $('nick').value='<Nome scelto>';$('bio').value='Una bio privata'
 $('passion').value=['Manga','Pianoforte','Manga'].join(String.fromCharCode(10))
 $('introForm').onsubmit(event);route()
 assert.equal(interests.length,2)
 const manga=interests[0].key,piano=interests[1].key
 assert($('page').innerHTML.includes('#pubblico/'+piano))
 assert(!publicProfile('ira').includes('Manga'))
 show(manga,'chosen')
 assert($('audienceError').textContent&&!audience.has(manga))
 show(manga,'chosen',['ira','dani'])
 show(piano,'chosen',['max'])
 show('nick','community')
 assert(go('anteprima').includes('&lt;Nome scelto&gt;'))
 assert(!publicProfile('other').includes('Manga'))
 assert(!publicProfile('other').includes('Pianoforte'))
 assert(publicProfile('dani').includes('Manga'))
 assert(!publicProfile('max').includes('Una bio privata'))
 $('viewer').value='ira';$('viewer').onchange()
 assert($('profileView').innerHTML.includes('Manga')&&!$('profileView').innerHTML.includes('Pianoforte'))
 $('viewer').value='max';$('viewer').onchange()
 assert(!$('profileView').innerHTML.includes('Manga')&&$('profileView').innerHTML.includes('Pianoforte'))
 replaceIntro({...about,passion:['Pianoforte','Manga'].join(String.fromCharCode(10))})
 assert.equal(interests[0].key,piano);assert(visibleTo(piano,'max'))
 replaceIntro({...about,passion:['Pianoforte','Sax'].join(String.fromCharCode(10))})
 assert(!audience.has(manga));assert(!publicProfile('ira').includes('Sax'))
 show(piano,'private')
 assert(!publicProfile('max').includes('Pianoforte'))
 const acqua=collection('acqua')
 go('scaffale/acqua');$('addToProfile').onclick()
 assert(go('profile').includes('#pubblico/list-acqua'))
 assert(!publicProfile('dani').includes(acqua.name))
 show(listKey(acqua),'chosen',['dani'])
 assert(publicProfile('dani').includes(acqua.name))
 assert(!publicProfile('ira').includes(acqua.name))
 go('scaffale/acqua');$('addToProfile').onclick()
 assert(!onProfile(acqua)&&!audience.has(listKey(acqua)))
 assert(!publicProfile('dani').includes(acqua.name))
 go('lavoro');$('title').value='Foglio mio';$('workText').value='Racconto con file'
 $('upload').files=[new File(['test'],'privato.pdf',{type:'application/pdf'})];$('upload').onchange()
 $('workForm').onsubmit(event);route()
 const story=works[0],shelf=addList('Sabato in treno')
 go('riempi/'+shelf.id)
 $('which').querySelectorAll=()=>[{value:'treno'}]
 $('personalSelection').querySelectorAll=()=>[{value:story.id}]
 $('titles').onsubmit(event);route()
 assert($('page').innerHTML.includes('Foglio mio'))
 const ownNote=keepNote(shelf.id,'treno',{text:'Solo in raccolta',where:'',mode:'named'})
 assert.equal(ownNote.mode,'private')
 show(listKey(shelf),'community')
 assert(publicProfile('other').includes('Sabato in treno'))
 assert(publicProfile('ira').includes('La città incantata'))
 assert(!/Foglio mio|blob:|Racconto con file|Solo in raccolta/.test(publicProfile('ira')))
 show(workKey(story),'chosen',['ira'])
 assert(publicProfile('ira').includes('Racconto con file'))
 assert(!/blob:|privato.pdf/.test(publicProfile('ira')))
 assert(!includedFiles.size)
 show(workKey(story),'chosen',['ira'],true)
 assert(publicProfile('ira').includes('Racconto con file')&&publicProfile('ira').includes('blob:'))
 assert(!/Foglio mio|blob:|Racconto con file/.test(publicProfile('max')))
 assert(!/Foglio mio|blob:|Racconto con file|Solo in raccolta|Nome scelto|Pianoforte|ira/.test(JSON.stringify(packList(shelf))))
 go('pubblico/'+workKey(story))
 assert($('includeFile').checked)
 $('recipients').onchange();assert(!$('includeFile').checked)
 $('audience').value='community';$('audience').onchange()
 $('audienceForm').onsubmit(event)
 assert(!includedFiles.size&&!publicProfile('ira').includes('blob:'))
 assert(publicProfile('max').includes('Foglio mio')&&!publicProfile('max').includes('blob:'))
 show(workKey(story),'chosen',['ira'],true)
 assert(publicProfile('ira').includes('blob:'))
 assert(!publicProfile('max').includes('blob:'))
 show(listKey(shelf),'private')
 assert(!publicProfile('ira').includes('Sabato in treno')&&publicProfile('ira').includes('Foglio mio'))
 show(listKey(shelf),'community')
 include(shelf,'mare')
 assert(!audience.has(listKey(shelf)))
 assert(!publicProfile('max').includes('Sabato in treno'))
 include(shelf,'journey')
 show(listKey(shelf),'chosen',['ira'])
 assert(go('incroci/journey').includes('#vista/other/journey'))
 assert(go('scheda/journey').includes('#vista/other/journey'))
 assert(publicProfile('ira').includes('#vista/ira/journey'))
 assert(!publicProfile('max').includes('#vista/max/journey'))
 const visible=go('vista/ira/journey')
 assert(visible.includes('Sabato in treno')&&visible.includes('#anteprima/ira'))
 assert(visible.includes('&lt;Nome scelto&gt;'))
 assert(!/Solo in raccolta|Foglio mio|blob:/.test(visible))
 $('viewer').value='max';$('viewer').onchange()
 assert(!$('profileView').innerHTML.includes('Sabato in treno'))
 show('nick','private')
 assert(!go('vista/ira/journey').includes('Nome scelto'))
 assert(visibleFromTitle('journey','ira').includes('#anteprima/ira'))
 assert(!visibleFromTitle('journey','other').includes('Sabato in treno'))
 go('pubblico/'+listKey(shelf));$('revokeField').onclick()
 assert(!go('vista/ira/journey').includes('Sabato in treno'))
 assert(!publicProfile('ira').includes('Sabato in treno'))
 assert(publicProfile('ira').includes('blob:'))
 const solo=contributeTitle({type:'book',title:'Titolo tenuto per me',author:'X'},shelf)
 assert(!go('vista/ira/'+solo.id).includes('Titolo tenuto per me'))
 show(listKey(shelf),'chosen',['dani'])
 assert(go('vista/dani/'+solo.id).includes('Titolo tenuto per me'))
 assert(!go('vista/ira/'+solo.id).includes('Titolo tenuto per me'))
 assert(!go('vista/estraneo/'+solo.id).includes('Titolo tenuto per me'))
 go('pubblico/'+listKey(shelf));$('revokeField').onclick()
 assert(!go('vista/dani/'+solo.id).includes('Titolo tenuto per me'))
 go('lavoro/'+story.id);$('title').value='Nuovo titolo';$('workText').value='Altra versione'
 $('workForm').onsubmit(event);route()
 assert(!audience.has(workKey(story))&&!includedFiles.size)
 assert(!publicProfile('ira').includes('Altra versione'))
 go('scaffale/'+shelf.id);const remove=$('deleteList');remove.onclick();remove.onclick()
 assert(go('profile').includes('Solo in raccolta'))
 $('eraseMargin-'+ownNote.id).onclick()
 assert(!margins.length)
 $('reset').onclick();route()
 assert.equal(includedFiles.size+audience.size+interests.length+works.length+pins.size+margins.length,0)
 assert(!hasIntro())
}
`,context)
console.log('OK · pubblico per voce, anteprima dal profilo e dall’opera, ritiro, allegato facoltativo, JSON e reset')


// Personaggi disegnati, modifiche in bozza e conferma del pubblico.
vm.runInContext(`
{
 const go=hash=>{location.hash=hash;route();return $('page').innerHTML}
 const art=()=>portrait(myAvatar)
 const isPortrait=value=>value.includes('class="portrait"')
 const setAudience=(mode,ids=[])=>{
  go('pubblico/avatar')
  $('audience').value=mode;$('audience').onchange()
  $('recipients').querySelectorAll=()=>ids.map(value=>({value}))
  $('audienceForm').onsubmit(event)
 }
 go('app')
 assert($('profileStrip').innerHTML.includes('#persona/ira/home'))
 assert.equal(new Set(people.map(p=>portrait(lookOf(p.id)))).size,6)
 const profiles=go('persone')
 for(const p of people){
  assert(profiles.includes(portrait(lookOf(p.id))))
  assert(go('persona/'+p.id).includes(portrait(lookOf(p.id))))
 }
 for(const path of ['incroci/treno','scheda/treno','scaffale/acqua']){
  const page=go(path)
  assert(page.includes('#persona/ira/'+path.replace('/','-')))
  assert(page.includes(portrait(lookOf('ira'))))
 }
 assert(!isPortrait(go('voce/silenzio/1')))
 assert(!isPortrait(authorTag({mode:'named',group:'silenzio',voice:2})))
 const start=art()
 assert(go('profile').includes('href="#avatar"'))
 assert(go('avatar').includes('id="saveAvatar"'))
 assert.equal($('avatarImage').innerHTML,portrait(myAvatar,true))
 assert.equal(avatarTabs.length,5)
 const allKeys=[]
 avatarTabs.forEach(([name,parts],index)=>{
  $('part'+index).onclick()
  assert.equal($('part'+index)['aria-pressed'],'true')
  for(const [key] of parts){
   allKeys.push(key)
   const pics=new Set()
   avatarLabels(key).forEach((label,i)=>{
    const image=portrait({...myAvatar,[key]:i})
    assert(isPortrait(image)&&!/@[a-z]|undefined|NaN|<image|href=/.test(image))
    pics.add(image)
    assert($('palette').innerHTML.includes('id="pick-'+key+'-'+i+'"'))
   })
   assert.equal(pics.size,avatarLabels(key).length)
   const candidate=(myAvatar[key]+1)%avatarLabels(key).length
   $('pick-'+key+'-'+candidate).onclick()
   assert.equal($('avatarImage').innerHTML,portrait({...myAvatar,[key]:candidate},true))
   assert.equal(art(),start)
   $('undoAvatar').onclick()
   assert.equal($('avatarImage').innerHTML,portrait(myAvatar,true))
  }
 })
 assert.equal(new Set(allKeys).size,13)
 $('part1').onclick();$('pick-cut-6').onclick();$('pick-hair-3').onclick()
 $('restoreAvatar').onclick();assert($('restoreAvatar').disabled)
 $('pick-cut-4').onclick()
 assert(go('profile').includes(start))
 go('avatar');$('part1').onclick();$('pick-cut-6').onclick()
 $('part2').onclick();$('pick-outfit-2').onclick()
 $('part3').onclick();$('pick-glasses-2').onclick()
 $('saveAvatar').onclick();route()
 assert.equal(location.hash,'#profile')
 assert.equal(myAvatar.cut,6);assert.equal(myAvatar.outfit,2);assert.equal(myAvatar.glasses,2)
 assert.notEqual(art(),start);assert($('page').innerHTML.includes(art()))
 assert.equal($('selfMark').innerHTML,art())
 assert.equal(audienceLabel('avatar'),'Solo io')
 assert(!isPortrait(publicProfile('ira')))
 setAudience('chosen',['ira'])
 assert(isPortrait(go('anteprima/ira')))
 assert(!isPortrait($('selfMark').innerHTML))
 assert(!isPortrait(go('anteprima/max')))
 assert(!isPortrait(publicProfile('other')))
 const signed={group:'acqua',voice:2,mode:'profile'}
 assert(!isPortrait(authorTag(signed)))
 go('avatar');$('saveAvatar').onclick()
 assert(visibleTo('avatar','ira'))
 go('avatar');$('part0').onclick();$('pick-face-2').onclick();$('saveAvatar').onclick()
 assert(!visibleTo('avatar','ira'))
 setAudience('community')
 assert(isPortrait(authorTag(signed)))
 assert(!isPortrait(authorTag({...signed,mode:'named'})))
 assert(!JSON.stringify(packList(collection('acqua'))).includes('avatar'))
 go('persona/ira');$('mutePeer').onclick()
 assert(!go('margine/silenzio/journey').includes('Sulla neve'))
 assert(go('persona/ira').includes('Riattiva note'));$('mutePeer').onclick()
 assert(go('margine/silenzio/journey').includes('Sulla neve'))
 go('segnala/ira');$('tryReport').onclick();assert($('reportStatus').textContent.includes('Nessun dato'))
 go('persona/ira');$('blockPeer').onclick()
 assert(blocked.has('ira'))
 assert(go('persona/ira').includes('Profilo non disponibile'))
 assert(!go('persone').includes('#persona/ira'))
 assert(!go('margine/silenzio/journey').includes('Sulla neve'))
 assert(!go('incroci/treno').includes('#persona/ira/'))
 assert(!isPortrait(go('anteprima/ira')))
 go('sicurezza');$('block-ira').onclick()
 assert(!visibleTo('avatar','ira'));assert(visibleTo('avatar','max'))
 assert(!isPortrait(authorTag(signed)))
 setAudience('chosen',['ira'])
 assert(visibleTo('avatar','ira'));assert(!visibleTo('avatar','max'))
 go('persona/ira');$('blockPeer').onclick();go('sicurezza');$('block-ira').onclick()
 assert.equal(audienceLabel('avatar'),'Solo io')
 setAudience('community')
 const setScenario=(value,accept)=>{
  go('scenari')
  $('stage').value=value;$('stage').onchange()
  assert.equal($('minutes').innerHTML.includes('90 minuti'),value==='teen')
  $('minutes').value='90'
  $('admitted').querySelectorAll=()=>contacts().filter(accept).map(p=>({value:p.id}))
  $('safeForm').onsubmit(event)
 }
 setScenario('junior',p=>p.id!=='max')
 assert.equal(maxMinutes,60)
 assert(!visibleTo('avatar','max'))
 assert(go('persona/max').includes('Profilo non disponibile'))
 setScenario('teen',()=>true)
 assert.equal(maxMinutes,90);assert(!visibleTo('avatar','max'))
 setScenario('junior',()=>false)
 assert(!isPortrait(publicProfile('other')))
 assert.equal(audienceLabel('avatar'),'Solo io')
 setAudience('community');assert(!audience.has('avatar'))
 assert(go('persone').includes('non contiene profili'))
 spentMs=maxMinutes*60000
 assert(go('app').includes('Tempo di pausa'))
 assert(go('avatar').includes('Tempo di pausa'))
 assert(go('sicurezza').includes('Sicurezza e contatti'))
 assert(go('aiuto').includes('Hai bisogno di aiuto'))
 resetTrial();go('profile');$('reset').onclick();route()
 assert.equal(art(),start);assert.equal(scenario,'junior')
 assert.equal(circlePeople().length,6)
}
`,context)
console.log('OK · avatar, 13 parametri, anteprima, annullamento, pubblico, sei profili, firme, contatti e tempo di prova')


;(async()=>{
 await vm.runInContext(`(async()=>{
  location.hash='importa';route()
  const file=$('readList')
  file.files=[new File(['{}'],'non-valido.json')]
  await file.onchange()
  assert($('confirmList').textContent.includes('File non valido'))
  file.files=[new File([dataOut],'raccolta.json')]
  await file.onchange()
  assert($('confirmList').innerHTML.includes('Letture &amp; altro'))
  assert.equal(library.length,editions.length)
  $('addList').onclick();route()
  assert.equal(library.length,editions.length+1)
  assert.equal(lists[0].ids.length,3)
  location.hash='importa/acqua';route()
  await file.onchange()
  $('addList').onclick();route()
  assert.equal(collection('acqua').ids.length,4)
  assert.equal(library.length,editions.length+1)
 })()`,context)
 console.log('OK · anteprima, conferma esplicita e unione di elenchi da file')
})().catch(err=>{console.error(err);process.exitCode=1})
