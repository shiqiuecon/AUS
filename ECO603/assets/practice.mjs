import {mountFoundation} from './foundations.mjs?v=88b4cd338b30';
import {dagSVG,dagInitialState} from './dag.mjs?v=cf000bedae04';
import {data,escapeHTML as e,typeset,pageThread} from './common.mjs?v=880417748f58';
import {bindDAGExplorer,dagExplorerHTML} from './dag-explorer.mjs?v=fcd9f4787296';
import {openExperiment} from './experiment-view.mjs?v=62c4ab6e397e';
const $=s=>document.querySelector(s),select=$('#week-filter'),initial=new URLSearchParams(location.search).get('week'),storageKey='eco603-practice-v1';
if([...select.options].some(o=>o.value===initial))select.value=initial;
let notes={},reviewed={},index=0,migrationApplied=false;
const dagStates=new Map();
let practiceExplorers=[];
try{const saved=JSON.parse(localStorage.getItem(storageKey)||'{}');notes=saved.notes||{};reviewed=saved.reviewed||{};migrationApplied=saved.syllabusMigration===1;}catch{}
const id=q=>`${q.week}:${q.code==="06.1"?q.priorTitle:q.legacyTitle||q.title}`;
let migrated=false;
if(!migrationApplied)for(const q of data.practice){
 if(q.origin_week===undefined)continue;
 const previous=`${q.origin_week}:${q.origin_title||q.title}`,current=id(q);
 if(previous!==current){
  if(!(current in notes)&&previous in notes){notes[current]=notes[previous];migrated=true;}
  if(!(current in reviewed)&&previous in reviewed){reviewed[current]=reviewed[previous];migrated=true;}
 }
}
if(!migrationApplied)try{localStorage.setItem(storageKey,JSON.stringify({notes,reviewed,syllabusMigration:1}));}catch{}
const questions=()=>data.practice.filter(q=>select.value==='all'||q.week===Number(select.value)).sort((a,b)=>a.week-b.week);
function save(){try{localStorage.setItem(storageKey,JSON.stringify({notes,reviewed,syllabusMigration:1}));$('#save-state').textContent='Notes and review marks saved on this device.';}catch{$('#save-state').textContent='Notes and review marks stay in this page.';}}
function progress(){const qs=questions();$('#practice-count').textContent=`${qs.length} questions · ${qs.filter(q=>reviewed[id(q)]).length} reviewed`;}
// Responses stay on this device. Keep a first attempt separate from the correction.
function noteBox(k,label,uid){
 return `<label for="response-${uid}">${e(label)}</label><textarea id="response-${uid}" data-key="${e(k)}">${e(notes[k]||'')}</textarea>`;
}
function practiceBody(q,n,visual,workedGraph,qs){
 const position=qs.indexOf(q),before=qs[position-1],after=qs[position+1];
 const lesson='lesson.html?meeting='+String(q.week).padStart(2,'0')+'&mode=class&page=1&v='+data.revision;
 const thread=pageThread([
  before?{label:'Q'+before.code,text:before.thread[1],to:position-1}:{label:'Week '+q.week,text:q.opening,href:lesson},
  after?{label:'Q'+after.code,text:after.thread[0],to:position+1}:{label:'Revisit',text:q.returnQuestion,href:lesson}
 ]);
 const k=id(q),old=q.priorTitle&&q.week+':'+q.priorTitle,cmd=text=>text?'<pre class="try-code">'+e(text)+'</pre>':'';
 const prompt=q.parts?'':'<p>'+e(q.prompt)+'</p>'+cmd(q.commands);
 const archive=old&&old!==k&&notes[old]?'<details><summary>Earlier notes · '+e(q.priorTitle)+'</summary><p>'+e(notes[old])+'</p></details>':'';
 const first=q.firstAttempt?'<p class="independent">First attempt · Write your decision and its reason before checking. Keep your initial wording and revise one sentence after feedback.</p>':'';
 const drawing=q.worked_graph?'<div class="draw-task" data-draw="'+n+'"></div>':'';
 const solution=q.parts?q.parts.map(([title,ask,answer],j)=>`<section class="practice-part"><h3>${j+1}. ${e(title)}</h3><p>${e(ask)}</p>${noteBox(k+(j?'/part'+j:''),'Your reasoning',n+'-'+j)}<details><summary>Check ${e(title.toLowerCase())}</summary><p>${e(answer)}</p></details></section>`).join(''):
 noteBox(k,q.firstAttempt?'First attempt':'Your reasoning',n)+`<details><summary>Reveal worked explanation</summary>${workedGraph}<p>${e(q.answer)}</p>${cmd(q.solutionCode)}</details>`;
 const feedback=q.firstAttempt?'<section class="practice-part"><h3>Check your reasoning</h3><p>Check the population and units, the assumption behind your choice, the sample and uncertainty, and the conclusion the evidence supports.</p>'+noteBox(k+'/revision','One sentence to improve',n+'-rev')+
 '<h3>Try a changed case</h3><p>'+e(q.retry[0])+'</p>'+noteBox(k+'/retry','New decision',n+'-retry')+'<details><summary>Check the changed case</summary><p>'+e(q.retry[1])+'</p></details></section>':'';
 return `<section class="practice-item" id="practice-${q.code}"><nav class="page-thread" aria-label="Connected ideas">${thread}</nav><p class="eyebrow">Q${q.code}${q.recommended?' · Recommended':''}${q.role?' · '+e(q.role):''}</p><h2>${e(q.title)}</h2>${first}${prompt}${drawing}${solution}${visual}${feedback}${archive}<label class="review-check"><input type="checkbox" data-reviewed="${e(k)}" ${reviewed[k]?'checked':''}> I have worked through this question</label></section>`;
}
function drawStory(box,q,n){
 const spec=q.worked_graph,ids=spec.nodes.map(x=>x.id),label=Object.fromEntries(spec.nodes.map(x=>[x.id,x.label]));
 const key=id(q)+'/arrows',two=q.code==='14.12';
 const coords=two?[[135,230],[450,365],[765,230],[450,92]]:[[130,110],[445,115],[775,110],[775,320],[135,320]];
 const graph=Object.fromEntries(ids.map((x,i)=>[x,coords[i]]));
 const needed=spec.edges.map(x=>x.a+x.b);
 let selected='',arrows=(notes[key]||'').split(',').filter(x=>x.length===2&&ids.includes(x[0])&&ids.includes(x[1]));
 box.innerHTML='<h3>Build your diagram</h3><p>Select a cause, then its effect. Repeat the pair to erase an arrow.</p><div class="draw-stage"></div><div class="draw-tools"><button data-check>Check story</button>'+(two?' <button data-leads>Check with job leads</button>':'')+' <button data-undo>Undo arrow</button> <button data-clear>Start again</button></div><p role="status"></p><p class="arrow-list"></p>';
 const stage=box.querySelector('.draw-stage'),status=box.querySelector('[role=status]');
 function paint(){
  const lines=arrows.map(pair=>{
   const [x,y]=graph[pair[0]],[u,v]=graph[pair[1]],dx=u-x,dy=v-y;
   const gap=Math.min(103/Math.abs(dx),35/Math.abs(dy));
   return `<path d="M${x+gap*dx} ${y+gap*dy} L${u-gap*dx} ${v-gap*dy}" stroke="#087e83" stroke-width="4" marker-end="url(#tip${n})"/>`;
  }).join('');
  stage.innerHTML=`<svg viewBox="0 0 900 450" aria-hidden="true"><defs><marker id="tip${n}" viewBox="0 0 10 10" markerWidth="4" markerHeight="4" refX="9" refY="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#087e83"/></marker></defs>${lines}</svg>`+ids.map(x=>`<button style="left:${graph[x][0]/9}%;top:${graph[x][1]/4.5}%" data-node="${x}" aria-pressed="${x===selected}">${e(label[x])}</button>`).join('');
  box.querySelector('.arrow-list').textContent=arrows.map(x=>label[x[0]]+' → '+label[x[1]]).join(' · ')||'No arrows yet.';
  box.querySelector('[data-undo]').disabled=!arrows.length;
  stage.querySelectorAll('button').forEach(b=>b.onclick=()=>{
   const x=b.dataset.node;
   if(selected&&x!==selected){
    const pair=selected+x;
    const reaches=(a,b,seen=[])=>a===b||(!seen.includes(a)&&arrows.some(t=>t[0]===a&&reaches(t[1],b,[...seen,a])));
    if(arrows.includes(pair)){arrows=arrows.filter(v=>v!==pair);status.textContent='Arrow removed.'}
    else if(reaches(x,selected)){status.textContent='That would create a directed cycle. Check the time order.'}
    else{arrows.push(pair);status.textContent='Arrow added. Choose another cause or check your diagram.'}
    selected='';persist();
   }else{selected=selected?'':x;status.textContent=selected?'What does '+label[x].toLowerCase()+' cause?':'Choose a cause.'}
   paint();stage.querySelector('[data-node="'+x+'"]').focus({preventScroll:true});
  });
 }
 function persist(){notes[key]=arrows.join(',');save()}
 function check(extra){
  const target=extra?[...needed,'ZY']:needed;
  const missing=target.filter(t=>!arrows.includes(t)),unsupported=arrows.filter(t=>!target.includes(t));
  status.textContent=missing.length||unsupported.length?
   missing.length+' missing and '+unsupported.length+' unsupported arrows. '+(unsupported.some(t=>target.includes(t[1]+t[0]))?'Check arrow direction.':'Trace each cause in the story once.'):
   'The arrows match. '+(two?(extra?'Which route now bypasses attendance?':'Explain the role of previous experience. Now add the job leads channel.'):'Explain why a future timetable can be related to this month’s error.');
 }
 box.querySelector('[data-check]').onclick=()=>check(false);
 if(two)box.querySelector('[data-leads]').onclick=()=>check(true);
 box.querySelector('[data-undo]').onclick=()=>{arrows.pop();selected='';status.textContent='Last arrow removed.';persist();paint()};
 box.querySelector('[data-clear]').onclick=()=>{arrows=[];selected='';status.textContent='Choose a cause.';persist();paint()};
 paint();
}

