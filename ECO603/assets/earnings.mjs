import {data,escapeHTML} from './common.mjs?v=880417748f58';

// Both navigation buttons and recorded word onsets index the same demonstrations.
// All amounts below are in thousands of dollars. The six workers are illustrative.
const workers603=[[12,28],[12,32],[14,34],[14,42],[16,42],[16,50]];
const mean603=x=>38+4*(x-14);
const fit603=x=>40+5.5*(x-14);
const lineSteps={
 81:[0,0,14,14],82:[14,14,12,0],83:[0,0,1,2,3,4],84:[12,12,13,13],
 85:[12,12,14,0,12],86:[3,3,3,3,3],87:[3,3,3,2],88:[4,4,4,2,2,4],
 89:[0,1,2,3,4],90:[0,0,1,1],91:[0,0,1,2,3],
 92:[22,22,23,22,22],93:[22,22,20,20,20],94:[4,4,4,4,5.5,5.5],101:[0,0,1,1,1]
};
const regressionGraphic=(s,frame,choice,printing=false)=>{
 const n=s.lineLab,manual=choice!=null,v=choice??lineSteps[n][frame],ink='#153952',green='#00766b',orange='#af4819',blue='#265ca3',fade='#adc0ca',e=escapeHTML;
 const dec=x=>String(Number(x.toFixed(3))).replace('-','−');
 const signed=x=>(x>0?'+':'')+dec(x);
 let marks='',tools='',status='',label='',header='',table='';
 const txt=(x,y,str,color=ink,anchor='middle',size=17,bold=500)=>`<text x="${x}" y="${y}" fill="${color}" text-anchor="${anchor}" font-size="${size}" font-weight="${bold}">${e(String(str))}</text>`;
 const seg=(x1,y1,x2,y2,color=fade,w=1.4,dash='')=>`<path d="M${x1},${y1} L${x2},${y2}" fill="none" stroke="${color}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
 const dot=(x,y,c,r=6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="white" stroke-width="1.8"/>`;
 const action=(k,name,inner)=>printing?inner:`<g role="button" tabindex="0" data-pick="${k}" aria-label="${e(name)}">${inner}</g>`;
 const option=(k,name)=>`<button type="button" data-pick="${k}" aria-pressed="${v===k}">${e(String(name))}</button>`;
 const group=(prompt,arr)=>`<div class="idea-tools"><strong>${prompt}</strong>${arr.map(item=>option(...(Array.isArray(item)?item:[item,item]))).join('')}</div>`;
 const district=n===92||n===93;
 if(n===91){
  label='Schooling, earnings and a possible common cause';
  tools=group('Family resources',[[0,'Hide'],[2,'Show'],[4,'Hold fixed']]);
  const node=(x,y,t,on)=>`<rect x="${x-104}" y="${y-26}" width="208" height="52" rx="10" fill="${on?'#d4ede7':'white'}" stroke="${on?green:ink}" stroke-width="2"/>${txt(x,y+6,t,ink,'middle',19,650)}`;
  const arrow=(x1,y1,x2,y2,c,d=false)=>{
   const angle=Math.atan2(y2-y1,x2-x1);
   return seg(x1,y1,x2,y2,c,3,d?'8 5':'')+`<path transform="translate(${x2} ${y2}) rotate(${180*angle/Math.PI})" d="M0 0 L-14 -6 L-14 6 Z" fill="${c}"/>`;
  };
  marks=node(143,211,'Schooling')+node(437,211,'Earnings')+arrow(248,211,332,211,green,true)+txt(290,193,'effect?',green);
  if(v){
   const c=v===4?fade:orange;
   marks+=action(v===4?2:4,'Toggle comparison at fixed resources',node(290,46,'Family resources',v===4))+arrow(242,73,145,184,c);
   if(v>1)marks+=arrow(338,73,435,184,c);
   marks+=txt(290,134,v===4?'Blocked':v>1?'Open path':'',v===4?green:orange,'middle',18,700);
  }
  status=v===4?'Compare at the same resources to block this shared path.':v>1?'Resources can raise both schooling and earnings.':v?'Resources help pay for school.':'Can we interpret the slope as an effect?';
 }else if(n===101){
  label='Two predictions from the same district model';
  tools=group('Change',[[0,'Neither'],[1,'Staffing'],[2,'Both']]);
  // Actual slopes from the full California model in Week 4.
  const a=[640.3155,-.0687755,-.4882667,1.494517];
  const predict=(x,w)=>a[0]+a[1]*x+a[2]*10+a[3]*w;
  const x=v?21:20,w=v===2?21:20,y0=predict(20,20),y1=predict(x,w);
  marks=txt(335,27,'District A',ink,'middle',18,700)+txt(488,27,'District B',ink,'middle',18,700);
  [['Students per teacher',20,x],['English learners','10%','10%'],['Income (thousands)',20,w],['Fitted score',y0.toFixed(3),y1.toFixed(3)]].forEach(([name,l,r],i)=>{
   const y=74+46*i,c=l===r?ink:i===3?green:orange;
   marks+=seg(23,y-29,557,y-29)+txt(32,y,name,ink,'start',18)+txt(335,y,l,ink,'middle',19,600)+txt(488,y,r,c,'middle',19,700);
  });
  marks+=txt(290,255,'California estimates from the full model in Week 4',ink,'middle',16);
  status=`Difference in fitted scores, B minus A   ${signed(y1-y0)} points. ${v===2?'Income changed too.':v?'Only staffing changed.':'Identical inputs.'}`;
 }else{
  const wide=n===85&&v===0;
  const X=x=>district?62+(x-14)*33:wide?65+27*x:86+(x-12)*101;
  const Y=y=>district?226-(y-600)*1.61:wide?224-(y+20)*2.44:226-(y-24)*6.84;
  const ys=district?[600,620,640,660,680,700,720]:wide?[-20,0,20,40]:[24,30,34,38,42,46,50];
  const xs=district?[14,16,18,20,22,24,26,28]:wide?[0,4,8,12,14,16]:[12,13,14,15,16];
  const name=district?'Students per teacher':'Years of schooling';
  label=district?'District scores and the estimated line':'Annual earnings by years of schooling';
  marks=txt(16,20,district?'District test score (points)':'Annual earnings (thousands of dollars)',ink,'start',17,640);
  for(const h of ys)marks+=seg(52,Y(h),551,Y(h),h===0?ink:'#d6e4e9',1)+txt(44,Y(h)+5,dec(h),ink,'end',15);
  for(const x of xs)marks+=txt(X(x),246,x,ink,'middle',16);
  marks+=txt(290,270,name,ink,'middle',16,600);
  const line=(f,col,w=3.6,style='',a=12,b=16)=>seg(X(a),Y(f(a)),X(b),Y(f(b)),col,w,style);
  const point=(x,y,col,cap,side=1)=>dot(X(x),Y(y),col,6.6)+txt(X(x)+side*13,Y(y)+6,cap,col,side===1?'start':'end',18,700);
  if(district){
   const fit=data.stats.school_simple,f=x=>fit.intercept+fit.slope*x;
   if(n===92)table=`<div class="line-command"><span>regress score str</span><span class="${frame===1||frame===2?'line-em':''}">str &nbsp; −2.279808</span><span class="${frame===3?'line-em':''}">_cons &nbsp; 698.933</span></div>`;
   tools=group('Students per teacher',[18,20,22,23,24]);
   marks+=`<g fill="#5e8297" opacity=".42">${data.schools.map(o=>`<circle cx="${X(o.str)}" cy="${Y(o.score)}" r="2.35"/>`).join('')}</g>`;
   marks+=line(f,green,3.8,'',14,25.8);
   for(const j of [...new Set([22,v])]){
    const y=f(j),color=j===v?orange:blue;
    marks+=seg(X(j),Y(y),X(j),227,color,2,'5 4')+dot(X(j),Y(y),color,6);
    marks+=txt(X(j)+(j>Math.min(22,v)?12:-12),Y(y)-11,y.toFixed(2),color,j>Math.min(22,v)?'start':'end',17,700);
   }
   status=`At ${v} students per teacher the fit is ${f(v).toFixed(2)}. ${v===22?'Try another ratio.':'Change from 22 is '+signed(Number((f(v)-f(22)).toFixed(2)))+' points.'}`;
  }else{
   const workerMode=n===86||n===87;
   const chosen=workerMode?workers603[v][0]:v;
   const range=n===81||n===82;
   if(range||n===88&&frame<2&&!manual){
    const val=range?v:14;
    if(val)marks+=`<rect x="${X(val)-34}" y="27" width="68" height="202" rx="9" fill="#dbede7" opacity=".7"/>`;
   }
   if(n>=84&&n<=87||n===83&&v===4||n===88&&v===4||n===89&&(v===0||v===4)||n===90&&v===0)marks+=line(mean603,green);
   if(wide)marks+=line(mean603,orange,3,'7 5',0,12);
   if(n===89&&v>=2||n===90&&v===1)marks+=line(fit603,blue);
   if(n===88&&v!==4)marks+=line(x=>38+v*(x-14),blue);
   if(n===83&&v>=1){
    const a=v===3?14:12,b=a+2,lo=mean603(a),hi=mean603(b);
    marks+=seg(X(a),Y(lo),X(b),Y(lo),blue,3)+txt((X(a)+X(b))/2,Y(lo)+21,'2 years',blue,'middle',16,650);
    if(v>=2)marks+=seg(X(b),Y(lo),X(b),Y(hi),orange,3)+txt(X(b)-9,Y(lo+4)+4,'+8',orange,'end',18,650);
   }
   if(n===88&&v!==4)for(const x of [12,16]){
    const a=38+v*(x-14);
    marks+=seg(X(x),Y(a),X(x),Y(mean603(x)),orange,4)+dot(X(x),Y(a),blue,5);
   }
   if(n!==94)for(const [i,[x,y]] of workers603.entries()){
    const keep=[0,3,5].includes(i),picked=workerMode&&i===v||n===90&&i===3;
    const dim=range&&v&&x!==v||n===89&&v&&!keep||n===90&&i!==3||workerMode&&!picked;
    const color=picked?orange:dim?fade:n===89&&v?blue:ink;
    let item=dot(X(x),Y(y),color,picked?7:5.5);
    if(range||picked||n===89&&v&&keep)item+=txt(X(x)-11,Y(y)+5,y,color,'end',16,650);
    if(range||workerMode)item=action(range?x:i,'Select '+x+' years, earnings '+y,item+`<circle cx="${X(x)}" cy="${Y(y)}" r="13" fill="transparent"/>`);
    marks+=item;
   }
   if(n===94){
    const model=x=>40+v*(x-14),ids=[0,3,5];
    const diffs=ids.map(i=>workers603[i][1]-model(workers603[i][0]));
    tools=group('Slope',[4,5,5.5,6,7]);
    marks+=line(model,blue)+point(14,40,blue,40);
    ids.forEach((i,j)=>{
     const [x,y]=workers603[i];
     marks+=seg(X(x),Y(y),X(x),Y(model(x)),orange,4)+dot(X(x),Y(y),ink,6)+txt(X(x)-12,Y(y)+5,y,ink,'end',17,650);
    });
    status=`Residuals   ${diffs.map(signed).join(', ')}    ·    Sum of squares   ${diffs.reduce((t,r)=>t+r*r,0)}`;
   }
   if(n===82||n===83||n===88)for(const x of [12,14,16]){
    if(n===82&&v&&v!==x)continue;
    marks+=point(x,mean603(x),green,mean603(x));
   }
   if(range){
    tools=group('Schooling',[[0,'All'],12,14,16]);
    const a=workers603.filter(p=>p[0]===v);
    status=v?`${v} years    ·    ${a[0][1]} and ${a[1][1]}${n===82?' average to '+mean603(v)+'.':' thousand dollars.'}`:n===81?'Each dot is one worker. Choose a schooling level.':'Group averages in green   ·   30, 38 and 46.';
   }else if(n===83){
    tools=group('Compare',[[2,'12 to 14'],[3,'14 to 16'],[4,'Fit line']]);
    status=v<2?'How many years does each step cover?':`Rise 8  ÷  run 2  =  4 thousand dollars per year.`;
   }else if(n===84||n===85){
    tools=group('Years',n===84?[12,13,14,15,16]:[0,12,14,16]);
    marks+=seg(X(v),Y(mean603(v)),X(v),227,orange,2,'4 4')+point(v,mean603(v),orange,dec(mean603(v)));
    status=wide?'The dashed segment extends beyond the observed groups.':v%2?'Between groups   ·   The line predicts '+mean603(v)+' thousand dollars.':'Observed group   ·   The mean is '+mean603(v)+' thousand dollars.';
   }else if(workerMode||n===90){
    const [x,y]=workers603[n===90?3:v],ref=n===90&&v===1?fit603(x):mean603(x);
    tools=workerMode?group('Worker',[0,1,2,3,4,5].map(i=>[i,'ABCDEF'[i]])):group('Reference',[[0,'Population'],[1,'Sample']]);
    marks+=seg(X(x),Y(y),X(x),Y(ref),orange,4)+point(x,ref,n===90&&v===1?blue:green,ref)+dot(X(x),Y(y),orange,6.3);
    status=`${workerMode?'Worker '+'ABCDEF'[v]+' at '+x+' years':v?'Sample residual':'Population error'}    ·    ${y} − ${ref} = ${signed(y-ref)} thousand dollars.`;
   }else if(n===88){
    tools=group('Slope',[1,2,3,4,5,6]);
    status=`Mean errors at 12, 14 and 16 years   ·   ${[12,14,16].map(x=>signed((x-14)*(4-v))).join('  /  ')}.    Overall 0.`;
   }else if(n===89){
    tools=group('Show',[[0,'Population'],[1,'Sample'],[2,'Fit'],[4,'Both lines']]);
    if(v>=3)marks+=point(14,40,blue,40)+ (v===4?point(14,38,green,38,-1):'');
    status=['All six workers   ·   Population slope 4','Three sampled workers   ·   28, 42 and 50','Sample fit in blue   ·   Slope 5.5','Fitted earnings at 14 years   ·   40 thousand dollars','At 14 years   ·   Sample fit 40, population mean 38'][v];
   }
  }
 }
 // Words below also distinguish the smaller steps of a manual demonstration.
 if(!manual&&!printing){
  const guide={
   81:['Which workers should we compare?','Six dots, one for each person.','Look only at the two dots above 14.'],
   82:['What is halfway between 34 and 42?',null,'Check the group with 12 years of schooling.'],
   83:['Select a pair of averages.','Start at 12 years, then look at 14.','The horizontal distance is two years.','Divide the rise of 8 by the run of 2.','Compare 14 years with 16. The rise is 8 again.'],
   84:['Start at an observed average.','12 years   ·   30 thousand dollars.','Move one year to the right. How far up?'],
   85:['Choose a starting point on the line.','Start at 12 years with 30 thousand dollars.','At 14 years both formulas give 38.'],
   86:['Read the letters using worker D.','Worker D has 14 years and earns 42 thousand dollars.','Start with the intercept, −18.','Add 4 × 14 to reach the line at 38.','Add the gap of 4 to reach actual earnings of 42.'],
   87:['Choose a worker to measure a gap.','Worker D earns 42. The line gives 38.'],
   88:['Compare the three averages with the line.','At 14 years the gaps are −4 and +4.','At 12 and 16 years, the two gaps also cancel.','A smaller slope misses the outer groups.'],
   89:['Our population has six workers.'],
   90:['Which line is the reference?','Distance from the population line   ·   42 − 38 = +4.','Distance from the sample fit   ·   42 − 40 = +2.'],
   91:['What else could explain the difference in pay?','Start with the possible effect of schooling.','Family resources help pay for school.','They can also help a person find work.'],
   92:['Each dot represents a district.','The str row gives the slope of −2.279808.','One step to the right lowers the fit by about 2.28.','The constant is the intercept, about 698.933.'],
   93:['Compare two positions on the district line.','Start at 22. The fit is 648.78 points.','The change in staffing is 20 − 22 = −2.','Move from 22 to 20. Multiply −2 by the slope.'],
   94:['Try different slopes through the sample averages.','At 14 years every candidate line passes through 40.','Slope 4 leaves gaps of −4, +2 and +2.',null,'Slope 5.5 leaves gaps of −1, +2 and −1.'],
   101:['Begin with two identical district profiles.','Keep income and language composition fixed.','Add one student per teacher in district B.','Only the first row of inputs changes.']
  };
  status=guide[n]?.[frame]??status;
 }
 return (printing?'':tools)+table+`<svg viewBox="0 0 580 280" class="idea-map" role="group" aria-label="${e(label)}">${marks}</svg><div class="idea-status" role="status">${e(status)}</div>`;
};
export function printLine(s){
 const n=s.lineLab,choice=({81:14,82:0,83:4,84:13,85:0,88:2,89:4,90:1,91:2,92:22,93:20,94:5.5,101:1})[n];
 return '<section class="idea-print line-print">'+regressionGraphic(s,s.diagrams.length,choice,true)+'</section>';
}
export function mountLine(box,s,stop,fit){
 const lab=document.createElement('section');
 lab.className='idea-lab regression-lab';
 lab.setAttribute('aria-label','Explore '+s.title);
 box.replaceChildren(lab);
 let frame=0,last=-1,choice=null;
 const total=s.diagrams.length;
 if(lineSteps[s.lineLab].length!==total+1)throw Error('Check the number of recorded steps in '+s.title);
 function draw(focus){
  lab.dataset.frame=String(frame);lab.dataset.unit=String(s.lineLab);
  lab.innerHTML=regressionGraphic(s,frame,choice)+`<div class="idea-steps"><button type="button" data-step="0">Reset</button><button type="button" data-step="-1" ${!frame&&choice===null?'disabled':''}>Back</button><span>${choice!==null?'Your choice':frame?'Step '+frame+' of '+total:'Start'}</span><button type="button" data-step="1" ${frame===total&&choice===null?'disabled':''}>Next step</button></div>`;
  if(focus)lab.querySelector(focus)?.focus({preventScroll:true});
  fit();
 }
 function step(d){
  if(choice!==null)frame=0;
  frame=d?Math.max(0,Math.min(total,frame+d)):0;choice=null;
 }
 function select(ev){
  const target=ev.target.closest('[data-step],[data-pick]');
  if(!target)return;
  stop();
  if(target.hasAttribute('data-pick')){
   choice=Number(target.dataset.pick);frame=0;draw(`button[data-pick="${choice}"]`);
  }else{
   step(Number(target.dataset.step));draw(`[data-step="${target.dataset.step}"]`);
  }
 }
 lab.onclick=select;
 lab.onkeydown=ev=>{
  if(ev.target.closest('[data-step],[data-pick]'))ev.stopPropagation();
  if(ev.target.closest('g[data-pick]')&&['Enter',' '].includes(ev.key)){ev.preventDefault();select(ev);}
 };
 draw();
 return {
  sync(value,force){
   if(value===last&&!force)return;
   last=value;
   if(value===frame&&choice===null)return;
   frame=value;choice=null;draw();
  },
  next(){if(frame===total&&choice===null)return false;step(1);draw();return true;}
 };
}
