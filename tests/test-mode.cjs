const assert=require('assert'),nodes={}
function el(){let set=new Set;return {querySelector(){return null},querySelectorAll(){return this.children.flatMap(c=>c.children.slice(1))},toDataURL(){return 'data:image/png'},style:{setProperty(){}},dataset:{},children:[],append(a){this.children.push(a);this.firstChild=this.children[0]},replaceWith(){},replaceChildren(){this.children=[]},getContext(){return {fillRect(){},fillText(){},drawImage(){},translate(){},scale(){},clearRect(){},resetTransform(){},getImageData(){return {data:[]}},putImageData(){}}},classList:{add(x){set.add(x)},toggle(x,v){if(v)set.add(x);else set.delete(x)},remove(x){set.delete(x)},contains(x){return set.has(x)}},setAttribute(){},showModal(){this.open=true},close(){this.open=false;this.onclose()}}}
const document={fonts:null,body:el(),getElementById:id=>nodes[id]??=el(),createElement:el,addEventListener(){}},window={location:{search:'?test=1'}},navigator={}
let next;const setTimeout=f=>next=f,clearTimeout=()=>{}
eval(require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+`
const buttons=$('roundGrid').querySelectorAll('button')
assert.equal(buttons.length,45)
for(let setting of [true,false]){
for(let i=0;i<45;i++){
if(!$('chooser').open)$('choose').onclick()
$('timed').checked=setting
buttons[i].onclick()
assert(n===i&&$('panel').open&&$('round').textContent==i+1)
$('panel').close()
if(studying){deadline=0;tick();assert(dark)}
if(!setting)assert(!level.limit)
if(i===32){
assert(buttons[i].ariaLabel.includes('TOUGH CALLS'))
assert(level.dirty.includes(level.answers[0][0]))
console.log('Round 33', $('copy').innerHTML)
}
assert(!/scrub|wipe|singer|DJ|clean it/i.test($('copy').innerHTML))
level.answers[0].forEach(pick);assert(locked&&lives===3&&points>0&&!ended)
if(i>=30){
for(let x of level.free){
$('retry').onclick();$('panel').close()
pick(x)
if(level.duo){assert(!locked&&first===x&&lives===3);pick(level.free.find(y=>y!==x))}
assert(locked)
assert.equal(lives,level.answers[0].includes(x)&&(!level.duo||level.answers[0].includes(level.free.find(y=>y!==x)))?3:2)
}
}
let old=level
$('retry').onclick();assert(n===i&&$('panel').open&&points===0&&level.guys===old.guys)
$('panel').close()
if(setting&&i){if(studying){deadline=0;tick()};deadline=0;tick();assert(locked&&lives===2&&!ended)}
if(i<44){$('advance').onclick();assert(n===i+1&&$('panel').open);$('panel').close()}else assert($('advance').disabled)
}}
console.log('All 45 rounds tested with and without the timer. Retry, timeout, next, blackout and jump passed.')
`)
