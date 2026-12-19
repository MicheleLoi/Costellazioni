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
assert($('page').innerHTML.includes('Brano privato &lt;ciao&gt;'))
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
