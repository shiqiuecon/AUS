import {escapeHTML} from './common.mjs?v=fa386f321f8c';
import {timeSlopeExperiment,OLSExperiment,coinExperiment,dependenceExperiment,instrumentExperiment} from './experiments.mjs?v=727d19ef72d7';
import {playVisualChanges,visualLayer,visualSnapshot} from './visual-reveals.mjs?v=73e3f1f37c3d';

const experimentSizes = [16,32,64,100,200,400,800,1000,1600];
const experimentRuns = 240;
const experimentPalette = ['#087e83','#b64e3a'];
const experimentConfig = {
 slopeTS:{title:'Can a longer series recover the slope?', n:100,setup:'The true slope is one. Both the input and the error have variance one and the same persistence. Start with independent processes. Switch on a common cause that accounts for half the variance of each. The histogram shows 240 fitted slopes.'},
 lln: {
  title:'Run the fair-coin experiment', n:100,
  setup:'Imagine recording one for heads and zero for tails. The graph adds one toss at a time and plots the share of heads so far.'
 },
 ols: {
  title:'Which slope gets closer to the effect?', n:100,
  setup:'This is a new numerical example using the diagram. Each box adds up its incoming values plus independent random noise with a bell shape, mean zero and standard deviation one. Each arrow therefore adds one unit per unit change. Each regression fits a line with a freely chosen starting height. The second holds the selected variables fixed.'
 },
 clt: {
  title:'Compare the distribution before and after scaling', n:64,
  setup:'Each repetition tosses a fair coin and records the share of heads. Compare that share with its difference from one half multiplied by the square root of the sample size.'
 },
 dependence: {
  title:'Compare independent and persistent data', n:100,
  setup:'Both series have mean zero and variance one at every date. Persistence says how much of the previous value carries over. Each repetition computes the mean of one series of the chosen length.'
 },
 iv: {
  title:'Vary the strength of the instrument', n:200,
  setup:'In this generated model the instrument is valid and the effect of the regressor is one. The regressor and the outcome disturbance share an unobserved cause. Strength is the slope of the instrument in the first stage.'
 }
};

function experimentNumber(value,digits=3) {
 return Math.abs(value)<.5*10**(-digits)?(0).toFixed(digits):value.toFixed(digits);
}

function experimentStats(draws) {
 const ordered = [...draws].sort((a,b) => a-b);
 const mean = draws.reduce((s,v) => s+v,0)/draws.length;
 const sd = Math.sqrt(draws.reduce((s,v) => s+(v-mean)**2,0)/(draws.length-1));
 const quantile = p => {
  const at = p*(ordered.length-1), i = Math.floor(at);
  return ordered[i]+(at-i)*(ordered[Math.ceil(at)]-ordered[i]);
 };
 return {mean,sd,mid:quantile(.5),lo:quantile(.05),hi:quantile(.95)};
}

function experimentAxes({min,max,ceiling,label,draw}) {
 const left=76,right=718,base=264,top=12;
 const x=v => left+(right-left)*(v-min)/(max-min);
 const y=v => base-(base-top)*v/ceiling;
 const grid=Array.from({length:5},(_,i)=>{
  const h=i*ceiling/4,py=y(h),value=min+i*(max-min)/4;
  const tick=experimentNumber(value,Number.isInteger(value)?0:2);
  const vertical=experimentNumber(h,Number.isInteger(h)?0:2);
  return `<path d="M${left} ${py}H${right}" stroke="#e2e8ed"/><text x="${left-12}" y="${py+5}" text-anchor="end">${vertical}</text><text x="${x(value)}" y="${base+24}" text-anchor="middle">${tick}</text>`;
 }).join('');
 return `<svg viewBox="0 0 740 324" role="img" aria-label="${escapeHTML(label)}"><g font-family="Arial,sans-serif" font-size="16" fill="#15324d">${grid}${draw(x,y,top,base)}<path d="M${left} ${top}V${base}H${right}" fill="none" stroke="#56697d"/></g></svg>`;
}

