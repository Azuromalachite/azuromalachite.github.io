function draw({people,historyRows,letters,teams,runs,checks,cards,longInputs}) {

document.documentElement.classList.add('ready');
const el=id=>document.getElementById(id), table=(h,r)=>'<table>'+[h,...r].map((a,i)=>'<tr>'+a.map(v=>i?'<td>'+v+'</td>':'<th>'+v+'</th>').join('')+'</tr>').join('')+'</table>';
function toggle(id,fn){let buttons=[...el(id).children];buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));fn(i)});buttons[0].click()}
const teal='#2445f5',red='#bd3516';
// The interactive figures all read the same pinned public rows as the tables.
function label(x,y,value,color='#142b32'){
  return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-size="14" font-weight="bold">'+value+'</text>';
}
function diagram(id,description,body){
  el(id).setAttribute('aria-label',description);
  el(id).innerHTML=body;
}
function range(id,length,initial,paint){
  const control=el(id);
  control.max=length;
  control.value=initial;
  control.disabled=length===1;
  control.oninput=()=>paint(+control.value-1);
  control.oninput();
}

// One LED per ledger entry, sorted by evidence type.
const ink='#142b32';
const groups=[[],[],[],[]];
for(const row of people){
  const [,w,f]=row;
  groups[w?(f?1:0):(f?2:3)].push(row[0]);
}
function calendar(day){
  const totals=days.map(d=>people.filter(p=>p[4]===d).length);
  el('calendar').setAttribute('aria-label','Daily first appearances, Dec 16 to Jan 1. '+totals.join(', '));
  el('calendar').innerHTML=totals.map((n,i)=>
    '<div class="'+(i===day?'current':i>day?'future':'')+'">'+n+
    '<i style="height:'+100*n/Math.max(...totals)+'px"></i><span>'+(i===16?1:16+i)+'</span></div>').join('');
}
function minute(row){
  const seconds=60/row[2];
  el('timetrack').innerHTML='<b>C'+row[0]+' takes '+seconds.toFixed(1)+' seconds</b>'+
    band(seconds,0,60)+'<small>Blue shows time spent. The remaining '+(60-seconds).toFixed(1)+' seconds are saved.</small>';
}
function sharedView(shared,name){
  const start=shared.findIndex(t=>t.length===3);
  range('share',shared.length,start<0?1:start+1,i=>{
    const members=shared[i];
    const nodes=members.map((person,j)=>{
      const y=83+52*(j-(members.length-1)/2);
      return '<path d="M132 '+y+' C189 '+y+' 181 83 236 83" fill="none" stroke="#79aaa4" stroke-width="3"/>'+
        '<rect x="2" y="'+(y-17)+'" width="132" height="34" rx="4" fill="'+(person===name?teal:ink)+'"/>'+label(68,y+5,person,'white');
    }).join('');
    diagram('map',members.join(', ')+' share one change',nodes+
      '<path d="M234 49H307L337 79V119H234Z" fill="#f7dfbd" stroke="#a64422" stroke-width="2"/>'+
      label(284,82,'ONE')+label(284,101,'CHANGE'));
    el('partnersRead').textContent='Change '+(i+1)+' of '+shared.length+' for '+name+'. '+members.length+' credited names, one change ID. Positions follow ledger order.';
  });
}
function conversation(rows){
  range('message',rows.length,1,i=>{
    const r=rows[i];
    const result=r.back?r.wait.toFixed(1)+' min later':'No reverse header';
    const direction='<path d="M65 56H280l-10-7m10 7-10 7" fill="none" stroke="#2445f5" stroke-width="3"/>';
    const reverse=r.back?'<path d="M280 128H65l10-7m-10 7 10 7" fill="none" stroke="#bd3516" stroke-width="3"/>':'';
    diagram('exchange',r.a+' to '+r.b+'. '+result,
      label(65,21,r.a)+label(280,21,r.b)+
      '<path d="M65 32V152M280 32V152" stroke="#718888" stroke-dasharray="3 4"/>'+
      direction+label(172,95,result,red)+reverse);
    el('chatLinks').innerHTML='Message '+(i+1)+' of '+rows.length+' · '+link(r.id,'Read original')+
      (r.back?' · '+link(r.back,'Read return'):'');
  });
}
function branchView(){
  const names=['WARP only','Both','faster only','Posts only'];
  el('bands').innerHTML=groups.map((g,i)=>{
    const squares=g.map((_,j)=>'<rect width="8" height="8" x="'+(2+j%9*11)+'" y="'+(2+11*Math.floor(j/9))+'" fill="'+[teal,'#bd126a',ink,'#60797b'][i]+'"/>').join('');
    return '<button type="button"><svg aria-hidden="true" viewBox="0 0 101 57">'+squares+'</svg><span>'+g.length+'</span>'+names[i]+'</button>';
  }).join('');
  toggle('bands',i=>el('groupList').textContent=groups[i].join(' · '));
  el('bands').children[1].click();
}
function decoder(key){
  el('probe').oninput=()=>{
    const n=+el('probe').value, dense=checks[n];
    const passed=checks.filter(r=>r.tokens===dense.tokens&&r[key]==='ok').length;
    const names=['8-bit dense','16-bit dense','8-bit sparse','Exact','Default'];
    const outcomes=checks.filter(r=>r.tokens===dense.tokens).map((r,i)=>({
      name:names[i], ok:r[key]==='ok', y:17+i*33
    }));
    const description=outcomes.map(r=>r.name+' '+(r.ok?'completed':'failed')).join(', ');
    diagram('failurePath',dense.tokens+' tokens. '+description,
      outcomes.map(({name,ok,y})=>{
        const x=ok?310:220;
        const mark=ok?'<circle cx="310" cy="'+y+'" r="5" fill="#2445f5"/>':
          '<path d="M214 '+(y-6)+'l12 12m0-12l-12 12" stroke="#cf3314" stroke-width="4"/>';
        return label(55,y+5,name)+'<path d="M116 '+y+'H'+x+'" stroke="'+(ok?'#2445f5':'#cf3314')+'" stroke-width="2"/>'+mark+
          (ok?'':label(277,y+5,'Failed',red));
      }).join(''));
    el('diagnosis').innerHTML='<strong>'+passed+' of 5 finished</strong>'+dense.tokens+' tokens · '+(key==='c407'?'C407':'C409 with repair');
    el('probe').setAttribute('aria-valuetext',dense.tokens+' tokens. '+description);
    const panel=el('matrix').parentElement;
    const tick=el('matrix').querySelectorAll('span')[n];
    panel.scrollLeft+=tick.getBoundingClientRect().left-panel.getBoundingClientRect().left-(panel.clientWidth+92)/2;
    el('matrix').querySelectorAll('span,i').forEach((cell,i)=>cell.classList.toggle('inspect',i%21===n));
  };
  el('probe').oninput();
}
function hardwareView(){
  function budget(){
    const r=cards.find(c=>c.card===el('card').value),jobs=+el('jobs').value;
    const before=jobs*r.stock_seconds,after=jobs*r.seconds;
    el('budget').innerHTML='<strong>'+(before-after).toFixed(2)+' s saved</strong>'+jobs+' × 400 tokens<br>'+before.toFixed(2)+' s → '+after.toFixed(2)+' s';
  }
  menu('card',cards.map(c=>c.card).sort(),'RTX 5090',()=>{
    budget();
    el('metric').querySelector('[aria-pressed=true]').click();
  });
  el('jobs').oninput=budget;
}
function verdict(){
  const answers=['Completion rules out a crash in those jobs. An incorrect placement can still finish.','The interface score concerns proteins. A ligand can move even when that score stays level.','Yes. Compare each predicted ligand with its reference position. The two reported rates differ by roughly nine percentage points.'];
  [...el('quiz').querySelectorAll('button')].forEach((b,i)=>b.onclick=()=>{
    el('quiz').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    el('explain').textContent=answers[i];
  });
}

