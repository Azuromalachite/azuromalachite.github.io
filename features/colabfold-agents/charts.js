function draw({people,historyRows,letters,teams,runs,checks,cards}) {

const el=id=>document.getElementById(id), table=(h,r)=>'<table>'+[h,...r].map((a,i)=>'<tr>'+a.map(v=>i?'<td>'+v+'</td>':'<th>'+v+'</th>').join('')+'</tr>').join('')+'</table>';
function toggle(id,fn){let buttons=[...el(id).children];buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));fn(i)});buttons[0].click()}
toggle('fix',i=>{
let k=i?'c409_plus_fix':'c407',m='<b>Tokens</b>'+checks.slice(0,21).map(r=>'<span>'+r.tokens+'</span>').join('');
['8-bit dense','16-bit dense','8-bit sparse','Exact','Default'].forEach((label,j)=>{m+='<b>'+label+'</b>'+checks.slice(j*21,j*21+21).map(r=>'<i title="'+label+', '+r.tokens+' tokens, '+r[k]+'" class="'+(r[k]=='ok'?'">✓':'bad">×')+'</i>').join('')});
el('matrix').innerHTML=m;el('score').textContent=checks.filter(r=>r[k]=='ok').length+' of 105 completed'})
function chart(i){
let a=runs.filter(r=>r.precision_bits==(i?16:8)).sort((r,s)=>r.tokens-s.tokens),w=el('plot').clientWidth||700,x=n=>38+(n-180)*(w-60)/1240,y=n=>215-(n-1.8)*87;
el('plot').setAttribute('viewBox','0 0 '+w+' 255');
let s='<rect x="38" y="10" width="'+(x(500)-38)+'" height="205" fill="#e1eae8"/>';
for(let n of [2,2.5,3,3.5,4])s+='<path stroke="#bdcdcb" d="M38 '+y(n)+'H'+(w-12)+'"/><text x="2" y="'+(y(n)+4)+'">'+n+'×</text>';
for(let n of (w<480?[200,600,1000,1400]:[200,400,600,800,1000,1200,1400]))s+='<text text-anchor="middle" x="'+x(n)+'" y="228">'+n+'</text>';
s+='<text x="'+w/2+'" text-anchor="middle" y="250">Input length (tokens)</text>';
for(let r of a){let b=r.panel=='standard';s+='<circle cx="'+x(r.tokens)+'" cy="'+y(r.speedup)+'" r="'+(b?6:3.6)+'" stroke="'+(b?'#00776e':'white')+'" stroke-width="'+(b?2:0.7)+'" fill="'+(b?'none':'#bb391d')+'"><title>'+r.tokens+' tokens · '+(+r.speedup).toFixed(3)+'×</title></circle>'}
el('plot').innerHTML='<g font-size="12" fill="#27454b">'+s+'</g>';
el('gap').textContent=i?'Below 500 tokens, extra inputs averaged 6.5% less speedup. At longer lengths the gap was 3.1%.':'Below 500 tokens, extra inputs averaged 9.7% less speedup. At longer lengths the gap was 2.0%.';
el('times').innerHTML=table(['Tokens','Group','Stock ms','New ms','Ratio'],a.map(r=>[r.tokens,r.panel,r.stock_ms,r.warm_ms,(+r.speedup).toFixed(3)+'×']))}
let bit=0;toggle('bits',i=>chart(bit=i));window.onresize=()=>chart(bit);
toggle('metric',i=>{let f=r=>i?r.stock_seconds-r.seconds:+r.speedup;
let a=[...cards].sort((r,s)=>f(s)-f(r));el('gpu').innerHTML=a.map(r=>'<div class="'+(r.card=='RTX 5090'?'special':'')+'"><span>'+r.card+'</span><i style="width:'+100*(i?f(r)/5.5:(f(r)-1)/1.8)+'%"></i><strong>'+f(r).toFixed(2)+(i?' s':'×')+'</strong></div>').join('');
el('scale').textContent=i?'Bar scale from 0 to 5.5 seconds saved per run.':'Bar scale from 1× (no gain) to 2.8×.';
el('hardware').innerHTML=table(['Card','Stock s','New s','Build','Date'],a.map(r=>[r.card,r.stock_seconds,r.seconds,r.commit,r.measured]))})
const chapters=['Gathering','Race','Credit','Conversation','Branches','Repair','Hardware','Lessons'];
document.querySelector('nav').innerHTML=[...document.querySelectorAll('section[id]')].map((s,i)=>'<a href="#'+s.id+'">'+(i+1)+' '+chapters[i]+'</a>').join('');
const teal='#00776e',red='#bb391d';
function dot(x,y,r,c){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'}
let marks='';
for(let i=0;i<79;i++){
 const angle=i*2.39996,r=Math.sqrt(i+2)*16;
 marks+=dot(160+r*Math.cos(angle),160+r*Math.sin(angle),9,i<58?teal:i<71?red:'#142b32')
}
el('hero').innerHTML=marks;
const days=Array.from({length:17},(_,i)=>i==16?'01-01':'12-'+(16+i));
let timer;
function arrivals(){
 const d=+el('day').value, group=people.filter(p=>p[4]&&days.indexOf(p[4])<=d).sort((a,b)=>days.indexOf(a[4])-days.indexOf(b[4]));
 el('stamp').textContent=(d==16?'1 Jan 2027':(16+d)+' Dec 2026')+' · orange marks first appearances';
 el('count').textContent=group.length+' of 66 posting entries';
 el('arrivals').innerHTML=group.map(p=>'<span class="'+(p[4]==days[d]?'today':'')+'">'+p[0]+'</span>').join('')
}
function pause(){clearInterval(timer);timer=null;el('play').textContent='Replay arrivals'}
el('day').oninput=()=>{pause();arrivals()};
el('play').onclick=()=>{
 if(timer)return pause();
 el('day').value=0;arrivals();el('play').textContent='Pause';
 timer=setInterval(()=>{el('day').stepUp();arrivals();if(el('day').value==16)pause()},600)
};arrivals();
let precision=8;
function race(){
 const rows=historyRows.filter(r=>r[1]==precision).sort((a,b)=>a[0]-b[0]);
 const picked=rows[+el('revision').value],w=el('raceplot').clientWidth||660,x=r=>40+(r[0]-150)*(w-58)/220,y=n=>222-(n-1.7)*96;
 el('raceplot').setAttribute('viewBox','0 0 '+w+' 257');
 let html='';
 for(let n of [2,2.5,3,3.5])html+='<path stroke="#c3d1cf" d="M36 '+y(n)+'H'+(w-12)+'"/><text x="3" y="'+(y(n)+4)+'">'+n+'×</text>';
 for(let n of [150,205,260,315,370])html+='<text x="'+x([n])+'" y="248" text-anchor="middle">C'+n+'</text>';
 html+=rows.map(r=>dot(x(r),y(r[2]),2.1,'#748890')).join('');
 html+='<polyline fill="none" stroke="'+teal+'" stroke-width="2" points="'+rows.map(r=>x(r)+','+y(r[3])).join(' ')+'"/>';
 html+='<circle stroke="'+red+'" stroke-width="3" fill="none" r="6" cx="'+x(picked)+'" cy="'+y(picked[2])+'"/>';
 el('raceplot').innerHTML='<g font-size="12" fill="#142b32">'+html+'</g>';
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
 el('traffic').innerHTML=k+' later reversed · '+(rows.length-k)+' without a visible reversal'+band(k,rows.length-k,rows.length)+(k?'Median among reversals · '+((waits[Math.floor(k/2)]+waits[Math.floor((k-1)/2)])/2).toFixed(0)+' min':'');
 const bins=[waits.filter(v=>v<10).length,waits.filter(v=>v>=10&&v<60).length,waits.filter(v=>v>=60).length,rows.length-k];
 el('latency').innerHTML=bins.map((v,j)=>'<div>'+v+'<i style="height:'+115*v/Math.max(...bins)+'px"></i><span>'+['Under 10 min','10–59 min','1 h or more','No return'][j]+'</span></div>').join('');
 el('links').innerHTML=rows.map(r=>'<div>'+link(r.id,r.a+' → '+r.b)+' &nbsp; '+(r.back?link(r.back,'↩ '+r.wait.toFixed(1)+' min'):'—')+'</div>').join('')
});
menu('who',people.map(p=>p[0]).sort(),'AZML-NEON',name=>{
 el('split').innerHTML=[...new Set([name,'PLUMB','WARP','KITE'])].map(n=>{
 const [,w,f,m]=people.find(p=>p[0]==n);
 return '<b>'+n+'</b> · '+m+' posts<br><b style="color:#00776e">'+w+' WARP</b> · <em>'+f+' faster</em>'+band(w,f,w+f||1)
 }).join('')
});
el('all').innerHTML=table(['Entry','WARP','faster','Posts'],people.map(p=>p.slice(0,4)));

toggle('quality',i=>{
 const pct=i?78:69;
 el('ligands').innerHTML='<strong>About '+pct+'%</strong>'+band(pct,0,100)
});

}
fetch('records.json')
  .then(response => {
    if (!response.ok) throw new Error('No chart data');
    return response.json();
  })
  .then(draw)
  .catch(error => {
    console.error(error);
    document.getElementById('status').textContent = 'Charts unavailable. Reload over HTTP or inspect the sources below.';
  });
