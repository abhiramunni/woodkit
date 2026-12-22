const fs=require('fs');const {JSDOM}=require('jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
let pass=0,fail=0;function ok(c,m){if(c){pass++;}else{fail++;console.log('FAIL',m);}}
const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/woodkit/',pretendToBeVisual:true,beforeParse(w){w.addEventListener('error',e=>errors.push(e.message));w.HTMLElement.prototype.scrollIntoView=function(){};}});
const d=dom.window.document;const $=id=>d.getElementById(id);
const fire=(el,t)=>el.dispatchEvent(new dom.window.Event(t||'input',{bubbles:true}));
ok($('bfOut').textContent.includes('27.0'),'default 27 bf '+$('bfOut').textContent);
ok($('perOut').textContent.includes('6.75'),'per plank 6.75');
ok($('cuOut').textContent.includes('2.25'),'2.25 cu ft');
ok($('wtOut').textContent.includes('41.7'),'weight 41.7 '+$('wtOut').textContent);
ok($('costOut').textContent.includes('14,625'),'cost 14625 '+$('costOut').textContent);
ok($('boardsOut').textContent.includes('3 boards'),'3 boards '+$('boardsOut').textContent);
ok($('pieceTotal').textContent.includes('266'),'piece total 266');
ok($('wasteOut').textContent.includes('7.6'),'waste 7.6 '+$('wasteOut').textContent);
ok(d.querySelectorAll('.cutbar').length===3,'3 cut bars');
ok($('shelfArea').textContent.includes('21.7'),'shelf area 21.7 '+$('shelfArea').textContent);
ok($('shelfSheets').textContent.includes('1 sheet'),'1 sheet');
ok($('shelfTable').textContent.includes('34.5'),'inner width 34.5');
ok($('finOut').textContent.includes('0.55'),'finish 0.55L '+$('finOut').textContent);
ok($('finNote').textContent.includes('1 litre'),'buy 1 litre tin');
ok(d.querySelectorAll('.sp').length===8,'8 species');
ok(d.querySelectorAll('.guide').length===6,'6 guides');
// change board
$('qty').value=2;fire($('qty'));ok($('bfOut').textContent.includes('13.5'),'qty2 ->13.5');
// species switch to pine (index4) price updates
$('species').value='4';fire($('species'),'change');ok($('price').value==='1100','pine price 1100');
ok($('speciesNote').textContent.toLowerCase().includes('pine')||$('speciesNote').textContent.length>10,'species note');
// save stack
$('saveProject').click();ok($('saved').textContent.includes('Pine'),'saved stack shows');
ok(JSON.parse(dom.window.localStorage.getItem('woodkit-v1')).saved.length===1,'localStorage saved');
// add piece -> boards recalc
$('addPiece').click();ok(d.querySelectorAll('.piece').length===4,'add piece row');
// too-long piece
const lens=d.querySelectorAll('[data-f="len"]');lens[0].value=200;fire(lens[0]);
ok($('cutNote').textContent.includes('longer than one board'),'too long warning');
// shelf change
$('shN').value=0;fire($('shN'));ok(!$('shelfTable').textContent.includes('Shelf34')&&$('shelfArea').textContent.includes('13.8'),'no shelves area 13.8 '+$('shelfArea').textContent);
// finish varnish
$('finType').value='80';fire($('finType'),'change');ok($('finOut').textContent.includes('0.82'),'varnish 0.82L '+$('finOut').textContent);
// intro skip
$('intro').click();ok($('intro').classList.contains('gone'),'intro skip');
// erase two-tap
$('erase').click();ok($('erase').textContent.includes('again'),'erase arm');
$('erase').click();ok(JSON.parse(dom.window.localStorage.getItem('woodkit-v1')).saved.length===0,'erased');
ok(!/[\u{1F300}-\u{1FAFF}]/u.test(html),'no pictographic emoji');
ok(html.includes('woodkit-hero.webp')&&html.includes('woodkit-flatlay.webp'),'images referenced');
ok(errors.length===0,'no js errors: '+errors.join(';'));
console.log(`QA ${pass}/${pass+fail} pass`);
process.exit(fail?1:0);
