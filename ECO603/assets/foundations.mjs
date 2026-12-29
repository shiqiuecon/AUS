/* Week 1. Draw and test a causal story. The path engine is the same one
   students use in the later lectures. Every state is available by keyboard. */
import {analyseDAG,validateDAG} from './dag.mjs?v=cf000bedae04';
import {escapeHTML,typeset} from './common.mjs?v=880417748f58';
const story=(nodes,links,controls='',height=202)=>({nodes:Object.entries(nodes).map(([id,[label,x,y]])=>({id,label,x,y})),links:links.split(' '),controls,height});
const hiring={X:['Hiring',109,76],M:['Attention',410,76],Y:['Score',711,76]};
const forkStory=story({X:['Hiring',110,135],C:['Prior support',410,36],Y:['Score',710,135]},'CX CY','C',172);
const mixed={X:['Tutoring',96,135],G:['Prior grades',96,34],A:['Admission',410,34],N:['Need',724,34],Y:['Score',724,135]};
const storyDeck={
 61:story({X:['Hiring',185,58],Y:['Attention',635,58]},'XY','',116),
 62:story(hiring,'XM MY','',134),
 63:story({X:['Hiring now',98,40],M:['Attention',410,40],Y:['Score',719,40],F:['Later hiring',410,151]},'XM MY YF','',190),
 64:story({G:['Grant',113,100],T:['Teachers',410,34],B:['Books',410,166],Y:['Score',707,100]},'GT GB TY BY'),
 65:forkStory,66:forkStory,67:story(hiring,'XM MY','M',128),
 68:story({X:['Preparation',100,43],S:['Award',410,43],Y:['Need',720,43],R:['Record',410,150]},'XS YS SR','SR',188),
 69:story(mixed,'GX GA NA NY','GAN',173),
 70:story(mixed,'GX GA NA NY GY','GAN',173),
 71:story({...mixed,M:['Attendance',410,168],X:['Tutoring',96,168],Y:['Score',724,168]},'GX GA NA NY GY XM MY','GANM',205),
 72:story({G:['Prior pay',410,33],X:['Enrollment',100,145],Y:['Later pay',720,145],M:['Skills',410,145],S:['Response',410,257]},'GX GY XM MY XS YS','GMS',292)
};
const edgeList=links=>links.map(link=>({a:link[0],b:link[1]}));
const labSpec=(n,links)=>({...storyDeck[n],x:'X',y:'Y',edges:edgeList(links)});
const fresh=n=>({links:[61,64,72].includes(n)?[]:storyDeck[n].links.filter(a=>!(n===63&&a==='YF'||n===70&&a==='GY')),hold:[],trace:'',first:'',note:'',reveal:false,minutes:2,playing:false});
const isDraw=n=>[61,64,72].includes(n);
const complete=(n,t)=>t.links.length===storyDeck[n].links.length&&storyDeck[n].links.every(e=>t.links.includes(e));
const labButton=(id,text,on=false)=>`<button type="button" data-act="${id}" aria-pressed="${on}">${escapeHTML(text)}</button>`;
const rectEscape=(x,y)=>Math.min(81/Math.max(.01,Math.abs(x)),26/Math.max(.01,Math.abs(y)));
function labDiagram(n,t,paper=false){
 const graph=storyDeck[n],by=Object.fromEntries(graph.nodes.map(a=>[a.id,a])),ready=!isDraw(n)||complete(n,t);
 const names=key=>by[key].label;
 const info=analyseDAG(labSpec(n,t.links),{conditioned:t.hold});
 const {paths}=info, isCyclic=n===63&&t.links.includes('YX');
 const noun=p=>p.nodes.slice(1,-1).map(names).join(' · ');
 const policy=n===71||n===72;
 const shade=p=>p.open?(p.causal||!policy?'#00746d':'#b8491a'):'#8293a3';
 const canChoose=id=>!paper&&((isDraw(n)&&(!ready||n!==72))||n===62||n===65||n===63&&'XF'.includes(id)||graph.controls.includes(id)&&ready);
 const arrow=link=>{
  const {x,y}=by[link[0]],{x:X,y:Y}=by[link[1]],dx=X-x,dy=Y-y;
  const trim=rectEscape(dx,dy);
  let ax=x+dx*trim,ay=y+dy*trim,bx=X-dx*trim,byy=Y-dy*trim;
  let path=`M${ax} ${ay} L${bx} ${byy}`,angle=Math.atan2(dy,dx);
  if(n===63&&link==='YX'){
   path='M 719 66 Q 410 171 98 66';bx=98;byy=66;angle=Math.atan2(-105,-312);
  }
  if(n===72&&['XY','YX'].includes(link)){
   const go=link==='XY';bx=go?720:100;byy=119;angle=Math.atan2(99,go?310:-310);
   path=`M${go?100:720} 119 Q410 20 ${bx} 119`;
  }
  const onPath=p=>p.nodes.some((v,i)=>v+p.nodes[i+1]===link||p.nodes[i+1]+v===link);
  const routes=ready&&n>=66?paths.filter(onPath):[],active=routes.find(p=>p.open),muted=routes.length&&!active;
  const color=isCyclic?'#b14421':t.trace.includes(link)?'#ac4b18':active?shade(active):muted?'#8293a3':'#1c5470';
  const tip=q=>[bx-16*Math.cos(angle+q),byy-16*Math.sin(angle+q)].join(',');
  return `<g><path d="${path}" fill="none" stroke="${color}" stroke-width="4.5" stroke-dasharray="${muted?'8 7':'none'}"/><polygon points="${bx},${byy} ${tip(.49)} ${tip(-.49)}" fill="${color}"/></g>`;
 };
 const node=({id,x,y,label})=>{
  const pressed=t.hold.includes(id)||t.first===id,active=canChoose(id);
  const accent=pressed?'#006b65':t.light?.includes(id)?'#9d4617':'#21425a';
  return `<g transform="translate(${x} ${y})" ${active?'tabindex="0" role="button" data-act="n'+id+'" aria-pressed="'+pressed+'" aria-label="'+label+'"':''}>
    <rect x="-80" y="-25" width="160" height="50" rx="10" fill="${pressed?'#006b65':t.light?.includes(id)?'#ffedda':active?'#e7f6f3':'#f4f7f9'}" stroke="${accent}" stroke-width="${pressed?4:2}"/>
    <text x="0" y="7" font-size="21" font-weight="600" fill="${pressed?'white':accent}" text-anchor="middle">${label}</text></g>`;
 };
 const svg=`<svg class="idea-map" viewBox="0 0 820 ${graph.height}" role="group" aria-label="${escapeHTML(t.links.map(e=>names(e[0])+' points to '+names(e[1])).join('. ')||'Draw a causal graph')}">${t.links.map(arrow).join('')}${graph.nodes.map(node).join('')}</svg>`;
 if(paper)return svg;
 let help='',buttons='',status='',table='';
 const held=id=>t.hold.includes(id);
 if(isDraw(n)&&(!ready||n!==72)){
  help=ready?'All direct links match the story.':t.first?'From '+names(t.first)+' to which effect?':'Select the cause, then the effect.';
  buttons=labButton('undo','Undo')+labButton('check','Check arrows');
  status=ready?(n===61?'The arrow proposes a mechanism. Its direction needs a causal argument.':'Two routes connect the grant to scores. No direct grant arrow is needed.'):t.links.length+' of '+graph.links.length+' arrows drawn.';
  if(t.links.length&&!ready)status+=' '+t.links.map(e=>names(e[0])+' → '+names(e[1])).join(' · ');
 }else if(n===62){
  help='Choose any node to trace its role.';
  buttons=labButton('path','Trace forward')+labButton('missing','Why no shortcut?');
  status=t.explain||'Follow each arrow from its tail to its head.';
 }else if(n===63){
  help='Where should the score point?';
  buttons=labButton('nX','Hiring now',isCyclic)+labButton('nF','Later hiring',t.links.includes('YF'));
  status=isCyclic?'Directed cycle. This arrow would change the past.':t.links.includes('YF')?'Valid DAG. The score can affect a later decision.':'Draw the response to a low score.';
 }else if(n===65){
  help='Walk from hiring to scores.';
  buttons=labButton('nC','First link',t.trace==='CX')+labButton('nY','Whole path',t.trace==='CX CY');
  status=t.trace==='CX'?'Walk against the first arrow. Support still causes hiring.':t.trace?'Hiring ← Prior support → Score. Both arrows leave the common cause.':'Start at hiring. Which link do you need first?';
 }else if(n===66){
  help='Compare hiring with no hiring.';
  buttons=labButton('all','All eight',!t.group&&t.reveal)+labButton('low','Less support',t.group==='low')+labButton('high','More support',t.group==='high');
  const marks=(row,values)=>{
   const cells=values.filter(v=>!t.group||v===(t.group==='low'?60:80));
   return `<div>${row} ${values.map(v=>'<span class="'+(cells.includes(v)?'':'dim')+'">'+v+'</span>').join('')} <b>${t.reveal?'Mean '+cells.reduce((a,b)=>a+b)/cells.length:'Mean ?'}</b></div>`;
  };
  table='<div class="idea-table">'+marks('Hire',[60,80,80,80])+marks('No hire',[60,60,60,80])+'</div>';
  status=!t.reveal?'Predict the two means, then choose a group.':t.group?'Gap = 0. Holding support fixed blocks the fork.':'Gap = 75 − 65 = 10. The support mix differs.';
 }else if(n===67){
  help='Minutes added per pupil';
  buttons=[1,2,3].map(i=>labButton('m'+i,String(i),t.minutes===i)).join('')+labButton('nM','Hold attention fixed',held('M'));
  status=held('M')?'Blocked chain. The gain at fixed attention is 0. Total gain = '+3*t.minutes+'.':t.reveal?'Open chain. '+t.minutes+' × 3 = '+3*t.minutes+' points.':'Choose the added minutes or select Attention to block the chain.';
 }else if(n===68){
  help='Who stays in the sample?';
  buttons=labButton('all','All applicants',!t.hold.length)+labButton('nS','Recipients',held('S'))+labButton('nR','Recorded',held('R'));
  table='<div class="idea-table">'+['No preparation','Prepared'].map((v,i)=>'<div>'+v+' <span class="'+(!i&&t.hold.length?'dim':'')+'">No need</span><span>Need</span> <b>'+(!i&&t.hold.length?'1/1':'1/2')+'</b></div>').join('')+'</div>';
  status=t.hold.length?'Open. '+(held('R')?'A record reveals the award. ':'')+'Shares with need differ by 50 percentage points.':'Blocked at award. Half of each group has need.';
 }else{
  help=n===72?'Graph complete. Test a control or restrict the file.':'Select controls to hold fixed.';
  if(n===70)buttons+=labButton('extra',t.links.includes('GY')?'Remove direct link':'Add grades → score',t.links.includes('GY'));
  for(const id of graph.controls)buttons+=labButton('n'+id,id==='S'?'Respondents only':names(id),held(id));
  table='<div class="idea-paths">'+paths.map(p=>`<span style="border-color:${shade(p)}"><b>${noun(p)}</b> ${p.open?'Open':'Blocked at '+p.blockers.map(names).join(', ')}</span>`).join('')+'</div>';
  if(!policy)status=paths.every(p=>!p.open)?n===69?'Blocked. One block along this path is enough.':'All paths blocked. D-separated under this graph.':'An open path allows association. Its size is unknown.';
  else if(held('S'))status='Selection opens the response collider. Prior pay cannot close it.';
  else if(held('M'))status='The mechanism is blocked. This comparison loses the total effect.';
  else if(info.openAlternative.length)status='An open noncausal path remains. Check the common cause.';
  else status='Backdoor criterion met in this model. The causal chain stays open. Check overlap too.';
 }
 return `<div class="idea-tools"><strong>${help}</strong>${buttons}${labButton('clear','Reset')}</div>${svg}${table}<div class="idea-status" role="status">${escapeHTML(t.note||status)}</div>`;
}
function demoState(n,frame){
 const t=fresh(n),g=storyDeck[n];
 if(!frame)return t;
 t.reveal=true;
 switch(n){
  case 61:t.links=['XY'];if(frame===2)t.light='Y';break;
  case 62:
   t.light=['','XMY','MY','XY','XY'][frame];
   t.explain=['','Hiring → Attention → Score.','Attention directly precedes the score.','Hiring reaches the score in two steps.','No direct link is needed for an indirect effect.'][frame];break;
  case 63:t.links.push(frame===1?'YX':'YF');break;
  case 64:t.links=g.links.slice(0,[0,1,2,4,4][frame]);if(frame===4)t.note='Both mechanisms are present. No additional grant arrow.';break;
  case 65:t.trace=frame===1?'CX':'CX CY';if(frame===3)t.light='C';break;
  case 66:if(frame>1){t.group=frame===2?'low':'high';t.hold=['C'];}break;
  case 67:if(frame===2)t.hold=['M'];break;
  case 68:t.hold=frame===1?['S']:['R'];break;
  case 69:
   if(frame===1)t.light='G';
   if(frame===2)t.light='AN';
   if(frame>2)t.hold=frame===3?['A']:['A','G'];break;
  case 70:t.links=[...g.links];if(frame===2)t.hold=['G'];break;
  case 71:if(frame===1)t.trace='GX GA NA NY GY';else t.hold=frame===2?['G']:['G','M'];break;
  case 72:t.links=g.links.slice(0,2*frame);if(frame>3)t.hold=frame===4?['G']:['G','S'];break;
 }
 return t;
}
function actOnLab(n,t,act){
 const graph=storyDeck[n],name=id=>graph.nodes.find(node=>node.id===id).label;
 const node=act.slice(1);
 t.note='';t.light='';t.trace='';
 if(act==='clear')return fresh(n);
 if(act==='undo'){t.links.pop();t.first='';return t;}
 if(act==='check'){
  const extra=t.links.find(link=>!graph.links.includes(link)),missing=graph.links.find(link=>!t.links.includes(link));
  t.note=extra?'Reconsider '+name(extra[0])+' → '+name(extra[1])+'. Is that a direct link in the story? Select Undo.':missing?'Look for another direct effect of '+name(missing[0])+'.':'Every link matches. Explain why each arrow belongs here.';
  return t;
 }
 if(isDraw(n)&&(n!==72||!complete(n,t))){
  const a=t.first,b=node;
  if(!a){t.first=b;return t;}
  t.first='';
  if(a===b){t.note='Choose two different variables.';return t;}
  const link=a+b;
  if(t.links.includes(link)){t.links=t.links.filter(v=>v!==link);return t;}
  try{validateDAG(labSpec(n,[...t.links,link]));}
  catch{t.note='That arrow would create a directed cycle. Check the order of events.';return t;}
  if(!graph.links.includes(link)){
   t.note=graph.links.includes(b+a)?'The story runs in the opposite direction. Try starting at '+name(b)+'.':
    'Does the story give a direct effect of '+name(a)+' on '+name(b)+'? Check for an intermediate step.';
   return t;
  }
  t.links.push(link);
  return t;
 }
 if(n===62){
  t.light=act==='path'?'XMY':act==='missing'?'XY':node;
  t.explain={nX:'Hiring is a parent of attention and an ancestor of the score.',nM:'Attention is a child of hiring and a parent of the score.',nY:'The score is a child of attention and a descendant of hiring.',path:'Two forward steps carry the effect through attention.',missing:'A direct arrow would claim another mechanism beyond attention.'}[act];
 }else if(n===63)t.links=['XM','MY','Y'+node];
 else if(n===65)t.trace=node==='Y'?'CX CY':'CX';
 else if(n===66){
  t.reveal=true;
  t.group=act==='nC'?(t.group?'':'low'):act==='all'?'':act;
  t.hold=t.group?['C']:[];
 }else if(n===67&&act[0]==='m'){t.minutes=+node;t.reveal=true;t.hold=[];}
 else if(n===68)t.hold=act==='all'||t.hold.includes(node)?[]:[node];
 else if(act==='extra')t.links=t.links.includes('GY')?t.links.filter(x=>x!=='GY'):[...t.links,'GY'];
 else if(graph.controls.includes(node)){
  t.reveal=true;t.hold=t.hold.includes(node)?t.hold.filter(x=>x!==node):[...t.hold,node];
 }
 return t;
}
export function printFoundation(slide){
 const n=+slide.foundation.slice(3),t=fresh(n);
 t.links=isDraw(n)?[]:storyDeck[n].links;
 if(n===63)t.links=['XM','MY','YF'];
 if(n===70||n===71)t.hold=['G'];
 return '<div class="idea-print">'+labDiagram(n,t,true)+'</div>';
}
export function mountFoundation(box,slide,stop=()=>{},fit=()=>{}){
 const n=+slide.foundation.slice(3);
 const lab=document.createElement('div');lab.className='idea-lab';
 lab.dataset.unit=slide.foundation;box.append(lab);
 let last=0,manual=false;
 if(slide.choices){
  lab.classList.add('idea-check');
  lab.innerHTML=`<div class="idea-tools">${slide.choices.map((x,i)=>labButton('pick'+i,x)).join('')}</div><div class="idea-status" role="status">Choose one answer to check your reasoning.</div>`;
  lab.addEventListener('click',ev=>{
   const b=ev.target.closest('button');if(!b)return;
   stop();
   for(const item of lab.querySelectorAll('button'))item.setAttribute('aria-pressed',String(item===b));
   const status=lab.querySelector('.idea-status');
   const ok=+b.dataset.act.slice(4)===slide.correct;
   status.textContent=ok?'Correct. '+slide.answer:'Try again. '+slide.body.at(-1);
   status.dataset.correct=String(ok);typeset(status);fit();
  });
  return null;
 }
 let state=fresh(n),frame=0;
 const total=slide.diagrams?.length||0;
 const draw=(action='')=>{
  lab.innerHTML=labDiagram(n,state)+(total?`<div class="idea-steps">${labButton('back','‹ Back one')}<span>${manual?'Your graph':'Step '+frame+' of '+total}</span>${labButton('forward',frame===total?'Replay':'Show next ›')}</div>`:'');
  lab.dataset.frame=String(frame);lab.dataset.controls=state.hold.join('');lab.dataset.links=state.links.join(',');
  if(total)lab.querySelector('[data-act=back]').disabled=!frame;
  if(action)lab.querySelector('[data-act="'+action+'"]')?.focus({preventScroll:true});
  fit();
 };
 function stepBy(d){
  frame=frame===total&&d>0?0:Math.max(0,frame+d);
  manual=false;state=demoState(n,frame);
 }
 const select=target=>{
  const b=target.closest('[data-act]');if(!b)return;
  stop();
  const action=b.dataset.act;
  if(action==='forward'||action==='back')stepBy(action==='forward'?1:-1);
  else{manual=action!=='clear';frame=0;state=actOnLab(n,state,action);}
  draw(action);
 };
 lab.onclick=ev=>select(ev.target);
 lab.onkeydown=ev=>{
  if(ev.target.closest('[data-act]'))ev.stopPropagation();
  if(ev.target.closest('g[data-act]')&&['Enter',' '].includes(ev.key)){ev.preventDefault();select(ev.target);}
 };
 draw();
 return {
  sync(value,force){
   if(value===last&&!force)return;
   last=value;
   if(value===frame&&!manual)return;
   manual=false;state=demoState(n,frame=value);draw();
  },
  next(){if(frame===total)return false;stepBy(1);draw();return true;}
 };
}