function experimentBins({series,min,max,reference,label}) {
 const bins=36;
 const seriesCounts=series.map(({draws})=>{
  const counts=Array(bins).fill(0);
  for (const value of draws) if (value>=min&&value<=max) counts[Math.min(bins-1,Math.floor(bins*(value-min)/(max-min)))]++;
  return counts;
 });
 const peak=Math.max(1,...seriesCounts.flat());
 const ceiling=Math.ceil(peak/4)*4;
 const markup=experimentAxes({min,max,ceiling,label,
  draw:(x,y,top,base)=>{
   const width=(x(max)-x(min))/bins;
   const bars=seriesCounts.map((counts,j)=>{
    const color=series[j].color||experimentPalette[j];
    const steps=counts.map((count,i)=>`V${y(count)}H${x(min)+(i+1)*width}`).join('');
    return `<path d="M${x(min)},${base}${steps}V${base}Z" fill="${color}" fill-opacity=".22" stroke="${color}" stroke-width="2"/>`;
   }).join('');
   return bars+`<path d="M${x(reference)} ${top}V${base}" stroke="#15324d" stroke-width="2" stroke-dasharray="6 5"/>`;
  }});
 return {
  markup,
  outside:seriesCounts.map(counts=>experimentRuns-counts.reduce((s,v)=>s+v,0))
 };
}

function experimentLine(running) {
 const coords=running.map((v,i)=>[i+1,v]);
 return experimentAxes({min:0,max:running.length,ceiling:1,label:'Share of heads as each toss is added. The dashed reference line is one half.',
  draw:(x,y)=>`<path d="M${x(0)} ${y(.5)}H${x(running.length)}" stroke="#15324d" stroke-width="2" stroke-dasharray="6 5"/>`+
   visualLayer('running-share','trace',`<polyline points="${coords.map(([i,v])=>x(i)+','+y(v)).join(' ')}" fill="none" stroke="${experimentPalette[0]}" stroke-width="2.5"/><circle cx="${x(running.length)}" cy="${y(running.at(-1))}" r="4" fill="${experimentPalette[0]}"/>`)
 });
}