function render(){
 practiceExplorers.forEach(explorer=>explorer.dispose());practiceExplorers=[];
 const qs=questions(),all=$('#practice-view').value==='all';index=Math.max(0,Math.min(qs.length-1,index));
 if(qs[index]&&!all){
  const u=new URL(location.href);
  u.searchParams.set('q',qs[index].code);
  if(select.value==='all')u.searchParams.delete('week');else u.searchParams.set('week',select.value);
  try{history.replaceState(null,'',u)}catch{}
 }
 $('#practice-navigation').hidden=all;$('#question-picker').innerHTML=qs.map((q,i)=>`<option value="${i}">Q${q.code} · ${e(q.title)}${q.recommended?' (recommended)':''}</option>`).join('');$('#question-picker').value=String(index);
 $('#question-previous').disabled=index===0;$('#question-next').disabled=index===qs.length-1;
 $('#question-position').textContent=`Question ${index+1} / ${qs.length}`;
 $('#practice-list').innerHTML=(all?qs:[qs[index]]).map(q=>{
  const key=id(q),n=data.practice.indexOf(q);
  let visual='';
  if(q.graph){
   const spec=data.dags[q.graph.id],state=dagStates.get(key)||dagInitialState(spec);
   dagStates.set(key,state);
   visual=`<div class="practice-dag" data-question="${n}">${dagExplorerHTML(spec,q.graph.id,state,'practice-dag-'+n)}</div>`;
  }
  if(q.activity)visual+=`<button type="button" class="activity-button" data-practice-activity="${n}">${e(q.activity.label)}</button>`;
  const workedGraph=q.worked_graph?`<div class="dag-stage">${dagSVG(q.worked_graph)}</div>`:'';
  if(q.code==='01.1')visual+='<p><a href="practice.html?week=1&amp;q=01.3#checks-01.3">Try the five Week 1 graph exercises</a></p>';
  if(q.drills)visual+='<aside class="idea-review" id="checks-'+q.code+'"><h3>'+(q.week===1?'Draw and test a DAG':'Quick check')+'</h3>'+q.drills.map((s,i)=>
   `<details><summary>${e(s.title)}</summary><p>${e(s.lead)}</p>${s.body.map(b=>'<p>'+e(b)+'</p>').join('')}<p><b>${e(s.exercise)}</b></p><div data-drill="${n}-${i}"></div><details><summary>Check reasoning</summary><p>${e(s.answer)}</p></details><a href="lesson.html?meeting=${q.code.slice(0,2)}&amp;mode=study&amp;slide=${s.slide}&amp;v=${data.revision}">Hear this explanation</a></details>`).join('')+'</aside>';
  return practiceBody(q,n,visual,workedGraph,qs);
 }).join('');
 for(const el of $('#practice-list').querySelectorAll('[data-drill]')){
  const [n,i]=el.dataset.drill.split('-');
  mountFoundation(el,data.practice[n].drills[i]);
 }
 $('#practice-list').querySelectorAll('textarea').forEach(el=>el.oninput=()=>{notes[el.dataset.key]=el.value;save();});
 $('#practice-list').querySelectorAll('[data-reviewed]').forEach(el=>el.onchange=()=>{reviewed[el.dataset.reviewed]=el.checked;save();progress();});
 for(const container of $('#practice-list').querySelectorAll('.practice-dag')){
  const n=Number(container.dataset.question),q=data.practice[n];
  practiceExplorers.push(bindDAGExplorer(container,{
   spec:data.dags[q.graph.id],id:q.graph.id,prefix:'practice-dag-'+n,initial:dagStates.get(id(q)),
   onChange:next=>dagStates.set(id(q),next)
  }));
 }
 for(const button of $('#practice-list').querySelectorAll('[data-practice-activity]')){
  button.onclick=()=>{
   const {kind,prompt}=data.practice[Number(button.dataset.practiceActivity)].activity;
   const context=kind==='ols'?{spec:data.dags.fork,state:{conditioned:['C'],extra:false},ability:true}:{};
   openExperiment(kind,prompt,context);
  };
 }
 for(const box of document.querySelectorAll('[data-draw]')){
  const n=Number(box.dataset.draw);drawStory(box,data.practice[n],n);
 }
 for(const b of document.querySelectorAll('#practice-list [data-thread]')){
  b.onclick=()=>{
   index=+b.dataset.thread;
   if(!all)render();
   const el=document.getElementById('practice-'+qs[index].code);
   el.scrollIntoView({block:'start'});
   el.querySelector('h2').tabIndex=-1;
   el.querySelector('h2').focus({preventScroll:true});
  };
 }
 progress();typeset($('#practice-list'));
}
select.onchange=()=>{index=0;render();};
$('#practice-view').onchange=render;$('#question-picker').onchange=()=>{index=Number($('#question-picker').value);render();};
$('#question-previous').onclick=()=>{index--;render();};$('#question-next').onclick=()=>{index++;render();};
$('#clear-progress').onclick=()=>{if(!confirm('Clear the notes and review marks for the selected topic?'))return;for(const q of questions()){for(const k of Object.keys(notes))if(k===id(q)||k.startsWith(id(q)+'/')||(q.priorTitle&&k===q.week+':'+q.priorTitle))delete notes[k];delete reviewed[id(q)];}save();render();};
const requestedCode=new URLSearchParams(location.search).get('q');
index=Math.max(0,questions().findIndex(q=>q.code===requestedCode));
render();

if(requestedCode&&qsHasPage(requestedCode))document.getElementById('practice-'+requestedCode).scrollIntoView({block:'start'});
function qsHasPage(code){return questions().some(q=>q.code===code)&&document.getElementById('practice-'+code)}

if(location.hash==='#checks-01.3'){document.getElementById('checks-01.3')?.scrollIntoView({block:'start'});}