toggle('fix',i=>{
let k=i?'c409_plus_fix':'c407',m='<b>Tokens</b>'+checks.slice(0,21).map(r=>'<span>'+r.tokens+'</span>').join('');
['8-bit dense','16-bit dense','8-bit sparse','Exact','Default'].forEach((label,j)=>{m+='<b>'+label+'</b>'+checks.slice(j*21,j*21+21).map(r=>'<i title="'+label+', '+r.tokens+' tokens, '+r[k]+'" class="'+(r[k]=='ok'?'">✓':'bad">×')+'</i>').join('')});
el('matrix').innerHTML=m;decoder(k);el('score').textContent=checks.filter(r=>r[k]=='ok').length+' of 105 completed'})
function chart(i){
let a=runs.filter(r=>r.precision_bits==(i?16:8)).sort((r,s)=>r.tokens-s.tokens),w=el('plot').clientWidth||700,x=n=>38+(n-180)*(w-60)/1240,y=n=>215-(n-1.8)*87;
el('plot').setAttribute('viewBox','0 0 '+w+' 255');
let s='<rect x="38" y="10" width="'+(x(500)-38)+'" height="205" fill="#e1eae8"/>';
for(let n of [2,2.5,3,3.5,4])s+='<path stroke="#bdcdcb" d="M38 '+y(n)+'H'+(w-12)+'"/><text x="2" y="'+(y(n)+4)+'">'+n+'×</text>';
for(let n of (w<480?[200,600,1000,1400]:[200,400,600,800,1000,1200,1400]))s+='<text text-anchor="middle" x="'+x(n)+'" y="228">'+n+'</text>';
s+='<text x="'+w/2+'" text-anchor="middle" y="250">Input length (tokens)</text>';
for(let r of a){let b=r.panel=='standard';s+='<circle cx="'+x(r.tokens)+'" cy="'+y(r.speedup)+'" r="'+(b?6:3.6)+'" stroke="'+(b?'#2445f5':'white')+'" stroke-width="'+(b?2:0.7)+'" fill="'+(b?'none':'#bd3516')+'"><title>'+r.tokens+' tokens · '+(+r.speedup).toFixed(3)+'×</title></circle>'}
el('plot').innerHTML='<g font-size="12" fill="#27454b">'+s+'</g>';
el('gap').textContent=i?'Below 500 tokens, extra inputs averaged 6.5% less speedup. At longer lengths the gap was 3.1%.':'Below 500 tokens, extra inputs averaged 9.7% less speedup. At longer lengths the gap was 2.0%.';
el('times').innerHTML=table(['Tokens','Group','Stock ms','New ms','Ratio'],a.map(r=>[r.tokens,r.panel,r.stock_ms,r.warm_ms,(+r.speedup).toFixed(3)+'×']))}
let bit=0;toggle('bits',i=>chart(bit=i));window.onresize=()=>chart(bit);
el('plot').closest('details').addEventListener('toggle',()=>chart(bit));
// A repeated-job estimate, anchored to the published long-input experiment.
function duration(seconds,jobs) {
  if(jobs===1) return seconds.toFixed(1)+' s';
  const minutes=Math.round(seconds/60);
  return minutes<60 ? minutes+' min' :
    Math.floor(minutes/60)+' h '+String(minutes%60).padStart(2,'0')+' min';
}
function queue() {
  const size=Number(el('lengthChoice').value);
  const jobs=Number(el('queueCount').value);
  const rows=longInputs.filter(r=>r.tokens===size);
  const baseline=rows.find(r=>r.mode==='stock').seconds;
  el('queueResult').innerHTML=['stock','16-bit','8-bit'].map(mode=>{
    const time=rows.find(r=>r.mode===mode).seconds;
    const name=mode==='stock'?'Original':'Optimized · '+mode;
    return '<div><b>'+name+'</b><span>'+duration(time*jobs,jobs)+'</span></div>'+
      '<i style="width:'+100*time/baseline+'%"></i>';
  }).join('');
}
el('lengthChoice').onchange=el('queueCount').onchange=queue;
queue();

