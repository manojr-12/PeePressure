const assert=require('assert'),nodes={}
function el(){let set=new Set;return {toDataURL(){return 'data:image/png'},style:{setProperty(){}},dataset:{},children:[],append(a){this.children.push(a);this.firstChild=this.children[0]},replaceWith(){},replaceChildren(){this.children=[]},getContext(){return {fillRect(){},fillText(){},drawImage(){},translate(){},scale(){},clearRect(){},resetTransform(){},getImageData(){return {data:[]}},putImageData(){}}},classList:{add(x){set.add(x)},toggle(x,v){if(v)set.add(x);else set.delete(x)},remove(x){set.delete(x)},contains(x){return set.has(x)}},setAttribute(){},showModal(){this.open=true},close(){this.open=false;this.onclose()}}}
const document={fonts:null,body:el(),getElementById:id=>nodes[id]??=el(),createElement:el,addEventListener(){}},window={},navigator={}
let next;const setTimeout=f=>next=f,clearTimeout=()=>{}
eval(require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+`
function ready(){
if($('panel').open)$('panel').close()
if(studying){pick(level.answers[0][0]);assert(!first&&!locked);deadline=0;tick();assert(dark&&!studying)}
}
assert(warmup&&lives===3&&points===0);pick(6);assert(lives===3&&points===0);next();pick(2);assert(lives===3);next();pick(3);next();assert(!warmup&&n===0&&lives===3&&!points)
warmup=true;draw();pick(6);$('skip').onclick();assert(!warmup&&n===0&&lives===3&&!points&&!locked)
let dirtyWins=0,cleanWins=0;for(let j=0;j<100;j++){
for(let i=0;i<45;i++){
assert.equal(i,n);ready();for(let t=0;t<22;t++)animateCast()
let {slots,guys,out,free,answers,duo,walls}=level
let opts=duo?free.flatMap(x=>free.filter(y=>y>x).map(y=>[x,y])):free.map(x=>[x])
function gap(a,b){return Math.abs(a-b)+2*walls.filter(x=>x>=Math.min(a,b)&&x<Math.max(a,b)).length}
let distances=opts.map(a=>{let d=duo?gap(...a):99;for(let x of a)for(let y of guys)d=Math.min(d,gap(x,y));return d})
let unlock=Math.min(8,3+Math.floor(i/5))
assert(level.cast.every(id=>id<=Math.max(4,unlock)));if([10,15,20,25].includes(i))assert(level.cast.includes(unlock))
if(level.packed){
assert.deepStrictEqual(free,slots.filter(x=>!guys.includes(x)&&!out.includes(x)))
assert(!level.dirty.includes(level.exit))
if(i===32)assert(level.dirty.includes(answers[0][0]))
let ranks=[0,5,3,2,1,8,4,6,7]
let ratings=opts.map(p=>{let v=p.filter(x=>level.dirty.includes(x)).length*5;for(let x of p)for(let y of [x-1,x+1])if(!level.walls.includes(Math.min(x,y))&&level.guys.includes(y))v+=ranks[level.cast[level.guys.indexOf(y)]];if(p.length===2&&gap(...p)===1)v+=4;return v})
assert(Math.min(...ratings)>0);assert.deepStrictEqual(answers,opts.filter((_,k)=>ratings[k]===Math.min(...ratings)));assert(answers.length===1)
}else assert.deepStrictEqual(answers,opts.filter((_,i)=>distances[i]===Math.max(...distances)));assert(answers.length<opts.length)
if(!dark)for(let x of guys.concat(out))pick(x);assert(!locked&&!first)
if(duo){pick(free[0]);pick(free[0]);assert(!first)}
answers[0].forEach(pick);assert(locked&&lives===3)
if(level.packed&&level.dirty.length){
if(answers[0].some(x=>level.dirty.includes(x))){dirtyWins++;for(let x of answers[0])assert(!$('row').children[x-1].classList.contains('filthy'))}else cleanWins++
}
next()}
assert(ended&&streak===45);$('action').onclick();assert(!ended&&points===0&&lives===3)
}
pick(1);assert($('row').children[1].classList.contains('sideeye'));next();ready();deadline=0;tick();next();deadline=0;pick(level.free[0]);next();assert(ended&&lives===0)
$('action').onclick();assert(!ended&&n===0&&lives===3&&points===0&&!streak)
for(let i=1;i<45;i++){
n=i;draw();ready();lives=1;points=500;peak=streak=3
deadline=0;tick();next();assert(ended&&lives===0&&$('panel').open)
let best=record;$('action').onclick();assert(!ended&&n===0&&lives===3&&points===0&&!streak&&record===best)
}
n=20;draw();ready();pick(level.guys[0]);assert(lives===2&&!dark)
start();lives=2;for(let i=0;i<5;i++){ready();level.answers[0].forEach(pick);next()}assert.equal(lives,3)
$('panel').close();start();n=2;draw();pick(level.dirty[0]);assert(locked&&lives===2&&$('sign').textContent==='EWW, NO!')
assert($('tweet').href.startsWith('https://x.com/intent/tweet?text='))
for(let i of [17,19,22,26,30,35,40,44]){start();n=i;draw();ready();let bad=level.free.filter(x=>!level.answers[0].includes(x));pick(bad[0]);if(level.duo)pick(level.answers[0][0]);assert.equal(lives,2);assert($('hint').textContent.includes('Try'))}
assert(dirtyWins>=100&&cleanWins>0);console.log({dirtyWins,cleanWins});console.log('4500 rounds + 44 timed losses and restarts, darkness, reaction, heart, timeout, restart passed')
`)