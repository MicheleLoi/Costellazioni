/* Test di logica e navigazione con DOM simulato. Avviare con node verifica.cjs */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const js=html.split('<script>')[1].split('</script>')[0];
assert(!/fetch\(|https?:\/\/[^w]|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|supabase|WebSocket|eval\(/i.test(js));
const all=new Map();
const get=id=>{if(!all.has(id))all.set(id,{value:'',classList:{toggle(){}},addEventListener(){},appendChild(){},replaceChildren(){},querySelector(){return get('h1')},focus(){},reset(){}});return all.get(id)};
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