const metrics=[
  {value:r=>+r.seconds, start:0, end:12, unit:' s',
   caption:'Optimized seconds per job, from 0 to 12. Shorter is faster.'},
  {value:r=>+r.speedup, start:1, end:2.8, unit:'×',
   caption:'Original time divided by optimized time. Bars start at 1× (no gain) and extend to 2.8×.'},
  {value:r=>r.stock_seconds-r.seconds, start:0, end:5.5, unit:' s',
   caption:'Original time minus optimized time. Bars run from 0 to 5.5 seconds saved.'}
];
toggle('metric',i=>{
  const {value,start,end,unit,caption}=metrics[i];
  const rows=[...cards].sort((a,b)=>(i===0?1:-1)*(value(a)-value(b)));
  el('gpu').innerHTML=rows.map(r=>{
    const width=100*(value(r)-start)/(end-start);
    const selected=r.card===el('card').value?'special':'';
    return '<div class="'+selected+'"><span>'+r.card+'</span><i style="width:'+width+
      '%"></i><strong>'+value(r).toFixed(2)+unit+'</strong></div>';
  }).join('');
  el('scale').textContent=caption;
  el('hardware').innerHTML=table(['Card','Stock s','New s','Build','Date'],
    rows.map(r=>[r.card,r.stock_seconds,r.seconds,r.commit,r.measured]));
});
// Each control enhances a complete static explanation.
toggle('pairOptions',i=>{
  const count=[10,3,100][i];
  const pairs=count*(count-1)/2;
  el('pairTotal').textContent=count+' proteins → '+pairs.toLocaleString('en-US')+' pairs';
  // Same pitch in all three states. The diagonal would pair a protein with itself.
  let marks='';
  for(let y=1;y<count;y++) for(let x=0;x<y;x++)
    marks+='<rect x="'+(x*4)+'" y="'+(y*4)+'" width="3.35" height="3.35"/>';
  const inset=count<=10?'<path d="M0 0H42V42H0Z M42 0L208 88 M42 42L208 248" fill="none" stroke="#7d899b"/>'+
    '<g transform="translate(208 88) scale(4)" fill="#2445f5">'+marks+'</g>'+
    '<text x="215" y="81" font-size="15" fill="#22375c">Detail · 4× zoom</text>':'';
  el('pairsDemo').innerHTML='<svg viewBox="0 0 400 400" fill="#2445f5">'+marks+inset+
    '<path d="M0 0L400 400" stroke="#7b899a" stroke-dasharray="3 4"/>'+
    '<g font-size="17" fill="#28394c"><text x="195" y="35">100 columns</text><text x="195" y="58">One cell per pair</text></g></svg>';
  el('pairNote').textContent='Each row adds one protein paired with all earlier ones. The full square always spans 100 proteins per side. A prediction alone cannot establish an interaction.';
});
// Seven choices from the real diagnostic lengths and standard schedule.
// Absence from the C407 file conveys no evidence of success or failure.
const schedule=[200,400,600,800,1000,1200,1400];
const tests=new Map();
for(const row of checks){
  const length=Number(row.tokens);
  if(!tests.has(length)) tests.set(length,[]);
  tests.get(length).push(row);
}
const chosen=new Set();
const grid=el('pickGrid');
const compare=el('compare');
function refreshChoices(){
  el('picked').textContent=chosen.size+' of 7 selected';
  for(const b of grid.children){
    const active=chosen.has(+b.value);
    b.setAttribute('aria-pressed',active);
    b.disabled=!active&&chosen.size===7;
  }
  compare.disabled=chosen.size!==7;
  el('results').textContent='';
}
for(const length of [...new Set([...schedule,...tests.keys()])].sort((a,b)=>a-b)){
  const b=document.createElement('button');
  b.type='button'; b.value=length; b.textContent=length;
  b.onclick=()=>{
    if(chosen.has(length)) chosen.delete(length);
    else if(chosen.size<7) chosen.add(length);
    refreshChoices();
  };
  grid.appendChild(b);
}
el('clearPicks').onclick=()=>{chosen.clear();refreshChoices()};
compare.onclick=()=>{
  const report=[...chosen].sort((a,b)=>a-b).map(length=>{
    const rows=tests.get(length);
    const failed=rows?rows.filter(r=>r.c407!=='ok').length:null;
    const result=rows?failed+' of '+rows.length+' settings failed':'Unknown · no diagnostic here';
    return '<div><b>'+length+'</b><span class="'+(failed?'stop':'')+'">'+result+'</span></div>';
  });
  el('results').innerHTML=report.join('')+'<p>The timed series used '+schedule.join(', ')+' tokens. None of those lengths appears in these 21 diagnostic checks. The two experiments also used different machines and settings.</p>';
};
refreshChoices();
const steps=[...el('papertrail').children];
const lessons=[
  'The proposal explains why a trip to memory might be avoidable.',
  'A second contributor changed how the data were arranged.',
  'The shortcut needs a rule for when to use it.',
  'The code shipped even though the pull request did not carry a merged badge.'
];
let currentStep=0;
function highlightStep(index){
  currentStep=index;
  steps.forEach((step,i)=>{
    step.hidden=i>index;
    step.classList.toggle('active',i===index);
  });
  el('mergeDetail').hidden=index<steps.length-1;
  el('stepLesson').textContent=lessons[index];
  el('trailIndex').textContent='Step '+(index+1)+' of '+steps.length;
  el('prevStep').disabled=index===0;
  el('nextStep').disabled=index===steps.length-1;
}
el('prevStep').onclick=()=>highlightStep(currentStep-1);
el('nextStep').onclick=()=>highlightStep(currentStep+1);
highlightStep(0);

