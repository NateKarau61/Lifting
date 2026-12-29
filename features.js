// Added features. Uses the same saved data as index.html.
(()=>{
document.head.append(el('style',{textContent:`:root{color-scheme:dark;--bg:#0d1117;--card:#161d27;--ink:#eaf2f8;--line:#2b3848}body{--c:#0e7490;max-width:760px}
#tabs{flex-wrap:wrap}#tabs>*{flex:1 0 18%}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}.card{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px}.card b{display:block;font-size:24px;color:#22d3ee}progress{accent-color:#22d3ee}`}));
const init=()=>{db.weights??=[];db.food??=[];db.prof??={0:{start:265,goal:225}};db.prof[db.who]??={}};
const today=()=>day(Date.now()),num=(q,d)=>{const v=ask(q,d??'');if(v==='')return d;const n=Number(v);if(!(n>=0&&n<100000)){alert('Enter a number, 0 or more.');return d}return n};
const card=(t,v)=>el('div',{className:'card'},t,el('b',{textContent:v})),grid=(...k)=>el('div',{className:'grid'},...k);
const e1=s=>Math.round(s.w*(1+(s.r-1)/30));
function chart(vals,label){if(vals.length<2)return p(label+': add entries on two days to see a chart.');
const lo=Math.min(...vals),hi=Math.max(...vals),d=el('div',{className:'card'});
d.innerHTML=`<svg viewBox="0 0 300 120" preserveAspectRatio="none"><polyline fill="none" stroke="#22d3ee" stroke-width="3" points="${vals.map((v,i)=>`${i*300/(vals.length-1)},${110-(v-lo)/(hi-lo||1)*100}`).join(' ')}"/></svg>`;
d.prepend(`${label}: low ${Math.round(lo)}, high ${Math.round(hi)}`);return d}
const weights=()=>mine(db.weights).slice().sort((a,b)=>a.t-b.t);
const strength=name=>{const by={};mine(db.sets).filter(s=>s.ex===name).forEach(s=>by[day(s.t)]=Math.max(by[day(s.t)]||0,kg(s)/(db.unit==='lb'?.4536:1)*(1+(s.r-1)/30)));return Object.values(by)};
const records=()=>{const best={},out=[];mine(db.sets).forEach(s=>{if(best[s.ex]&&kg(s)>best[s.ex])out.push(s);best[s.ex]=Math.max(best[s.ex]||0,kg(s))});return out.reverse()};
const week=()=>{const m=monday(new Date());return{m,n:[...days(db.who)].filter(x=>inWeek(x,m)).length}};
function streak(){let{m,n}=week(),g=db.week[db.who],k=n>=g?1:0;for(;;){m.setDate(m.getDate()-7);if([...days(db.who)].filter(x=>inWeek(x,m)).length<g)return k;k++}}
const food=()=>mine(db.food).find(f=>f.d===today());
const F=[['cal','Calories'],['pro','Protein (g)'],['carb','Carbs (g)'],['fat','Fat (g)'],['water','Water (oz)']];
const bars=()=>F.flatMap(([k,n])=>{const v=food()?.[k]||0,t=db.prof[db.who]['t'+k];return[p(`${n}: ${v}${t?' of '+t:' (no target set)'}`),el('progress',{max:t||1,value:t?v:0})]});
const home=()=>{init();const P=db.prof[db.who],w=weights(),now=w.at(-1)?.lb,f=food(),{n}=week();
return[h('Dashboard'),grid(card('Current weight',now?now+' lb':'Not logged'),card('Start weight',P.start?P.start+' lb':'Not set'),card('Goal weight',P.goal?P.goal+' lb':'Not set'),
card('Total lost',now&&P.start?+(P.start-now).toFixed(1)+' lb':'–'),card('Workouts this week',`${n} of ${db.week[db.who]}`),card('Streak',streak()+' weeks'),card('Calories today',f?.cal||0),card('Protein today',(f?.pro||0)+' g')),
el('progress',{max:db.week[db.who],value:n,ariaLabel:'Weekly training progress'}),
row(btn('Set start and goal weight',()=>{P.start=num('Starting weight (lb)',P.start);P.goal=num('Goal weight (lb)',P.goal);save()})),
chart(w.map(x=>x.lb),'Weight (lb)'),row(sel(db.ex,ex,v=>{ex=v;draw()},'Exercise')),chart(strength(ex),`${ex} estimated 1-rep max (${db.unit})`),
h('Recent records'),...(records().slice(0,5).map(s=>p(`${s.ex}: ${fmt(s)}`))),records().length?'':p('Beat a previous best and it appears here.')]};
const Body=()=>{init();const w=weights(),m=monday(new Date()),wk=w.filter(x=>inWeek(x.t,m));
const edit=x=>{const n=x||{who:db.who,t:Date.now()},lb=num('Body weight (lb)',n.lb);if(!lb)return;n.lb=lb;n.m=ask('Measurements (waist, chest, arms, thighs)',n.m||'');
const d=ask('Date (YYYY-MM-DD)',new Date(n.t).toLocaleDateString('en-CA'));const t=new Date(d+'T12:00').getTime();if(t)n.t=t;x||db.weights.push(n);save()};
return[h('Body weight'),row(btn('Add entry',()=>edit(),true)),p(wk.length?`This week's average: ${(wk.reduce((a,x)=>a+x.lb,0)/wk.length).toFixed(1)} lb`:'No weigh-ins this week.'),chart(w.map(x=>x.lb),'Weight (lb)'),
...w.slice().reverse().map(x=>item(`${new Date(x.t).toLocaleDateString()}: ${x.lb} lb ${x.m||''}`,btn('Edit',()=>edit(x)),del(db.weights,x)))]};
const Food=()=>{init();const P=db.prof[db.who];
const change=(x,add)=>{const n=x||{who:db.who,d:today()};F.forEach(([k,l])=>{const v=num((add?'Add ':'')+l,add?0:n[k]||0);n[k]=add?(n[k]||0)+v:v});db.food.includes(n)||db.food.push(n);save()};
return[h('Nutrition today'),...bars(),row(btn('Add food or water',()=>change(food(),true),true),btn('Daily targets',()=>{F.forEach(([k,l])=>P['t'+k]=num('Daily target: '+l,P['t'+k]));save()})),
h('History'),...mine(db.food).slice(-30).reverse().map(x=>item(`${new Date(x.d).toLocaleDateString()}: ${x.cal} cal, ${x.pro} g protein, ${x.carb} C, ${x.fat} F, ${x.water} oz`,btn('Edit',()=>change(x)),del(db.food,x)))]};
const Stats=()=>{init();const m=monday(new Date()),s=mine(db.sets).filter(x=>inWeek(x.t,m)),mus={},all=mine(db.sets).filter(x=>x.ex===ex),reps={};
s.forEach(x=>{const g=db.groups[x.ex]||'Other';mus[g]=(mus[g]||0)+1});all.forEach(x=>{const k=x.w+' '+x.u;reps[k]=Math.max(reps[k]||0,x.r)});
const w=weights().filter(x=>inWeek(x.t,m)),fd=mine(db.food).filter(x=>inWeek(x.d,m));
const csv=()=>{const rows=[['date','exercise','weight','unit','reps','effort','note'],...mine(db.sets).map(x=>[new Date(x.t).toISOString(),x.ex,x.w,x.u,x.r,x.e||'',x.note||''])];
el('a',{href:URL.createObjectURL(new Blob([rows.map(r=>r.map(v=>`"${String(v).replace(/^[=+\-@]/,"'$&").replaceAll('"','""')}"`).join(',')).join('\n')],{type:'text/csv'})),download:'workouts.csv'}).click()};
return[h('This week'),grid(card('Workouts',week().n),card('Total sets',s.length),card(`Volume (${db.unit})`,Math.round(s.reduce((a,x)=>a+kg(x)*x.r,0)/(db.unit==='lb'?.4536:1))),card('Records',records().filter(x=>inWeek(x.t,m)).length),
card('Weight change',w.length>1?(w.at(-1).lb-w[0].lb).toFixed(1)+' lb':'–'),card('Days food logged',fd.length+' of 7')),
p('Muscles trained: '+(Object.entries(mus).map(([g,n])=>`${g} ${n} sets`).join(', ')||'none yet')),
h('Personal records'),row(sel(db.ex,ex,v=>{ex=v;draw()},'Exercise')),p(all.length?`Heaviest: ${fmt(heaviest(all))}. Best estimated 1-rep max: ${Math.max(...all.map(e1))} ${heaviest(all).u}.`:'No sets yet.'),
...Object.entries(reps).map(([k,r])=>p(`Most reps at ${k}: ${r}`)),chart(strength(ex),'Estimated 1-rep max'),row(btn('Export workouts (CSV)',csv))]};
const old={...views},lift=old.Lift;Object.keys(views).forEach(k=>delete views[k]);
Object.assign(views,{Home:home,Lift:()=>[row(btn('Rest 90 sec',()=>rest(90)),btn('Custom rest',()=>{const n=num('Seconds');if(n>0)rest(n)})),...lift()],Body,Food,Stats,Plan:old.Plan,Progress:old.Progress,Workouts:old.Workouts,More:old.More});
let audio,bell;const timer=rest;
rest=sec=>{timer(sec);clearTimeout(bell);try{audio??=new AudioContext();audio.resume();bell=setTimeout(()=>{const o=audio.createOscillator();o.connect(audio.destination);o.start();o.stop(audio.currentTime+.6)},sec*1000)}catch(e){}};
tab='Home';init();draw();
})();