function experimentTable(head,rows) {
 return `<table class="experiment-table"><thead><tr>${head.map(h=>`<th scope="col">${escapeHTML(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(([name,...cells])=>`<tr><th scope="row">${escapeHTML(name)}</th>${cells.map(v=>`<td>${escapeHTML(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

function experimentComparison(series,min,max,reference,label) {
 const {markup,outside}=experimentBins({series,min,max,reference,label});
 return `<p class="experiment-axis">Vertical axis shows repetitions. Horizontal axis shows ${escapeHTML(label)}.</p><div class="experiment-plot">${markup}</div>
  <ul class="experiment-legend">${series.map(({name,color},i)=>`<li><i style="--swatch:${color||experimentPalette[i]}"></i>${escapeHTML(name)}</li>`).join('')}<li><i class="reference"></i>Reference ${experimentNumber(reference,2)}</li></ul>
  ${outside.some(Boolean)?`<p class="experiment-axis">Outside the plot among the ${experimentRuns} draws for each series. ${series.map(({name},i)=>`${name} ${outside[i]}`).join(' · ')}.</p>`:''}`;
}

function experimentOutput(kind,settings,context) {
 const {n,seed,rho,strength,scaled}=settings;
 const options={n,seed,reps:experimentRuns};
 if(kind==='slopeTS'){
  const draws=timeSlopeExperiment({...options,rho,confounded:scaled}),stats=experimentStats(draws);
  return experimentComparison([{name:'Fitted slopes',draws}],-1,3,1,'slope estimates')
   +experimentTable(['Months','Mean slope','Simulated SD','Probability limit'],[[String(n),experimentNumber(stats.mean),experimentNumber(stats.sd),scaled?'1.5':'1']])
   +'<p>'+(scaled?'The shared cause makes the input–error covariance 0.5. Divide by the input variance of one. The slope approaches 1 + 0.5 = 1.5 even though the direct effect remains one.':'The input and disturbance are independent. Persistence can increase the spread even when the slope is consistent.')+'</p>';
 }
 if(kind==='lln'){
  const {running}=coinExperiment({...options,reps:1});
  const note=`Of the ${n} tosses, ${Math.round(running.at(-1)*n)} came up heads. The final share is ${experimentNumber(running.at(-1))}.`;
  return `<p class="experiment-axis">Vertical axis shows the share of heads. Horizontal axis counts tosses.</p><div class="experiment-plot">${experimentLine(running)}</div><p>${note}</p>`;
 }
 if(kind==='ols'){
  const {model,unadjusted,adjusted}=OLSExperiment({...options,...context});
  const selected=context.ability?'Ability (A)':context.spec.nodes.filter(node=>context.state.conditioned.includes(node.id)).map(node=>node.label).join(', ');
  const series=[{name:context.ability?'Omit ability':'No controls',draws:unadjusted,target:model.short,color:'#94630e'},{name:context.ability?'Hold ability fixed':'With chosen controls',draws:adjusted,target:model.adjusted,color:'#087e83'}];
  const targets=[model.truth,model.short,model.adjusted];
  const bottom=Math.floor(Math.min(...targets)-.5), top=Math.ceil(Math.max(...targets)+.5);
  const titles=['Regression','Population slope','Bias vs. total effect','Average estimate','Across-sample SD'];
  const values=series.map(({name,draws,target})=>{
   const {mean,sd}=experimentStats(draws);
   return [name,...[target,target-model.truth,mean,sd].map(v=>experimentNumber(v))];
  });
  return `<p><strong>The total effect is ${experimentNumber(model.truth,2)}.</strong> It adds up the changes along all directed paths when the input rises by one. ${selected?'The second line holds '+escapeHTML(selected)+' fixed.':'Choose a control in the graph to change the second line.'} The population slope is where the estimates centre across repeated samples. Bias is that slope minus the total effect. Standard deviation (SD) measures how widely individual estimates vary.</p>
   ${experimentComparison(series,bottom,top,model.truth,'estimated slopes')}${experimentTable(titles,values)}
   <p>Change the sample size to compare the spread with the bias. Each average in the table comes from ${experimentRuns} generated samples. A larger sample can narrow the spread while leaving the bias unchanged.</p>`;
 }
 if(kind==='clt'){
  const sample=coinExperiment(options),draws=scaled?sample.scaled:sample.means,{mean,sd}=experimentStats(draws);
  return experimentComparison([{name:scaled?'Scaled difference':'Share of heads',draws}],scaled?-2:0,scaled?2:1,scaled?0:.5,scaled?'scaled differences':'shares of heads')
   +experimentTable(['Statistic','Average across draws','Simulated SD','Exact SD'],[[scaled?'Scaled difference':'Share of heads',experimentNumber(mean),experimentNumber(sd),experimentNumber(scaled ? .5 : .5/Math.sqrt(n))]])
   +'<p>As the sample grows, the raw share concentrates around one half. The scaled difference keeps the same standard deviation. Its distribution approaches a bell shape.</p>';
 }
 if(kind==='dependence'){
  const {independent,dependent,iidSD,dependentSD}=dependenceExperiment({...options,rho});
  const series=[{name:'Independent draws',draws:independent,sd:iidSD},{name:'Persistent draws',draws:dependent,sd:dependentSD}];
  return experimentComparison(series,-1.5,1.5,0,'sample means')
   +experimentTable(['Series','Simulated SD of the mean','Exact SD of the mean'],series.map(s=>[s.name,experimentNumber(experimentStats(s.draws).sd),experimentNumber(s.sd)]))
   +'<p>Positive persistence makes nearby observations carry overlapping information. The mean is less precise even when the sample size and the variance of each observation are the same.</p>';
 }
 const {iv,ols,olsTarget}=instrumentExperiment({...options,strength});
 const series=[{name:'Instrumental variables',draws:iv},{name:'Ordinary least squares',draws:ols}];
 const summaries=series.map(({name,draws})=>{
  const {mid,lo,hi}=experimentStats(draws);
  return [name,...[mid,lo,hi].map(v=>experimentNumber(v))];
 });
 return experimentComparison(series,-2,4,1,'estimated slopes')
  +experimentTable(['Estimator','Median','5th percentile','95th percentile'],summaries)
  +`<p>The middle 90% of estimates lies between the two percentiles. The OLS population slope is ${experimentNumber(olsTarget)}. Even a valid instrument can give extreme estimates when its sample first stage is close to zero.</p>`;
}

export function openExperiment(kind,description,context={}) {
 if(Object.hasOwn(teachingCases,kind))return decisionDialog(kind,description);
 const config=context.ability?{
  ...experimentConfig.ols,
  title:'Does controlling for ability change the limit?',
  setup:'Use the lecture model. X is ability A plus noise V. Y is 1 plus X, ability and an independent error U. Each fresh sample gives two slopes, one omitting ability and one holding it fixed. The browser draws 240 new samples per size, separate from the 300 Stata samples in the figure.'
 }:experimentConfig[kind];
 const dialog=document.createElement('dialog');
 dialog.className='experiment-dialog';
 dialog.setAttribute('aria-labelledby','experiment-title');
 const extra=kind==='slopeTS'?'<label for="experiment-extra">Persistence <output for="experiment-extra"></output></label><input id="experiment-extra" type="range" min="0" max=".95" step=".05" value=".6"><label class="experiment-toggle"><input id="experiment-scaled" type="checkbox"> Add a shared cause</label>':kind==='dependence'?'<label for="experiment-extra">Persistence <output for="experiment-extra"></output></label><input id="experiment-extra" type="range" min=".0" max=".95" step=".05" value=".8">'
  :kind==='iv'?'<label for="experiment-extra">First-stage strength <output for="experiment-extra"></output></label><input id="experiment-extra" type="range" min=".02" max="1.02" step=".05" value=".12">'
  :kind==='clt'?'<label class="experiment-toggle"><input id="experiment-scaled" type="checkbox"> Show the scaled difference</label>':'';
 dialog.innerHTML=`<div class="dialog-head"><h2 id="experiment-title">${config.title}</h2><button type="button" class="experiment-close">Close</button></div>
  <p class="experiment-prompt">${escapeHTML(description)}</p><p>${config.setup}</p>
  <div class="experiment-controls"><div><label for="experiment-size">${kind==='lln'?'Tosses':'Sample size'} <output for="experiment-size"></output></label><input id="experiment-size" type="range" min="0" max="${experimentSizes.length-1}" value="${experimentSizes.indexOf(config.n)}"></div>
  ${extra?`<div>${extra}</div>`:''}<button type="button" class="experiment-new">${kind==='lln'?'Toss again':'Draw new samples'}</button>
  ${kind==='lln'?'<button type="button" class="experiment-trace">Play the tosses</button>':''}</div>
  <div class="experiment-result"></div><p class="experiment-announcement" role="status"></p>`;
 const opener=document.activeElement;
 document.body.append(dialog);
 const size=dialog.querySelector('#experiment-size'), extraInput=dialog.querySelector('#experiment-extra');
 const redraw=dialog.querySelector('.experiment-new');
 const trace=dialog.querySelector('.experiment-trace');
 let runningReveal=null;
 let seed=603, pending=0;
 function updateExperiment() {
  pending=0;
  runningReveal?.stop();
  const n=experimentSizes[Number(size.value)], v=Number(extraInput?.value);
  const scaled=!!dialog.querySelector('#experiment-scaled')?.checked;
  dialog.querySelector('output[for="experiment-size"]').textContent=n;
  size.setAttribute('aria-valuetext',String(n));
  if(extraInput)dialog.querySelector('output[for="experiment-extra"]').textContent=v.toFixed(2);
  dialog.querySelector('.experiment-result').innerHTML=experimentOutput(kind,{n,seed,rho:v,strength:v,scaled},context);
  dialog.querySelector('.experiment-announcement').textContent=`Results updated for ${n} observations${kind==='dependence'?`, persistence ${v}`:kind==='iv'?`, strength ${v}`:''}.`;
 }
 function queueExperiment() {
  if(!pending)pending=requestAnimationFrame(updateExperiment);
 }
 dialog.addEventListener('input',queueExperiment);
 redraw.onclick=()=>{seed++;queueExperiment();};
 trace?.addEventListener('click',()=>{
  runningReveal?.stop();
  const plot=dialog.querySelector('.experiment-plot');
  runningReveal=playVisualChanges(plot,visualSnapshot(plot),{replay:['running-share'],duration:2.25});
 });
 dialog.querySelector('.experiment-close').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{
  cancelAnimationFrame(pending);
  runningReveal?.stop();
  dialog.remove();
  opener?.focus({preventScroll:true});
 },{once:true});
 updateExperiment();
 dialog.showModal();
}

const teachingCases={
 target:['Who counts in the average?','Imagine two groups of districts with average gains of 2 and 6 points under the identification assumptions. Each group is half the population. Vary the first group’s share among those that hired.', 'First group among hiring districts (%)',5,95,5,25],
 se:['Three standard errors, one slope','Each fit uses the same 420 districts. The slope stays at −0.068776.', ['Residual regression','Full conventional','Full robust']],
 cost:['Would the gain cover the cost?','Hold language share fixed. Assume a causal gain for this decision. Use the normal approximation with 1.96, keeping all digits until the end.', 'Cost in score points',0,5,.1,1],
 retail:['Compare fitted prices','Income starts at 30 thousand dollars. Each model uses its own fitted starting value.', 'Ending income (thousands of dollars)',30,60,1,50],
 real:['Would real spending change?','Raise nominal income and prices by 10% together. The nominal log model predicts a multiplier of 1.10 raised to the sum of the slopes.', 'Sum of the slopes',0,2,.05,1],
 window:['One law coefficient, three windows','Actual Stata results for the static accident equation. All fits use 108 months and the same controls. The approximate intervals use a 1.96 multiplier.', ['1 month','4 months','8 months']],
 diagnose:['Which response addresses the problem?','Name your target and the information you have. Choose a first action, then check the reasoning.', ['Case A','Case B','Case C','Case D']],
 cells:['Preschool access and employment','G marks eligibility. P marks the period after expansion. Use the comparison group’s three-point change to infer the missing rate under parallel trends.', ['Comparison, before','Comparison, after','Eligible, before','Eligible, after']],
 spending:['Does spending fall?','Assume a constant demand elasticity and hold other demand shifters fixed. The controlled estimate is −1.143. Unit elasticity remains compatible with the data.', 'Demand elasticity',-2,0,.05,-1],
 deny:['Compare denial probabilities','Actual Stata margins on 2,380 applications. Both models start at a payment ratio of 0.30.', ['0.30','0.40','0.50']]
};
function decisionDialog(kind,prompt){
 const [title,setup,control,min,max,step,start]=teachingCases[kind],options=Array.isArray(control);
 const modal=document.createElement('dialog'),prior=document.activeElement;
 modal.className='experiment-dialog';
 modal.setAttribute('aria-labelledby','decision-title');
 modal.innerHTML='<div class="dialog-head"><h2 id="decision-title">'+title+'</h2><button class="experiment-close">Close</button></div><p class="experiment-prompt">'+escapeHTML(prompt)+'</p><p>'+setup+'</p><div class="decision-controls">'+(options?control.map((label,i)=>'<button type="button" data-choice="'+i+'">'+label+'</button>').join(''):'<label>'+control+' <output></output><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+start+'"></label>')+'</div><div class="decision-out" aria-live="polite"></div>';
 document.body.append(modal);
 const result=modal.querySelector('.decision-out'),range=modal.querySelector('input');
 const bar=(label,v,limit,unit='')=>'<p>'+label+' <strong>'+v.toFixed(3)+unit+'</strong></p><div class="decision-track"><div style="width:'+Math.min(100,100*Math.abs(v)/limit)+'%"></div></div>';
 function show(v){
  modal.querySelectorAll('[data-choice]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.choice===v)));
  if(range)modal.querySelector('output').textContent=v;
  let body='';
  if(kind==='target')body=bar('All districts',4,6)+bar('Hiring districts',(2*v+6*(100-v))/100,6)+'<p>Only the hiring weights changed. The two averages agree when both groups have the same shares.</p>';
  if(kind==='se')body=bar('Standard error',[.2759147,.2769078,.2901597][v],.32)+'<p>'+['Only one slope is counted. This ignores the earlier fitting of controls.','Count the original four coefficients. That leaves 416 degrees of freedom.','Still use the full regression. Now allow unequal variance across independent districts.'][v]+'</p>';
  if(kind==='cost'){
   const net=2.202592-v,low=net-1.96*.865694,high=net+1.96*.865694;
   const near=Math.min(Math.abs(low),Math.abs(high))<.005;
   const digits=near?6:2;
   body='<h3>Net gain of '+net.toFixed(2)+' points</h3><p>Approximate 95% interval from '+low.toFixed(digits)+' to '+high.toFixed(digits)+'. '+(low>0?'The whole interval is positive.':high<0?'Even the upper endpoint falls below cost.':'The interval includes zero net gain.')+(near?' The endpoint is within 0.005 points of zero. Rounding early would obscure this very small difference.':'')+'</p>';
  }
  if(kind==='retail')body=bar('Levels',1.7627662*(v-30)/20,4,'%')+bar('Exponentiated log fit',100*(Math.pow(v/30,.037475)-1),4,'%')+'<p>A mean price comparison also requires the retransformation factor.</p>';
  if(kind==='real')body='<h3>Real spending changes by '+(100*(Math.pow(1.1,v-1)-1)).toFixed(2)+'%</h3><p>Divide the nominal multiplier by 1.10 to remove the price change. At a slope sum of one, real spending is unchanged.</p>';
  if(kind==='window'){
   const se=[.01470935,.01889849,.02157958][v];
   body=bar('Standard error',se,.025)+'<p>Log coefficient 0.09545. Approximate interval ['+(.09545264-1.96*se).toFixed(4)+', '+(.09545264+1.96*se).toFixed(4)+']. The window changes which pairs contribute to uncertainty. It adds no predictors.</p>';
  }
  if(kind==='diagnose'){
   body='<p>'+['Forecast this month’s log accidents using information available through last month. Last month’s count helps predict the outcome and is missing from the forecast.','Estimate the original static policy slope. The error averages zero given the regressor path. Errors are correlated over nearby months.','Estimate the causal effect of a law. Adoption responds to an unobserved cause of accidents.','A persistent hidden hazard affects law adoption and accidents. Errors move together over time. You want the causal effect. Which problem comes first?'][v]+'</p><div class="decision-controls">'+['Revise the mean','Revisit covariance','Seek a new design'].map((t,j)=>'<button data-action="'+j+'">'+t+'</button>').join('')+'</div><p role="status"></p>';
  }
  if(kind==='cells'){
   const g=Math.floor(v/2),p=v%2;
   body=bar('Employment rate',60+3*p-20*g+5*p*g,100,'%')+'<p>60 + 3 × '+p+' − 20 × '+g+' + 5 × '+g+' × '+p+' percentage points.</p><p>'+(v===3?'Without expansion the eligible rate would be 43% under the stated assumptions. The five additional points describe eligibility.':'The interaction contributes zero in this cell.')+'</p>';
  }
  if(kind==='spending')body='<h3>Spending elasticity = '+(1+v).toFixed(2)+'</h3><p>A 1% price rise '+(v===-1?'leaves spending unchanged.':(v< -1?'reduces':'raises')+' spending by approximately '+Math.abs(1+v).toFixed(2)+'%.')+' The Anderson–Rubin test of unit elasticity gives p = 0.6914.</p>';
  if(kind==='deny')body=bar('Probit change',[0,6.08151,14.26352][v],16,' points')+bar('Logit change',[0,6.3580522,15.81108][v],16,' points')+'<p>Subtract probabilities within each fit. Comparing the raw slopes would compare different index scales.</p>';
  result.innerHTML=body;
  result.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>{
   const j=+b.dataset.action,correct=j===[0,1,2,2][v];
   const why=['Forecasting. Use predictors known at the forecast date. Test the revised model on later months.','Static comparison. The stated mean remains valid. Keep the slope and allow for serial dependence in its uncertainty.','Identification. Look for comparable groups or policy variation unrelated to the hidden risk.','Identification comes first. Find credible policy variation and justify comparability. Then account for dependence in uncertainty.'][v];
   const hint=['Changing predictors can change the question. What makes the original comparison valid or invalid?','A covariance estimate changes uncertainty. Can it restore missing information or remove selection?','Which fact here makes policy adoption depend on an unobserved cause?'][j];
   result.querySelectorAll('[data-action]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
   result.querySelector('[role=status]').textContent=correct?'Correct. '+why:'Try again. '+hint;
  });
 }
 if(range)range.oninput=()=>show(+range.value);
 modal.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>show(+b.dataset.choice));
 modal.querySelector('.experiment-close').onclick=()=>modal.close();
 modal.onclose=()=>{modal.remove();prior?.focus({preventScroll:true})};
 if(kind==='real'||kind==='cost'){
  const launch=modal.querySelector('.decision-controls');
  launch.hidden=true;launch.style.display='none';
  const predict=document.createElement('div');
  predict.className='prediction-choice';
  const options=kind==='real'?['Falls','Stays fixed','Rises']:['Yes','No'];
  predict.innerHTML='<p>'+(kind==='real'?'If only real income matters, what happens to real spending?':'If hiring costs one point, does the whole interval cover the cost?')+'</p>'+options.map((x,i)=>'<button data-predict="'+i+'">'+x+'</button>').join(' ');
  result.before(predict);
  predict.querySelectorAll('button').forEach(b=>b.onclick=()=>{
   launch.hidden=false;launch.style.display='';
   predict.textContent=(+b.dataset.predict===1?'Correct. ':'Reconsider. ')+(kind==='real'?'Real income stays fixed. The starting slope sum of one preserves real spending. Try another sum.':'The lower bound is below one. Try a different cost.');
   show(start);
  });
 }else show(options?(['deny','window'].includes(kind)?1:0):start);
 modal.showModal();
}