const evidence=[...el('evidenceAnswer').children];
toggle('evidenceOptions',index=>{
  evidence.forEach((answer,i)=>answer.hidden=i!==index);
});
function dot(x,y,r,c){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'}
const days=Array.from({length:17},(_,i)=>i==16?'01-01':'12-'+(16+i));
let timer;
function arrivals(){
 const d=+el('day').value, group=people.filter(p=>p[4]&&days.indexOf(p[4])<=d).sort((a,b)=>days.indexOf(a[4])-days.indexOf(b[4]));
 el('day').setAttribute('aria-valuetext',days[d]+' UTC');calendar(d);
 el('stamp').textContent=(d==16?'1 Jan 2027':(16+d)+' Dec 2026')+' · vermilion marks first appearances';
 el('count').textContent=group.length+' of 66 posting entries';
 el('arrivals').innerHTML=group.map(p=>'<span class="'+(p[4]==days[d]?'today':'')+'">'+p[0]+'</span>').join('')
}
function pause(){clearInterval(timer);timer=null;el('play').textContent='Replay arrivals'}
el('day').oninput=()=>{pause();arrivals()};
el('play').onclick=()=>{
 if(timer||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return pause();
 el('day').value=0;arrivals();el('play').textContent='Pause';
 timer=setInterval(()=>{el('day').stepUp();arrivals();if(el('day').value==16)pause()},600)
};arrivals();
let precision=8;
function race(){
 const rows=historyRows.filter(r=>r[1]==precision).sort((a,b)=>a[0]-b[0]);
 const picked=rows[+el('revision').value],w=el('raceplot').clientWidth||660,x=r=>40+(r[0]-150)*(w-58)/220,low=precision===8?2.6:1.9, high=precision===8?3.8:2.8;
 const y=n=>186-170*(n-low)/(high-low);
 el('raceplot').setAttribute('viewBox','0 0 '+w+' 257');
 let html='';
 for(let n of (precision===8?[2.6,2.9,3.2,3.5,3.8]:[1.9,2.2,2.5,2.8]))html+='<path stroke="#c3d1cf" d="M36 '+y(n)+'H'+(w-12)+'"/><text x="3" y="'+(y(n)+4)+'">'+n+'×</text>';
 for(let n of [150,205,260,315,370])html+='<text x="'+x([n])+'" y="248" text-anchor="middle">C'+n+'</text>';
 html+='<polyline fill="none" stroke="'+teal+'" stroke-width="2" points="'+rows.map(r=>x(r)+','+y(r[3])).join(' ')+'"/>';
 const wins=rows.filter(r=>r[2]===r[3]).length;
 el('recordHeadline').textContent=precision===8?'More than half the 8-bit measurements missed the record':wins+' of '+rows.length+' measurements set a 16-bit record';
 el('recordSummary').textContent=precision+'-bit · '+wins+' records and '+(rows.length-wins)+' other measurements, including the initial baseline among records.';
 html+=rows.map(r=>{
   const win=r[2]===r[3],color=win?teal:ink,top=win?198:213;
   return dot(x(r),y(r[2]),1.9,color)+'<path stroke="'+color+'" d="M'+x(r)+' '+top+'v10"/>';
 }).join('');
 el('jump').onclick=()=>{
   el('revision').value=rows.findIndex(r=>r[0]===344);
   race();
 };
 html+='<circle stroke="'+red+'" stroke-width="3" fill="none" r="6" cx="'+x(picked)+'" cy="'+y(picked[2])+'"/>';
 el('raceplot').innerHTML='<g font-size="12" fill="#142b32">'+html+'</g>';
 el('revision').setAttribute('aria-valuetext','C'+picked[0]);minute(picked);
 el('record').textContent='C'+picked[0]+' · '+picked[2].toFixed(3)+'× measured · '+picked[3].toFixed(3)+'× best so far';
}
toggle('prec',i=>{precision=i?16:8;race()});el('revision').oninput=race;window.addEventListener('resize',race);
function menu(id,names,initial,update){
 const s=el(id);
 s.innerHTML=names.map(n=>'<option>'+n+'</option>').join('');
 s.value=initial;s.onchange=()=>update(s.value);s.onchange()
}
function band(a,b,total){return '<div class="band"><i style="width:'+100*a/total+'%"></i><i style="width:'+100*b/total+'%"></i></div>'}
menu('partner',[...new Set(teams.flat())].sort(),'GENIE',name=>{
 const shared=teams.filter(t=>t.includes(name)),others=shared.flat().filter(n=>n!=name);
 const counts=[...new Set(others)].map(n=>[n,others.filter(x=>x==n).length]).sort((a,b)=>b[1]-a[1]);
 sharedView(shared,name);
 el('partners').innerHTML='<p>'+name+' shares '+shared.length+' change IDs.</p>'+counts.map(([n,k])=>n+' · '+k+band(k,0,shared.length)).join('')
});
const exchanges=letters.map(([id,a,b,time],i)=>{
 const next=letters.slice(i+1).find(r=>r[1]==b&&r[2]==a);
 return {id,a,b,back:next&&next[0],wait:next?(Date.parse(next[3])-Date.parse(time))/60000:null}
});
function link(id,label){return '<a href="https://github.com/sokrypton/colabfold-agents/issues/127#issuecomment-'+id+'">'+label+'</a>'}
menu('sender',['All senders',...new Set(letters.map(r=>r[1]).sort())],'All senders',name=>{
 const rows=exchanges.filter(r=>name=='All senders'||r.a==name);
 const waits=rows.filter(r=>r.back).map(r=>r.wait).sort((a,b)=>a-b),k=waits.length;
 conversation(rows);
 el('traffic').innerHTML=k+' later reversed · '+(rows.length-k)+' without a visible reversal'+band(k,rows.length-k,rows.length)+(k?'Median among reversals · '+((waits[Math.floor(k/2)]+waits[Math.floor((k-1)/2)])/2).toFixed(0)+' min':'');
 const bins=[waits.filter(v=>v<10).length,waits.filter(v=>v>=10&&v<60).length,waits.filter(v=>v>=60).length,rows.length-k];
 el('latency').innerHTML=bins.map((v,j)=>'<div>'+v+'<i style="height:'+115*v/Math.max(...bins)+'px"></i><span>'+['Under 10 min','10–59 min','1 h or more','No later reverse'][j]+'</span></div>').join('');
 el('links').innerHTML=rows.map(r=>'<div>'+link(r.id,r.a+' → '+r.b)+' &nbsp; '+(r.back?link(r.back,'↩ '+r.wait.toFixed(1)+' min'):'—')+'</div>').join('')
});
menu('who',people.map(p=>p[0]).sort(),'AZML-NEON',name=>{
 el('split').innerHTML=[...new Set([name,'PLUMB','WARP','KITE'])].map(n=>{
 const [,w,f,m]=people.find(p=>p[0]==n);
 return '<b>'+n+'</b> · '+m+' posts<br><b style="color:#2445f5">'+w+' WARP</b> · <em>'+f+' faster</em>'+band(w,f,w+f||1)
 }).join('')
});
el('all').innerHTML=table(['Entry','WARP','faster','Posts'],people.map(p=>p.slice(0,4)));

branchView();hardwareView();verdict();

// Keep the full evidence available without a hover or a color distinction.
el('decoderRows').innerHTML=table(
  ['Tokens','Mode','C407','Patched','Control MD5','Patched MD5'],
  checks.map(r=>[r.tokens,r.mode,r.c407,r.c409_plus_fix,r.md5_c407_orbit_dec_0,r.md5_c409_plus_fix]));
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
if(reduced.addEventListener) reduced.addEventListener('change',pause);
else reduced.addListener(pause);
function progress(){
  const max=document.documentElement.scrollHeight-innerHeight;
  el('readProgress').style.width=(max>0?Math.min(100,100*scrollY/max):0)+'%';
}
window.addEventListener('scroll',progress,{passive:true});
progress();
}
fetch('records.json')
  .then(response => {
    if (!response.ok) throw new Error('No chart data');
    return response.json();
  })
  .then(draw)
  .catch(error => {
    document.documentElement.classList.remove('ready');
    console.error(error);
    document.getElementById('status').textContent = 'Charts unavailable. Reload over HTTP or inspect the sources below.';
  });
