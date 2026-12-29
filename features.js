// Added features. Uses the same saved data as index.html.
(()=>{
document.head.append(el('style',{textContent:`:root{color-scheme:dark;--bg:#0d1117;--card:#161d27;--ink:#eaf2f8;--line:#2b3848}body{--c:#0e7490;max-width:760px}
html,body{overflow-x:hidden}.row>*{min-width:0}p,.item span,.card{overflow-wrap:anywhere}#tabs{display:grid;grid-template-columns:repeat(5,1fr);margin-bottom:16px}#tabs button{padding:8px 2px;font-size:14px}h2{margin-top:28px}#toast:not(:empty){position:fixed;bottom:calc(16px + env(safe-area-inset-bottom));left:20%;right:20%;text-align:center;background:#22d3ee;color:#06141a;padding:10px;border-radius:8px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}.card{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px}.card b{display:block;font-size:24px;color:#22d3ee}progress{accent-color:#22d3ee}`}));
const init=()=>{db.weights??=[];db.food??=[];db.prof??={0:{start:265,goal:225}};db.prof[db.who]??={};db.done??={};db.warm??=[];db.live??={};db.restPref??={};db.tpls??={};db.tpls[db.who]??=structuredClone(db.tpl);db.tpl=db.tpls[db.who];
if(!db.more?.[db.who]){(db.more??={})[db.who]=1;for(const[n,l]of Object.entries({Upper:['Bench press','Barbell row','Overhead press','Lat pulldown'],Lower:['Squat','Romanian deadlift','Leg press','Calf raise'],'Chest and Triceps':['Bench press','Incline dumbbell press','Triceps pushdown'],'Back and Biceps':['Barbell row','Lat pulldown','Biceps curl'],Shoulders:['Overhead press','Lateral raise']})){db.tpl[n]??=l;l.forEach(x=>{if(!db.ex.includes(x)){db.ex.push(x);db.groups[x]??=x==='Lateral raise'?'Shoulders':'Other'}})}}
if(tpl&&!db.tpl[tpl])tpl='';if(!db.presets){db.presets=1;
for(const[name,old,list]of[['Push','Bench press,Overhead press',[['Bench press','Chest'],['Overhead press','Shoulders'],['Incline dumbbell press','Chest'],['Triceps pushdown','Arms']]],['Pull','Deadlift,Barbell row',[['Deadlift','Back'],['Barbell row','Back'],['Lat pulldown','Back'],['Biceps curl','Arms']]],['Legs','Squat',[['Squat','Legs'],['Romanian deadlift','Legs'],['Leg press','Legs'],['Calf raise','Legs']]],['Full body','',[['Squat','Legs'],['Bench press','Chest'],['Barbell row','Back'],['Overhead press','Shoulders']]]]){
if(db.tpl[name]&&String(db.tpl[name])!==old)continue;db.tpl[name]=list.map(([x,g])=>{db.ex.includes(x)||db.ex.push(x);db.groups[x]??=g;return x})}}if(db.names[0]==='Me')db.names[0]='Nate';if(db.names[1]==='Partner')db.names[1]='Bridgette'};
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
const addWeight=()=>{init();const lb=num('Body weight today (lb)');if(lb){db.weights.push({who:db.who,t:Date.now(),lb,m:''});save()}};
const addFood=()=>{init();const c=num('Calories to add'),g=num('Protein to add (g)');if(c===undefined&&g===undefined)return;let f=food();if(!f){f={who:db.who,d:today(),cal:0,pro:0,carb:0,fat:0,water:0};db.food.push(f)}f.cal+=c||0;f.pro+=g||0;save()};
const start=()=>{db.start[db.who]??=Date.now();tab='Lift';save()};
function cols(vals,label){if(!vals.some(v=>v))return p(label+': nothing logged in the last 8 weeks.');const hi=Math.max(...vals),d=el('div',{className:'card'});
d.innerHTML=`<svg viewBox="0 0 300 120" preserveAspectRatio="none">${vals.map((v,i)=>`<rect x="${i*38+2}" y="${120-v/hi*115}" width="30" height="${v/hi*115}" fill="#22d3ee"/>`).join('')}</svg>`;
d.prepend(`${label}, last 8 weeks (oldest to now): ${vals.map(Math.round).join(', ')}`);return d}
const weeks=()=>[...Array(8)].map((_,i)=>{const m=monday(new Date());m.setDate(m.getDate()-7*(7-i));return m});
const home=()=>{init();const P=db.prof[db.who],w=weights(),cur=w.at(-1)?.lb,prev=w.at(-2)?.lb,{m,n}=week(),goal=db.week[db.who],lb=v=>v===undefined?'–':+v.toFixed(1)+' lb';
const pct=cur&&P.start>P.goal&&P.goal?Math.round(Math.max(0,Math.min(1,(P.start-cur)/(P.start-P.goal)))*100):null;
const wk=w.filter(x=>inWeek(x.t,m)),fd=mine(db.food).filter(x=>inWeek(x.d,m)),avg=k=>fd.length?Math.round(fd.reduce((a,x)=>a+x[k],0)/fd.length):0;
const sets=mine(db.sets),recent=[...sets.slice(-5).map(x=>[x.t,`Set: ${x.ex} ${fmt(x)}`]),...w.slice(-5).map(x=>[x.t,`Weight: ${x.lb} lb`]),...mine(db.cardio).slice(-5).map(x=>[x.t,`${x.type}: ${x.min} min`]),...mine(db.food).slice(-5).map(x=>[Date.parse(x.d),`Food: ${x.cal} cal, ${x.pro} g protein`]),...mine(db.workouts).slice(-5).map(x=>[x.t,`Workout finished: ${x.min} min`])].sort((a,b)=>b[0]-a[0]).slice(0,6);
return[h(db.names[db.who]+'’s dashboard'),row(btn(db.start[db.who]?'Return to workout':'Start Workout',start,true)),row(btn('Log Weight',addWeight),btn('Log Food',addFood)),
p(`Workouts this week: ${n} of ${goal}${n>=goal?' ✓ Goal met':''}. Streak: ${streak()} weeks.`),el('progress',{max:goal,value:n}),
h('Weight'),w.length?'':p('No weigh-ins yet. Tap Log Weight to add your first.'),
grid(card('Most recent',lb(cur)),card('Previous',lb(prev)),card('Start',lb(P.start)),card('Goal',lb(P.goal)),card('Total lost',cur&&P.start?lb(P.start-cur):'–'),card('Left to goal',cur&&P.goal?lb(Math.max(0,cur-P.goal)):'–')),
p(pct===null?'Set start and goal weights and log a weigh-in to see progress.':pct+'% of the way to your goal'),el('progress',{max:100,value:pct||0}),
row(btn('Set start and goal weight',()=>{P.start=num('Starting weight (lb)',P.start);P.goal=num('Goal weight (lb)',P.goal);save()})),chart(w.map(x=>x.lb),'Weight (lb)'),
h('This week'),grid(card('Workouts',n),card('Weight change',wk.length>1?lb(wk.at(-1).lb-wk[0].lb):'–'),card('Avg calories',avg('cal')),card('Avg protein',avg('pro')+' g'),card('Calories today',food()?.cal||0),card('Protein today',(food()?.pro||0)+' g')),
h('Strength'),row(sel(db.ex,ex,v=>{ex=v;draw()},'Exercise')),chart(strength(ex),`${ex} estimated 1-rep max (${db.unit})`),
cols(weeks().map(m=>[...days(db.who)].filter(x=>inWeek(x,m)).length),'Workout days'),
cols(weeks().map(m=>sets.filter(x=>inWeek(x.t,m)).reduce((a,x)=>a+kg(x)*x.r,0)/(db.unit==='lb'?.4536:1)),`Volume (${db.unit})`),
h('Recent records'),...records().slice(0,5).map(x=>p(`${x.ex}: ${fmt(x)}`)),records().length?'':p('Beat a previous best and it appears here.'),
h('Recent activity'),...(recent.length?recent.map(([t,x])=>p(`${new Date(t).toLocaleDateString()} · ${x}`)):[p('Nothing yet. Start a workout or log your weight.')])]};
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
Object.assign(views,{Home:home,Lift:()=>{init();const st=db.start[db.who],done=st?db.done[db.who]?.st===st?db.done[db.who].list:[]:[];return[
h('Preset workouts'),grid(...Object.keys(db.tpl).map(n=>btn(n,()=>{tpl=n;ex=db.tpl[n][0];w=r='';db.start[db.who]??=Date.now();save()},tpl===n))),
tpl&&db.tpl[tpl]?p(db.tpl[tpl].map(x=>(done.includes(x)?'✓ ':'')+x).join(' → ')):p('Tap a preset to start it. Use Edit workout to change one or make your own.'),
tpl&&db.tpl[tpl]?row(btn('Delete '+tpl+' preset',()=>{if(confirm('Delete this preset? Logged sets are kept.')){delete db.tpl[tpl];tpl='';save()}})):'',
st?p(`Completed: ${done.join(', ')||'none yet'}`):p('Tap Start workout, choose an exercise, then log each set.'),
st?row(btn(done.includes(ex)?ex+' ✓ completed':'Mark '+ex+' complete',()=>{const list=[...new Set([...done,ex])];db.done[db.who]={st,list};const next=db.tpl[tpl]?.find(x=>!list.includes(x));if(next){ex=next;w=r=''}save()}),btn('Discard timer',()=>{if(confirm('Stop this workout timer? Logged sets are kept.')){delete db.start[db.who];save()}})):'',
row(btn('Rest 90 sec',()=>rest(90)),btn('Custom rest',()=>{const n=num('Seconds');if(n>0)rest(n)})),...lift()]},Body,Food,Stats,Plan:old.Plan,Progress:old.Progress,Workouts:old.Workouts,More:old.More});
let audio,bell;const timer=rest;
rest=sec=>{timer(sec);clearTimeout(bell);try{audio??=new AudioContext();audio.resume();bell=setTimeout(()=>{const o=audio.createOscillator();o.connect(audio.destination);o.start();o.stop(audio.currentTime+.6)},sec*1000)}catch(e){}};
const bar=el('div',{id:'bar'}),note=el('div',{id:'toast',role:'status'});$('#m').before(bar);document.body.append(note);
const view=draw,keep=save;let hide,snap=JSON.stringify({...db,who:0});
draw=()=>{view();bar.replaceChildren(db.start[db.who]&&tab!=='Lift'?btn('Workout in progress: tap to return',()=>{tab='Lift';draw()},true):'')};
save=()=>{keep();const n=JSON.stringify({...db,who:0});if(n!==snap&&localStorage.getItem(KEY)===JSON.stringify(db)){note.textContent='Saved ✓';clearTimeout(hide);hide=setTimeout(()=>note.textContent='',2000)}snap=n};
let build=null;const base2=views.Lift;
const field=(label,o,k)=>el('label',{},label,el('input',{type:'number',inputMode:'decimal',ariaLabel:label,value:o[k]??'',oninput:e=>o[k]=e.target.value}));
views.Lift=()=>{init();db.plan??={};const mineP=db.plan[db.who]??={};
if(build){const B=build;return[h('Build my workout'),el('label',{},'Workout name',el('input',{ariaLabel:'Workout name',value:B.name,oninput:e=>B.name=e.target.value})),
p('Tick your lifts in the order you will do them. Weight is optional.'),
...db.ex.flatMap(x=>{const o=B.t[x]??={...mineP[x]},on=B.list.includes(x);return[row(btn((on?'✓ '+(B.list.indexOf(x)+1)+'. ':'')+x,()=>{B.list=on?B.list.filter(y=>y!==x):[...B.list,x];draw()},on)),on?row(field(x+' sets',o,'s'),field(x+' reps',o,'r'),field(x+' weight',o,'w')):'']}),
row(btn('Save workout',()=>{const n=B.name.trim();if(!n||!B.list.length)return alert('Enter a name and tick at least one lift.');
if(db.tpl[n]&&!confirm('Replace the preset called '+n+'?'))return;db.tpl[n]=B.list;B.list.forEach(x=>mineP[x]={...B.t[x]});tpl=n;ex=B.list[0];w=r='';build=null;save()},true),btn('Cancel',()=>{build=null;draw()}))]}
const t=mineP[ex],sets=Math.min(20,Math.floor(+t?.s||0)),reps=Math.floor(+t?.r||0),wt=w!==''?w:t?.w??'';
return[row(btn('Build my own workout',()=>{build={name:'',list:[],t:{}};draw()},true)),
sets>0&&reps>0?row(btn(`Log all ${sets} × ${reps} of ${ex}`,()=>{if(wt===''||!(+wt>=0))return alert('Enter the weight first.');
db.start[db.who]??=Date.now();const now=Date.now();for(let i=0;i<sets;i++)db.sets.push({who:db.who,ex,w:+wt,r:reps,u:db.unit,e:'',t:now+i});save()},true)):'',...base2()]};
const lift3=views.Lift;
function next(){const all=mine(db.sets).filter(s=>s.ex===ex);if(!all.length)return null;
const ds=[...new Set(all.map(s=>day(s.t)))],ses=d=>all.filter(s=>day(s.t)===d),last=ses(ds.at(-1)),top=heaviest(last),at=last.filter(s=>s.w===top.w),reps=Math.min(...at.map(s=>s.r)),best=a=>Math.max(...a.map(s=>kg(s)*(1+s.r/30)));
const down=ds.length>1&&best(last)<best(ses(ds.at(-2)))*.97,hard=at.some(s=>+s.e>=10),step=top.u==='lb'?5:2.5;
if(down||hard)return{w:top.w,r:reps,why:down?'Performance dipped last time, so repeat before adding more.':'That was a max effort, so repeat it.'};
return reps>=12?{w:top.w+step,r:8,why:'You reached 12 reps, so add weight.'}:{w:top.w,r:reps+1,why:'Add one rep before adding weight.'}}
views.Lift=()=>{const base=lift3();if(build)return base;const st=db.start[db.who],n=next();
if(st&&db.live[db.who]?.st!==st)db.live[db.who]={st,off:0,at:0,note:''};const L=st?db.live[db.who]:null;
const warm=mine(db.warm).filter(s=>s.ex===ex&&day(s.t)===today()),out=el('p',{}),P={t:w,b:db.unit==='lb'?45:20};
const calc=()=>{let left=(P.t-P.b)/2,a=[];if(!(P.t>0)||left<0){out.textContent='Enter a total at least as heavy as the bar.';return}for(const q of db.unit==='lb'?[45,35,25,10,5,2.5]:[25,20,15,10,5,2.5,1.25])while(left>=q){a.push(q);left-=q}out.textContent='Each side: '+(a.join(' + ')||'empty')+(left?` (${left} short)`:'')};
const inp=k=>el('input',{type:'number',inputMode:'decimal',ariaLabel:k==='t'?'Plate target':'Bar weight',placeholder:k==='t'?'Total weight':'Bar',value:P[k],oninput:e=>{P[k]=e.target.value;calc()}});
return[L?row(btn(L.at?'Resume workout':'Pause workout',()=>{if(L.at){L.off+=Date.now()-L.at;L.at=0}else L.at=Date.now();save()},!!L.at),btn('Workout note',()=>{L.note=ask('Workout note',L.note);save()})):'',
L?.note?p('Note: '+L.note):'',
...(n?[p(`Suggested for ${ex}: ${n.w} ${db.unit} × ${n.r}. ${n.why}`),row(btn('Use suggestion',()=>{w=String(n.w);r=String(n.r);draw()}))]:[]),
row(btn('Log as warm-up',()=>{if(w===''||!(+r>0))return alert('Enter weight and reps first.');db.warm.push({who:db.who,ex,w:+w,r:+r,u:db.unit,t:Date.now()});save()}),btn('Rest 30 sec',()=>rest(30)),btn(`Auto rest: ${db.restPref[db.who]||120}s`,()=>{const v=num('Rest after each set, in seconds',db.restPref[db.who]||120);if(v>0){db.restPref[db.who]=v;save()}})),
warm.length?p('Warm-ups today: '+warm.map(fmt).join(', ')):'',...base,h('Plate calculator'),row(inp('t'),inp('b')),out]};
views.Workouts=()=>{const list=mine(db.workouts).slice().reverse().map(x=>{const names=x.done.map(d=>d.split(': ')[0]).filter(d=>db.ex.includes(d));
const c=el('div',{className:'card'},el('b',{textContent:`${new Date(x.t).toLocaleDateString()} · ${x.min} min`}),...x.done.map(p),row(btn('Repeat',()=>{if(!names.length)return alert('No lifts to repeat.');tpl='Repeat workout';db.tpl[tpl]=names;ex=names[0];tab='Lift';save()}),del(db.workouts,x)));return c});
return[h('Workout history'),el('input',{placeholder:'Search exercise, note or date',ariaLabel:'Search workouts',oninput:e=>list.forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(e.target.value.toLowerCase()))}),...(list.length?list:[p('Finish a workout and it shows up here.')])]};
const full=views.Lift;let sub='Train';
const HOW={Squat:'Bar on upper back, feet about shoulder width. Sit down and back, knees following toes, then stand up.','Bench press':'Feet flat, shoulder blades back. Lower the bar to mid chest, then press up. Use a spotter or safety bars.',Deadlift:'Bar over mid foot, back flat. Push the floor away and stand tall. Keep the bar close.','Overhead press':'Brace your stomach and press from the shoulders to overhead without leaning back.','Barbell row':'Hinge forward with a flat back and pull the bar to your lower ribs.','Incline dumbbell press':'On an inclined bench, press the dumbbells up and lower them slowly.','Triceps pushdown':'Elbows by your sides, straighten your arms, return slowly.','Lat pulldown':'Pull the bar to your upper chest, driving elbows down. Avoid swinging.','Biceps curl':'Elbows still, curl up, lower slowly.','Romanian deadlift':'Soft knees, push hips back with a flat back until you feel your hamstrings, then stand.','Leg press':'Feet shoulder width. Lower under control and do not lock your knees hard.','Calf raise':'Rise onto your toes, pause, lower all the way.','Lateral raise':'With light weights, raise arms out to shoulder height, then lower slowly.'};
function area(label,val,onSave){const t=el('textarea',{value:val||'',ariaLabel:label,placeholder:label,rows:3,style:'width:100%;font:inherit;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:10px'});return[t,row(btn('Save note',()=>onSave(t.value.trim())))]}
function train(){const names=Object.keys(db.tpl),list=tpl&&db.tpl[tpl]?db.tpl[tpl]:db.ex;if(!list.includes(ex))ex=list[0]||db.ex[0];
const st=db.start[db.who],mineS=mine(db.sets).filter(x=>x.ex===ex),done=mineS.filter(x=>st&&x.t>=st),last=mineS.at(-1),n=next();
const inp=(label,v,f)=>el('label',{},label,el('input',{type:'number',inputMode:'decimal',ariaLabel:label,value:v,oninput:e=>f(e.target.value)}));
return[h('1. Pick a workout'),grid(...names.map(x=>btn(x,()=>{tpl=x;ex=db.tpl[x][0];w=r='';save()},tpl===x))),
h('2. Pick an exercise'),grid(...list.map(x=>btn((st&&mine(db.sets).some(y=>y.ex===x&&y.t>=st)?'✓ ':'')+x,()=>{ex=x;w=r='';draw()},ex===x))),
h(ex),p(HOW[ex]||'No how-to for this lift yet. Add your own note below.'),
p(last?`Last time: ${fmt(last)}.`:'First time: pick a light weight you could lift about 12 times with good form.'),
n?row(btn(`Fill in suggestion: ${n.w} ${db.unit} × ${n.r}`,()=>{w=String(n.w);r=String(n.r);draw()})):'',
h('3. Do a set, then log it'),row(inp('Weight ('+db.unit+')',w,v=>w=v),inp('Reps (times lifted)',r,v=>r=v)),row(btn('Log set',logSet,true)),el('h2',{id:'timer'}),
p(done.length?`Sets logged this workout: ${done.map(fmt).join(', ')}`:'Aim for 3 sets. Rest starts after you log one.'),
h('My notes for '+ex),...area('Seat height, grip, how it felt',db.notes[ex],v=>{db.notes[ex]=v;save()}),
h('4. Done?'),row(btn('Finish and save workout',finish,true))]}
function notes(){db.journal??=[];return[h('My notes'),...area('Goals, soreness, questions…','',v=>{if(!v)return alert('Write something first.');db.journal.push({who:db.who,t:Date.now(),text:v});save()}),
...mine(db.journal).slice().reverse().map(x=>item(`${new Date(x.t).toLocaleDateString()}: ${x.text}`,del(db.journal,x))),mine(db.journal).length?'':p('No notes yet.')]}
const guide=()=>[h('New to lifting?'),p('A rep is one lift. A set is a group of reps done without stopping.'),p('Start with Full body, 2 or 3 days a week, with a rest day between.'),p('Do a few easy warm-up reps first. Pick a weight that leaves you 2 or 3 good reps in the tank.'),p('Add reps before adding weight.'),p('Stop if you feel sharp pain, chest pain or dizziness. Ask a coach to check your form.'),h('How to do each lift'),...Object.entries(HOW).flatMap(([n,t])=>[el('b',{textContent:n}),p(t)])];
views.Lift=()=>{const all=full(),pages={Train:train,Notes:notes,Guide:guide,'All tools':()=>all};
return[grid(...Object.keys(pages).map(n=>btn(n,()=>{sub=n;build=null;draw()},sub===n))),...pages[sub]()]};
document.head.append(el('style',{textContent:`
body{max-width:820px;margin:0 auto;padding-left:88px;background:linear-gradient(160deg,#121a33,#0d1117 45%,#1b1030) fixed;font-family:system-ui,sans-serif}
#tabs{position:fixed;left:0;top:0;bottom:0;width:78px;margin:0;display:flex;flex-direction:column;gap:8px;padding:calc(12px + env(safe-area-inset-top)) 6px;background:#0a0f1d;border-right:1px solid #2b3848;overflow-y:auto;z-index:2}
#tabs button{flex:none;font-size:12px;padding:8px 0;border:0;background:none;border-radius:14px}#tabs b{display:block;font-size:24px}#tabs button.on{background:linear-gradient(135deg,#06b6d4,#7c3aed)}
header{font-size:26px;font-weight:800;margin:4px 0 10px;background:linear-gradient(90deg,#22d3ee,#a78bfa,#f472b6);-webkit-background-clip:text;color:transparent}
button{border-radius:14px;font-weight:600}button.on{background:linear-gradient(135deg,#0891b2,#6d28d9);border-color:transparent;color:#fff}
input,select{border-radius:12px}h2{border-left:5px solid #22d3ee;padding-left:10px}h2:nth-of-type(even){border-color:#f472b6}
.card{border-radius:16px;border-top:4px solid #22d3ee}.card:nth-child(4n+2){border-top-color:#a78bfa}.card:nth-child(4n+3){border-top-color:#f472b6}.card:nth-child(4n){border-top-color:#fbbf24}
.grid{grid-template-columns:repeat(auto-fit,minmax(110px,1fr))}summary{padding:14px;border-radius:14px;background:#1c2740;font-weight:700;margin-top:16px}`}));
$('#who').before(el('header',{textContent:'💪 Our Lifts'}));
const home2=views.Home;views.Home=()=>{const k=home2(),i=k.findIndex(x=>x.textContent==='This week');return i<0?k:[...k.slice(0,i),el('details',{},el('summary',{textContent:'See charts, records and activity'}),...k.slice(i))]};
const groups={Home:['🏠',['Home']],Lift:['🏋️',['Lift']],Body:['⚖️',['Body']],Food:['🍎',['Food']],Progress:['📈',['Stats','Progress','Plan','Workouts']],More:['⚙️',['More']]};
const titles={Stats:'Summary',Progress:'Goals',Plan:'Calendar',Workouts:'History'},draw2=draw;
draw=()=>{draw2();$('#tabs').replaceChildren(...Object.entries(groups).map(([n,[icon,v]])=>{const b=btn(n,()=>{tab=v[0];draw()},v.includes(tab));b.prepend(el('b',{textContent:icon,ariaHidden:'true'}));return b}));
if(groups.Progress[1].includes(tab))$('#m').prepend(grid(...groups.Progress[1].map(v=>btn(titles[v],()=>{tab=v;draw()},tab===v))))};
tab='Home';init();draw();
})();
