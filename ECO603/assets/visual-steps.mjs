/* Classroom demonstrations. The frame number is the entire state of a
   demonstration. Redrawing a frame never changes the slide or its audio clock. */
export function mountVisualSteps({key,data,typeset,pageFor,goTo,fitSlide,pause,listen,seek,time,resync}){
 const scenes=new Map();
 const add=(id,title,question,frames,draw,source='Illustration')=>{
  if(id.slice(0,2)===key)scenes.set(data.lessons[key].motionTargets?.[+id.slice(3)]??data.lessons[key].studyMap?.[+id.slice(3)]??+id.slice(3),{title,question,frames,draw,source});
 };
 const ink='#163552',sea='#006f70',warm='#b14a25',muted='#54697a',rule='#cbd9df',light='#e5f3f0',sand='#fff0df';
 const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const fmt=(n,p=2)=>Number(n.toFixed(p)).toString().replace('-','−');
 const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
 const sum=a=>a.reduce((x,y)=>x+y,0);
 const all=(a,f)=>a.map(f).join('');
 const idTag=id=>id?' data-mark="'+id+'"':'';
 const txt=(x,y,v,c=ink,size=22,anchor='middle',weight=500,id='')=>'<text'+idTag(id)+' x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="'+weight+'" text-anchor="'+anchor+'" fill="'+c+'">'+esc(v)+'</text>';
 const label=(x,y,v,c=ink)=>txt(x,y,v,c,24,'middle',700);
 const line=(x,y,X,Y,c=rule,w=2,dash='',id='')=>'<line'+idTag(id)+' x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
 const rect=(x,y,w,h,c,r=5,id='')=>'<rect'+idTag(id)+' x="'+x+'" y="'+y+'" width="'+Math.max(0,w)+'" height="'+Math.max(0,h)+'" rx="'+r+'" fill="'+c+'"/>';
 const dot=(x,y,c=sea,id='',r=8)=>'<circle'+idTag(id)+' cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="white" stroke-width="2.5" fill="'+c+'"/>';
 const path=(points,c=sea,w=5,id='',dash='')=>'<polyline'+idTag(id)+' fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" points="'+points.map(p=>p.join(',')).join(' ')+'" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
 const arrow=(x,y,X,Y,c=sea,id='')=>{
  const a=Math.atan2(Y-y,X-x),u=Math.cos(a),v=Math.sin(a);
  return line(x,y,X-6*u,Y-6*v,c,5,'',id)+path([[X-14*u-8*v,Y-14*v+8*u],[X,Y],[X-14*u+8*v,Y-14*v-8*u]],c,5,id?id+'tip':'');
 };
 const card=(x,y,w,title,val,c=sea,id='')=>rect(x-w/2,y-46,w,92,c===warm?sand:c===sea?light:'#eef2f6',9,id)+txt(x,y-12,title,muted,20)+txt(x,y+25,val,c,29,'middle',700);
 const keyline=(a,b='',ca=sea,cb=warm)=>label(b?222:430,29,a,ca)+(b?label(634,29,b,cb):'');
 const scale=(lo,hi,start,end)=>v=>start+(v-lo)*(end-start)/(hi-lo);
 // Fixed scales within each comparison. Axes carry units in the legend or caption.
 function axes(x,y,xs,ys,unit='',xf=fmt,yf=fmt){
  return all(ys,v=>line(78,y(v),805,y(v),v===0?'#879dad':rule,v===0?2:1.4)+txt(64,y(v)+7,yf(v),muted,19,'end'))+
   all(xs,v=>txt(x(v),299,xf(v),muted,19))+txt(441,332,unit,ink,21,'middle',600);
 }
 const curve=(x,y,lo,hi,fn,c=sea,id='',w=5)=>path(seq(101,i=>{const t=lo+(hi-lo)*i/100;return [x(t),y(fn(t))]}),c,w,id);
 const bar=(x,y,width,v,c,id)=>rect(x-width/2,Math.min(y(v),y(0)),width,Math.abs(y(v)-y(0)),c,3,id);
 function rows(items,max,units,precision=2){
  const h=244/items.length;
  return label(430,36,units)+all(items,([title,v,c=sea,display],i)=>{
   const y=58+h*(i+.5),w=408*v/max;
   return txt(227,y+8,title,ink,22,'end')+rect(248,y-16,408,32,'#edf2f5')+rect(248,y-16,w,32,c,4,'row'+i)+
    txt(684,y+8,display??fmt(v,precision),c,24,'start',700);
  });
 }
 function timeline(values,k,title,lo,hi,ticks,unit='Months after the change',ref=null){
  const x=scale(0,values.length-1,110,772),y=scale(lo,hi,267,67);
  return keyline(title)+axes(x,y,values.map((_,i)=>i),ticks,unit)+
   (ref==null?'':line(80,y(ref),805,y(ref),warm,3,'8 6'))+
   all(values,(v,i)=>bar(x(i),y,Math.min(68,375/values.length),i<=k?v:0,v<0?warm:sea,'response'+i)+
    (i<=k?txt(x(i),y(v)+(v<0?24:-10),fmt(v,3),v<0?warm:sea,21,'middle',700):''));
 }
 function comparePoints(k,collider){
  const open=collider?k===2:k===1,c=open?warm:muted;
  const left=collider?'Preparation':'Staffing',right=collider?'Need':'Score',top=collider?'Scholarship':'Prior support';
  const arm=(a,b,d,e,id)=>collider?arrow(a,b,d,e,c,id):arrow(d,e,a,b,c,id);
  return rect(301,18,258,94,k===2?sand:'#eef3f6',12)+label(430,58,top,k===2?warm:ink)+txt(430,88,k===2?(collider?'Recipients only':'Held fixed'):'All cases',muted,19)+
   arm(194,193,328,110,'a')+arm(666,193,532,110,'b')+
   rect(31,198,236,66,light,12)+label(149,240,left,sea)+rect(593,198,236,66,light,12)+label(711,240,right,sea)+
   (collider?'':arrow(273,230,586,230,sea)+txt(430,217,'Staffing effect',sea,20))+
   (k?label(430,166,open?'Path open':'Path blocked',open?warm:sea):'')+
   (k&&!open?line(246,127,279,176,ink,8):'')+
   (open?'<circle data-travel="M195 193 L328 110 L532 110 L666 193" r="9" fill="'+warm+'"/>':'')+
   txt(430,315,collider?'Both arrows point into the award.':'Both arrows start at prior support.',muted);
 }
 add('01_08','One district, two outcomes','What can we actually observe for one district?',[
  'Start with 22 students per teacher. The teaching model gives this district a score of 669.',
  'Change only staffing. With 20 students per teacher, the model gives 673. The gain is four points.',
  'Suppose the district hires. We observe 673. The score under the other policy is now missing from the data.'
 ],k=>card(140,170,235,'Same district','Same inputs',ink)+arrow(262,161,421,81,k===2?muted:ink)+arrow(262,179,421,259,k?sea:rule)+
 card(626,78,373,'22 students per teacher',k===2?'Unobserved':'669 points',ink)+
 card(626,260,373,'20 students per teacher',k?'673 points':'?',k?sea:ink)+
 label(618,177,['Original policy','Gain of 4 points','Only one score'][k],warm));
 add('01_09','Who receives the weight?','Can the average gain change if neither group’s gain changes?',[
  'Each urban district gains two points and each rural district gains six.',
  'The two groups are equally large. Across all districts the average gain is four points.',
  'Three quarters of hiring districts are rural. The average gain among hiring districts is five points.'
 ],k=>card(222,66,350,'Urban districts','+2 points')+card(638,66,350,'Rural districts','+6 points',warm)+
 all([0,1,2,3],i=>{const a=i<(k===2?1:2),x=93+171*i;return rect(x,145,158,74,a?sea:warm,6,'group'+i)+label(x+79,193,a?'+2':'+6','white')})+
 label(430,279,['Each block is a quarter of all districts','All districts     E[gain] = 4 points','Hiring districts     E[gain | D = 1] = 5 points'][k]));
 add('01_13','Close a backdoor path','Which route remains when we hold prior support fixed?',[
  'Trace the direct arrow from staffing to score. Prior support also affects each of them.',
  'Staffing and scores share a cause. That open route can mix the staffing effect with differences in support.',
  'Compare districts at the same prior support. This closes the backdoor path in this graph and leaves the direct arrow intact.'
 ],k=>comparePoints(k,false),'Assumed causal graph');
 add('01_15','Select scholarship recipients','Can an award rule create a relationship between independent traits?',[
  'Each cell is equally likely. In both preparation groups, half the applicants have financial need.',
  'Award a scholarship for strong preparation or financial need. Which cell disappears when we keep only recipients?',
  'Among recipients without strong preparation, all have need. Among recipients with strong preparation, only half do. Selection created the gap.'
 ],k=>txt(335,42,'No need')+txt(525,42,'Need')+txt(727,42,'Share in need',ink,21)+
 all([0,1],i=>{const y=66+i*115;return txt(219,y+54,i?'Strong preparation':'Other applicants',ink,21,'end')+
 all([0,1],j=>{const out=!i&&!j&&k>0,x=250+j*190;return rect(x,y,170,91,out?k===2?'#edf2f5':sand:light,7,'award'+i+j)+
 txt(x+85,y+54,out?k===2?'Excluded':'No award':k?'Award':'1 applicant',out?warm:sea,22)})+label(727,y+54,i||!k?'1 of 2':k===1?'?':'1 of 1',i||!k?sea:warm)})+
 txt(430,319,k===2?'Among recipients':'All four applicants',muted));
 add('01_16','Open a collider path','Why does selecting on a common consequence change the comparison?',[
  'Preparation and need both affect the award. The award is their shared consequence, called a collider.',
  'Before selection the two arrows meet at the award. This path is blocked.',
  'Restrict the sample to recipients. The path opens. In this example, knowing preparation now tells us something about need.'
 ],k=>comparePoints(k,true),'Assumed causal graph');

 // Least squares and adjustment
 const obs=[[18,680],[20,670],[22,650]],avg=2000/3;
 function scores(k,gaps){
  const x=scale(18,22,134,756),y=scale(645,685,266,58),pred=v=>avg-7.5*(v-20);
  return keyline(!gaps&&k===2?'Products of the paired deviations':(gaps?['Mean score','Fitted scores','Residuals']:['Scores','Center both variables','Cross-products','Fitted line'])[k]+' · score points')+
   axes(x,y,[18,20,22],[650,660,670,680],k===2&&!gaps?'Students per teacher · vertical axis shows score points':'Students per teacher')+
   (k||gaps?line(81,y(avg),800,y(avg),muted,2,'6 7')+line(x(20),56,x(20),270,muted,2,'6 7'):'')+
   (k===(gaps?1:3)||gaps&&k===2?line(x(18),y(pred(18)),x(22),y(pred(22)),sea,5,'','fit'):'')+
   all(obs,([a,b],i)=>{const target=gaps&&k===2?pred(a):avg;
    return (gaps||k===2?line(x(a),y(b),x(a),y(gaps&&k===1?b:target),warm,6,'','gap'+i):'')+dot(x(a),y(b),ink,'p'+i)+
     (!gaps&&k===2?line(x(20),y(b),x(a),y(b),warm,3,'5 5'):'')+
     (k===2?txt(x(a)+(i===2?-64:66),y(b)+(gaps&&i===1?-16:i===0?27:-16),gaps?fmt(b-target):fmt((a-20)*(b-avg)),warm,21,'middle',700):'')});
 }
 add('02_09','Tilt the fitted line','Why is the slope negative in these three districts?',[
  'Start with the three constructed districts. Which two observations pull the slope down?',
  'The staffing mean is 20. The score mean is about 666.67. The dashed guides cross at these means.',
  'Multiply the two deviations for each district. Both outer districts give negative products and the three products sum to −60.',
  'Divide −60 by the sum of squared staffing deviations, 8. The fitted line falls 7.5 score points per additional student per teacher.'
 ],k=>scores(k,false));
 add('02_10','Cancellation hides a curve','Does zero covariance force the average error to be zero at each input?',[
  'Each input is equally likely. The middle error is negative and both outside errors are positive.',
  'Multiply each error by its input. The left and right products cancel. The mean input is zero, so the covariance is zero.',
  'Return to the errors. At an input of zero the error is always negative two thirds. The conditional mean restriction fails.'
 ],k=>{
  const x=i=>430+245*i,y=scale(-.8,.5,266,65);
  return keyline(k===1?'Input times error':'Error at each input')+axes(x,y,[-1,0,1],[-2/3,0,1/3],'Input',fmt,v=>v<0?'−2/3':v>0?'1/3':'0')+
   all([-1,0,1],i=>{let v=(i*i-2/3)*(k===1?i:1);return bar(x(i),y,89,v,v<0?warm:sea,'u'+(i+1))+dot(x(i),y(v),ink,'tip'+i)});
 });
 add('02_11','From total gaps to residuals','Where does the unexplained variation come from?',[
  'First predict the mean for everyone. Squaring the orange gaps and adding gives total variation, about 466.67.',
  'Now tilt the line through the mean point. Its predictions vary across districts.',
  'Measure each score from the fitted line. The squared residuals sum to about 16.67. The line explains 450 of the original 466.67.'
 ],k=>scores(k,true));
 add('03_07','Predict the direction of bias','What happens to the short slope if the omitted relationship changes sign?',[
  'Suppose the target slope is 2. If the omitted variable is unrelated to the regressor in a linear projection, the slope stays at 2.',
  'Now suppose one extra unit of the regressor predicts one more unit of the omitted variable, which lowers the outcome by one. The short slope falls to 1.',
  'Reverse only the omitted variable’s effect. The same positive association now pushes the short slope up to 3.'
 ],k=>{
  const x=scale(0,4,99,777),y=scale(0,12,265,61),b=[2,1,3][k];
  return keyline('Target slope 2','Short slope '+b)+axes(x,y,[0,1,2,3,4],[0,4,8,12],'Regressor · lines share an origin for comparison')+
    line(x(0),y(0),x(4),y(8),sea,6)+line(x(0),y(0),x(4),y(4*b),warm,5,'10 9','short')+dot(x(4),y(4*b),warm,'end');
 });
 add('03_12','Recover the short slope','How much of the change in slope can we account for?',[
  'At a fixed share of English learners, the staffing slope is about −1.10 score points per extra student per teacher.',
  'One extra student per teacher predicts 1.814 more percentage points of English learners. Multiply by −0.650 to get about −1.18.',
  'Add that contribution to the adjusted slope. We recover −2.28 on the same sample. The arithmetic alone cannot establish causality.'
 ],k=>{const x=scale(-2.6,0,95,769);return keyline('Score points per extra student per teacher')+
 line(94,252,771,252)+all([-2.5,-2,-1.5,-1,-.5,0],v=>txt(x(v),284,fmt(v)))+
 arrow(x(0),99,x(-1.101),99)+label(624,82,'Adjusted  −1.10',sea)+
 (k?arrow(x(-1.101),99,x(-2.28),99,warm)+label(328,82,'Extra  −1.18',warm):'')+
 (k===2?arrow(x(0),210,x(-2.28),210,ink)+label(463,190,'Short slope  −2.28'):'')},'District regressions · rounded');
 add('03_20','Separate two changes','Did the slope change because of the control or because observations disappeared?',[
  'The short model uses all eight districts. Two have no value for the proposed control.',
  'Refit the short model on the six complete districts. This first comparison isolates the change of sample.',
  'Add the control on those same six districts. Compare the last two rows to isolate the change of model. Missingness may still matter.'
 ],k=>all(['Short · all','Short · complete','Long · complete'].slice(0,k+1),(title,i)=>txt(216,78+i*94,title,ink,21,'end')+
 all(seq(8,j=>j),j=>{const gap=j===2||j===6,x=240+74*j;return rect(x,37+i*94,60,60,gap?i?'#edf2f6':sand:i===2?sea:light,8)+
 txt(x+30,75+i*94,gap?i?'–':'?':j+1,i===2&&!gap?'white':gap?warm:ink)}))+
 txt(430,328,k===0?'?   Missing control value':'Columns identify the same districts throughout.',muted));
 add('04_04','Subtract two predictions','Where does the first district sit after adjustment?',[
  'The first district has 17.89 students per teacher and a score of 690.80.',
  'Subtract the predicted score from the observed score. The score gap is positive, at 17.88 points.',
  'Now subtract predicted staffing. The district sits 1.17 students per teacher left of zero and 17.88 score points above zero.'
 ],k=>card(174,85,304,'Students per teacher',k>1?'17.89 − 19.06':'17.89',k>1?sea:ink)+
 card(174,246,304,'Score',k?'690.80 − 672.92':'690.80',k?sea:ink)+
 line(361,189,821,189)+line(592,44,592,288)+txt(592,29,'Score gap',muted)+txt(595,328,'Staffing gap',muted)+
 (k>1?line(443,189,443,85,warm,4,'6 5','lift')+txt(444,216,'−1.17',warm):'')+
 (k?line(k===1?592:443,85,592,85,warm,3,'6 5')+txt(646,92,'+17.88',warm):'')+
 (k?dot(k===1?592:443,85,sea,'district',11):''),'First district · rounded');
 add('04_15','Spread the remaining variation','Which staffing comparison gives a more precise slope?',[
  'After adjustment, these four staffing gaps are close to zero. Their squared sum is 10. Assume independent errors with a common variance.',
  'Double every gap, holding the error variance fixed. The squared sum rises fourfold to 40.',
  'The conditional variance of the slope falls to one quarter. Its standard deviation falls to one half.'
 ],k=>keyline('Staffing after removing controls')+line(80,135,780,135)+
 all([-4,-2,0,2,4],v=>txt(430+80*v,171,fmt(v)))+all([-2,-1,1,2],(v,i)=>dot(430+80*v*(k?2:1),135,sea,'d'+i,13))+
 card(224,264,370,'Sum of squared gaps',k?'40':'10')+card(636,264,370,'Slope standard deviation',['Original','?','Half as large'][k],warm));
 add('04_16','Lose the separate comparison','What happens as two predictors line up?',[
  'There is variation in the second predictor even after fitting a line through the first.',
  'Bring the points close to the fitted line. The remaining vertical spread is small, so the separate slopes can be imprecise.',
  'Put every point on the line. There is now no independent variation. The two slopes cannot be estimated separately.'
 ],k=>{
  const x=scale(0,10,94,784),y=scale(0,10,268,54);
  return keyline('Second predictor')+axes(x,y,[0,2,4,6,8,10],[0,5,10],'First predictor')+
   line(x(0),y(0),x(10),y(10),muted,3,'7 5')+all([1,-2,2,-1,-1,2,-2,1],(v,i)=>{
    const a=i+1.5,b=a+v*[1,.2,0][k];
    return line(x(a),y(a),x(a),y(b),warm,4,'','r'+i)+dot(x(a),y(b),sea,'q'+i);
   });
 });

 // Inference, repeated sampling and prediction
 add('05_03','Shade both tails','Which outcomes count as at least this extreme?',[
  'Use a standard normal reference for illustration. Measure distance from zero in standard errors.',
  'The estimated slope is about 2.54 standard errors below zero. Shade that tail.',
  'A two-sided test also counts values at least 2.54 above zero. Together the two tails cover about 1.1% under this normal reference.'
 ],k=>{
  const x=scale(-4,4,82,805),y=v=>262-196*Math.exp(-v*v/2);
  return keyline('Standard normal density')+line(82,262,805,262,ink)+path(seq(121,i=>[x(i/15-4),y(i/15-4)]))+
    txt(x(0),294,'0')+all([-1,1].slice(0,k),sign=>{
     const a=sign*2.54;return '<polygon fill="'+warm+'" points="'+[[x(a),262],...seq(41,i=>[x(a+sign*i*.0365),y(a+sign*i*.0365)])].join(' ')+'"/>'+
     line(x(a),150,x(a),262,warm,3,'5 4')+txt(x(a),292,fmt(a),warm)+label(x(a),125,'Tail',warm);
    })+txt(435,329,'Standard errors from zero',muted);
 });
 function interval(k,policy){
  const x=policy?scale(-1,5,87,791):scale(-.1,.7,87,791);
  const m=policy?2.20:.30,lo=policy?.50:.0648,hi=policy?3.90:.5352;
  return keyline(policy?'Fitted gain · score points':'Coefficient estimate')+
   line(x(0),60,x(0),242,muted,3,'5 6')+line(82,233,803,233,ink)+
   all(policy?[-1,0,1,2,3,4,5]:[0,.1,.2,.3,.4,.5,.6],v=>txt(x(v),267,fmt(v),muted))+
   line(x(k?lo:m),156,x(k>1?hi:m),156,sea,7,'','range')+
   all([lo,hi].slice(0,k),v=>line(x(v),136,x(v),176,sea,4)+label(x(v),110,fmt(v,4),sea))+
   dot(x(m),156,ink,'center',11)+label(x(m),116,fmt(m))+
   (policy&&k===3?line(x(1),62,x(1),232,warm,3,'6 5')+txt(x(1),58,'1-point target',warm):'')+
   txt(430,318,policy?'Two fewer students per teacher at fixed language share':'Normal approximation · 95% confidence',muted);
 }
 add('05_06','Build a confidence interval','How far should the interval reach on each side?',[
  'Start at 0.30. The standard error is 0.12. For a 95% normal approximation the margin is \\(1.96\\times0.12=0.2352\\).',
  'Subtract 0.2352 from the estimate to get the lower endpoint, 0.0648.',
  'Add the same margin for the upper endpoint, 0.5352. Under the assumptions, about 95% of intervals built this way would cover the fixed coefficient over repeated samples.'
 ],k=>interval(k,false));
 add('05_11','Test a policy threshold','Is a positive fitted gain enough to establish a one-point gain?',[
  'For a two-student reduction, the fitted difference is about 2.20 score points.',
  'The lower endpoint of the robust 95% interval is about 0.50. Even this endpoint exceeds zero.',
  'The upper endpoint is about 3.90. Which values below the fitted gain remain compatible with the data?',
  'The interval includes gains below one point. It also describes an adjusted association. Interpreting it as a policy effect requires additional assumptions.'
 ],k=>interval(k,true),'District regression · rounded');
 add('06_04','Follow a running average','Must the average move closer to one half on every draw?',[
  'Imagine independent draws of zero or one, each equally likely. Start with the first ten draws of this simulated sequence.',
  'Continue to 50 draws. A run of zeros or ones can still pull the average away from one half.',
  'Continue to 250 draws. Each new draw now has less influence. The law of large numbers concerns concentration across samples, with no guarantee of a steady approach.'
 ],k=>{
  let seed=187,count=0;
  const x=scale(1,250,88,790),y=scale(0,1,264,57),n=[10,50,250][k];
  const pts=seq(n,i=>{seed=seed*16807%2147483647;count+=+(seed>=1073741824);return [x(i+1),y(count/(i+1))]});
  return keyline('Running share  '+fmt(count/n,3),'Population share  0.5')+axes(x,y,[1,50,100,150,200,250],[0,.25,.5,.75,1],'Draws so far')+
   line(80,y(.5),798,y(.5),warm,4,'8 6')+path(pts,sea,3.5)+dot(...pts.at(-1),sea,'last');
 },'Simulated sequence');
 add('06_07','Precision around the wrong value','Can a larger sample rescue a regression that omits ability?',[
  'Each orange bar counts short regression slopes from 300 samples of 100 observations. The target slope is one. Where do the estimates cluster?',
  'Increase the sample size to 1,000. The estimates bunch more tightly around 1.5. The omitted ability component remains.',
  'Now include ability in those same samples. The teal estimates concentrate near one, the target in this simulation.',
  'Return to samples of 100. Both sets spread out again. Changing sample size and changing the model solve different problems.'
 ],k=>{
  const x=scale(.65,1.85,85,802),y=scale(0,160,266,58),n=k===0||k===3?100:1000;
  const sample=data.datasets.sampling.filter(d=>d.n===n);
  return keyline(k<2?'Target 1':'With ability','Omitting ability')+axes(x,y,[.75,1,1.25,1.5,1.75],[0,50,100,150],'Estimated slope   ·   '+n+' observations per sample   ·   vertical axis counts samples')+
   all(['b_short','b_adjusted'],(field,i)=>{
    const bins=Array(24).fill(0);if(!i||k>=2)for(const row of sample)bins[Math.floor((row[field]-.65)*20)]++;
    return all(bins,(v,j)=>bar(x(.675+j*.05),y,27,v,i?sea:warm,field+j));
   })+line(x(1),55,x(1),269,ink,3,'6 5')+line(x(1.5),55,x(1.5),269,ink,3,'6 5');
 },'Stata simulation · 300 samples per size');
 add('06_09','Rescale the fluctuations','How does a discrete average approach a bell shape?',[
  'Take four independent fair zero-or-one draws. Bar areas give the probabilities of possible averages. Measure each average in standard deviations from one half.',
  'Use 16 draws. Subtract one half and divide by the standard deviation of the average, now 0.125. The possible values lie closer together.',
  'Use 64 draws. Bar areas give probabilities. The normal density now approximates this rescaled distribution more closely.'
 ],k=>{
  const n=[4,16,64][k],x=scale(-4,4,83,805),y=scale(0,.45,265,55),gap=2/Math.sqrt(n);
  let p=2**(-n);
  const bars=seq(n+1,i=>{
   const z=(i-n/2)*gap,h=p/gap;p*=(n-i)/(i+1);
   return Math.abs(z)>3.8?'':bar(x(z),y,90.25*gap,h,sea,'mass'+(i-n/2));
  });
  return keyline(n+' draws · density','Normal density')+axes(x,y,[-3,-2,-1,0,1,2,3],[0,.2,.4],'Standard deviations from the mean')+bars.join('')+
   curve(x,y,-4,4,v=>Math.exp(-v*v/2)/Math.sqrt(2*Math.PI),warm,'bell',4);
 },'Exact binomial probabilities');
 add('06_10','Pay for precision','How many observations would halve the standard error?',[
  'Start with 100 independent observations. Use its approximate standard error as one unit.',
  'Double the sample size. With the same sampling model, the standard error is about 71% of its original size.',
  'Quadruple the sample size to halve the standard error. This calculation needs a stable design and comparable noise.'
 ],k=>rows([100,200,400].map((n,i)=>[n+' observations',i<=k?10/Math.sqrt(n):0,i===k?sea:muted,i>k?'?':fmt(1000/Math.sqrt(n),1)+'%']),1,'Standard error relative to the starting sample'));
 add('07_10','Move a tangent','Is an extra hour worth the same at every starting point?',[
  'At five hours the tangent rises by six score points per hour. It gives the slope right here.',
  'At fifteen hours the local slope has fallen to two points per hour.',
  'At twenty hours the tangent is flat. This is the peak of the fitted teaching curve.',
  'At twenty-five hours the slope is negative. Check the observed range before interpreting that part of a fitted curve.'
 ],k=>{
  const x=scale(0,30,89,795),y=scale(490,600,266,52),f=v=>500+8*v-.2*v*v,t=[5,15,20,25][k],b=8-.4*t;
  return keyline('Predicted score','Local slope  '+fmt(b))+axes(x,y,[0,5,10,15,20,25,30],[500,540,580],'Hours of practice')+
   curve(x,y,0,30,f)+line(x(t-4),y(f(t)-4*b),x(t+4),y(f(t)+4*b),warm,5,'','tangent')+dot(x(t),y(f(t)),ink,'touch',10);
 });
 add('07_24','Separate shifts from tilts','Which part of a group difference changes the slope?',[
  'Hold income fixed. For group zero the fitted score falls by two points per extra student per teacher in this example.',
  'Add ten points for group one at every staffing value. That changes the level but leaves the slopes equal.',
  'Now allow one extra point per student for group one, measured from a ratio of 18. Its slope becomes −1. The interaction is the difference in slopes, +1.'
 ],k=>{
  const x=scale(18,24,112,772),y=scale(644,675,269,52);
  return keyline('Group 0 · slope −2',k?'Group 1 · slope '+(k===1?'−2':'−1'):'')+axes(x,y,[18,20,22,24],[650,660,670],'Students per teacher · vertical axis shows score points')+
   line(x(18),y(660),x(24),y(648),sea,5)+(k?line(x(18),y(670),x(24),y(k===1?658:664),warm,5,'','other'):'');
 });
 add('07_36','Choose the denominator','Is a rise from 18% to 23% a five percent increase?',[
  'Start with 18 events per 100 cases.',
  'Add five events per 100 cases. The probability rises by five percentage points.',
  'Compare the five extra events with the original 18. That gives a relative increase of about 27.8%.'
 ],k=>keyline('Original 18',k?'Additional 5':'')+all(seq(100,i=>i),i=>rect(55+i%20*38,54+Math.floor(i/20)*36,31,30,i<18?sea:k&&i<23?warm:'#dce5e9',4,'block'+i))+
 label(430,262,['18 events per 100','23 events per 100','5 extra for every 18 originally'][k])+txt(430,310,'Each block is one case. Colored blocks are events.',muted));
 add('07_41','Shrink a coefficient','Which penalty can remove this predictor entirely?',[
  'Start with one standardized predictor and no penalty. Both fitted slopes equal 0.8.',
  'At a penalty of 0.3, ridge leaves about 0.615 and lasso leaves 0.5.',
  'At 0.8, lasso reaches zero. Ridge still assigns a slope of about 0.44.',
  'Increase the penalty again. Lasso stays at zero. Ridge continues to shrink. These formulas are specific to this one-predictor example.'
 ],k=>{
  const x=scale(0,1.6,91,783),y=scale(-.03,.85,269,54),t=[0,.3,.8,1.6][k],r=v=>.8/(1+v),l=v=>Math.max(0,.8-v);
  return keyline('Ridge  '+fmt(r(t),3),'Lasso  '+fmt(l(t)))+axes(x,y,[0,.3,.8,1.2,1.6],[0,.4,.8],'Penalty strength · vertical axis shows the fitted slope')+
   curve(x,y,0,1.6,r)+curve(x,y,0,1.6,l,warm)+line(x(t),53,x(t),268,ink,2,'6 5','penalty')+dot(x(t),y(r(t)),sea,'ridge',11)+dot(x(t),y(l(t)),warm,'lasso',8);
 });
 add('07_42','Rotate the validation fold','Which districts can help choose the penalty?',[
  'Set aside 140 test districts. Split the other 280 into five folds. Fit on four and check predictions on the orange fold.',
  'Move the validation role to fold two. Estimate means and scales again using only the four fitting folds.',
  'Now hold out fold three. Compare the candidate penalties on the same validation cases.',
  'Use fold four for validation. None of the test outcomes has entered the choice.',
  'Check fold five. Each training district has now served once in validation for each candidate penalty.',
  'Choose the penalty with the lowest average validation error. Refit on all 280 training districts.',
  'Freeze the fitted rule. Only now score its predictions against the 140 test outcomes.'
 ],k=>keyline('Training · 280 districts')+
 all([1,2,3,4,5],(n,i)=>rect(41+157*i,59,144,94,i===k?warm:sea,8,'fold'+i)+txt(113+157*i,95,'Fold '+n,'white',20)+label(113+157*i,132,i===k?'Validate':k===5?'Refit':k===6?'Frozen':'Fit','white'))+
 (k<5?line(63+157*k,169,163+157*k,169,warm,6,'','rotate'):'')+
 card(430,255,492,'140 test districts',k<6?'Set aside':'Evaluate once',k<6?ink:warm),'Training and test design');

 // Diagnostics and calendar time
 add('08_02','Open the error fan','Can the spread change while the mean stays fixed?',[
  'At each input the four errors are equally likely. They balance around zero and have the same spread.',
  'Widen the spread on the right and narrow it on the left. At each input the errors still average zero.',
  'The outer guides show the widening range. This is unequal conditional variance. A zero conditional mean alone cannot rule it out.'
 ],k=>{
  const x=i=>115+107*i,y=scale(-4,4,266,57);
  return keyline('Error at each input')+axes(x,y,[0,1,2,3,4,5,6],[-4,-2,0,2,4],'Input')+
   all(seq(7,i=>i),i=>all([-2,-1,1,2],(v,j)=>dot(x(i),y(v*(k?.35+.25*i:1)),sea,'v'+i+j,6)))+
   (k===2?all([-1,1],s=>line(x(0),y(.7*s),x(6),y(3.7*s),warm,3,'5 6')):'');
 });
 add('08_10','Add noise to the input','Why does measurement error flatten this fitted line?',[
  'Start with a true slope of two. The true input takes the values −1 and 1 equally often. Its variance is one.',
  'Add independent noise of either −1 or 1 with equal probability. Each original point splits horizontally. The outcome stays fixed.',
  'The measured input now has twice the variance while its covariance with the outcome is unchanged. Its population slope is one.'
 ],k=>{
  const x=scale(-2,2,110,778),y=scale(-2.5,2.5,265,56);
  return keyline('True slope 2',k>1?'Measured slope 1':'')+axes(x,y,[-2,-1,0,1,2],[-2,0,2],k?'Measured input · vertical axis shows outcome':'True input · vertical axis shows outcome')+
   line(x(-1.2),y(-2.4),x(1.2),y(2.4),sea,4,'7 6')+
   (k===2?line(x(-2),y(-2),x(2),y(2),warm,5):'')+
   all([-1,1],v=>all([-1,1],j=>dot(x(v+(k?j:0)),y(2*v),ink,'point'+v+j,10)));
 });
 add('08_15','Move one unusual observation','Does a distant point always pull the line?',[
  'Start with five points and their least-squares line. Watch the slope when we add a sixth point.',
  'Add a point far to the right on the fitted line. It has high leverage but leaves this fit unchanged.',
  'Keep the same input and move its outcome up. The line rotates. This observation now has substantial influence.'
 ],k=>{
  const x=scale(0,10,92,788),y=scale(-2,20,265,52),p=[[1,2.5],[2,2],[3,4],[4,6],[5,5.5]];
  if(k)p.push([9,k===1?10:17]);
  const mx=sum(p.map(d=>d[0]))/p.length,my=sum(p.map(d=>d[1]))/p.length;
  const b=sum(p.map(([a,v])=>(a-mx)*(v-my)))/sum(p.map(([a])=>(a-mx)**2));
  return keyline('Original slope 1','Current slope '+fmt(b))+axes(x,y,[0,2,4,6,8,10],[0,5,10,15,20],'Input · vertical axis shows outcome')+
   line(x(0),y(1),x(10),y(11),sea,5,'7 6')+line(x(0),y(my-b*mx),x(10),y(my+b*(10-mx)),warm,4,'','fit')+
   all(p,([a,v],i)=>dot(x(a),y(v),i===5?warm:ink,'case'+i,i===5?12:8));
 });
 add('09_04','Put feedback on a timeline','How can policy respond to accidents without a causal cycle?',[
  'This month’s policy may affect this month’s accident count.',
  'Unexpected danger can also raise today’s accident count.',
  'Policymakers may respond next month. A future policy can then be related to this month’s unexpected cause. Every arrow still runs forward in the story.'
 ],k=>card(132,73,222,'This month','Policy',ink)+card(436,163,238,'This month','Accidents')+arrow(250,83,309,144,ink)+
 (k?card(132,254,222,'Unexpected','Danger',warm)+arrow(250,244,309,182,warm):'')+
 (k===2?arrow(564,163,612,163,warm)+card(734,163,211,'Next month','Policy',warm):'')+txt(430,329,'Decisions and outcomes in time order',muted),'Assumed causal timing');
 add('09_13','Send one pulse','What happens after the input returns to its old level?',[
  'Raise the input by one unit for month zero only. The immediate response is 0.20.',
  'The input returns to baseline. The first lag still contributes 0.10.',
  'The second lag contributes −0.05. A delayed response can have the opposite sign.',
  'No lag remains in month three. The level response is zero, but the responses over time sum to 0.25.'
 ],k=>timeline([.2,.1,-.05,0],k,'Outcome gap · temporary input',-.1,.32,[-.1,0,.1,.2,.3]));
 add('09_14','Keep the input higher','Why does the same lag model now give a lasting gap?',[
  'Raise the input by one unit and keep it there. The first response is again 0.20.',
  'This month adds 0.20 while the previous increase contributes 0.10. The level gap reaches 0.30.',
  'The second lag now subtracts 0.05. All three contributions are active.',
  'The level gap stays at 0.25. For a temporary input, 0.25 was the cumulative response across dates.'
 ],k=>timeline([.2,.3,.25,.25],k,'Outcome gap · permanent input',-.1,.32,[-.1,0,.1,.2,.3]));
 add('09_19','Recover the common sample','Which is the first usable month with two lags?',[
  'Records begin in January. To use January as the outcome month we would need November and December.',
  'February has one recorded lag. December is still missing.',
  'March has both January and February. Compare both models from March onward, after checking for other missing values.'
 ],k=>keyline('Available records','Missing records')+all(['Nov','Dec','Jan','Feb','Mar'],(m,i)=>{
  const x=106+162*i;return rect(x-67,120,134,75,i<2?sand:light,8)+label(x,166,m,i<2?warm:sea)
 })+all(['Two lags','One lag','Outcome'],(s,i)=>txt(106+162*(k+i),96,s,ink,20))+
 line(43+162*k,212,493+162*k,212,ink,5,'','window')+label(430,281,['Two lags missing','One lag missing','Both lags available'][k],k===2?sea:warm));
 add('10_03','Change the price scale','Can nominal income rise while purchasing power falls?',[
  'In the base period, income and the price index are both 100.',
  'Nominal income rises to 110. The same basket that cost 100 now costs 125.',
  'Divide 110 by 1.25. Purchasing power in base-period money has fallen from 100 to 88.'
 ],k=>rows([['Nominal income',k?110:100],['Price index',k?125:100,ink],['Real income',[100,0,88][k],warm,['100','?','88'][k]]],130,'Base period set to 100'));
 add('10_06','Find the recurring month','How can we separate a seasonal pattern from gradual growth?',[
  'This illustration has a gradual upward trend over three years.',
  'Add the same July increase in each year. One recurring July indicator picks up these three peaks.',
  'Remove that recurring increase. The trend remains. With an intercept, January can serve as the reference month.'
 ],k=>{
  const x=scale(0,35,106,788),y=scale(0,60,267,53);
  return keyline('Monthly level',k?'July in each year':'')+axes(x,y,[0,6,12,18,24,30],[0,20,40,60],'Month',i=>(i%12?'Jul ':'Jan ')+(1+Math.floor(i/12)))+
   line(x(0),y(5),x(35),y(40),ink,3,'6 6')+path(seq(36,i=>[x(i),y(i+5+(k===1&&i%12===6?18:0))]),sea,5,'series')+
   (k?all([6,18,30],i=>dot(x(i),y(i+5+(k===1?18:0)),warm,'jul'+i,10)):'');
 });
 add('10_11','Split a July change','In a hypothetical July, how much of the change can we attribute to a new law?',[
  'Suppose recorded accidents rise from 100 to 110 when the law and the reporting system both change.',
  'One possible story is that accidents stay at 100 on the old reporting basis. New reporting adds ten recorded cases.',
  'Another story has 95 accidents on the old basis and 15 extra reports. The same total fits both stories. A date indicator alone cannot distinguish them.'
 ],k=>keyline('Old reporting basis','Additional reports')+
 all([0,1],i=>{const a=i?[110,100,95][k]:100,b=i?110-a:0,x=177+i*344;
  return rect(x,267-a*1.66,158,a*1.66,!k&&i?ink:sea,3,'level'+i)+rect(x,267-(a+b)*1.66,158,b*1.66,warm,2,'extra'+i)+
  label(x+79,303,i?'July':'June')+label(x+79,267-(a+b)*1.66-11,i?'110':'100')+label(x+79,182,!k&&i?'?':a,'white')+
  (b?txt(x+173,267-(a+b/2)*1.66+7,'+'+b,warm,22,'start'):'')}));
 // Persistence and sampling uncertainty
 function overlap(k,ma){
  const names=ma?['Yesterday','Today','Tomorrow','Next day']:['One ahead','Two ahead','Three ahead','Four ahead'];
  return keyline('Different shocks','Shared shock')+all(names,(s,i)=>txt(247+164*i,76,s,ink,20))+
   all([0,1],j=>{const start=j?k:0,y=104+99*j;return txt(149,y+42,j?'Later row':'First row',ink,21,'end')+
    (j&&!k?'':all([0,1],i=>{const shared=k===1&&start+i===1,x=247+164*(start+i);
     return rect(x-76,y,152,69,shared?warm:sea,6,'cell'+j+i)+label(x,y+43,ma?(i?'Full':'Half'):'Full','white')
    }))})+txt(430,319,ma?'Each cell gives the weight on the shock above it.':'Each row adds two future shocks.',muted);
 }
 add('11_05','Share a shock','Why does a one-lag moving average have short memory?',[
  'Today’s value uses today’s shock plus half of yesterday’s. Assume independent shocks with variance one.',
  'Tomorrow’s value shares today’s shock with weight one half. The covariance is 0.5. Both variances are 1.25, so the correlation is 0.4.',
  'Move the second row one more day. The two values have no shared shocks. Their covariance is zero in this model.'
 ],k=>overlap(k,true));
 add('11_06','Fade or persist','How much of a single unit shock remains?',[
  'Give both series the same one-unit shock. Keep all later shocks identical to those on their respective baseline paths.',
  'One period later the stable series retains 0.6. The random walk retains one.',
  'After four periods the stable response is about 0.13. The random walk still carries the entire shock.',
  'After eight periods the stable response is below 0.02. A unit root makes the shock permanent in the random walk.'
 ],k=>{
  const x=scale(0,8,100,783),y=scale(0,1.1,265,53),n=[0,1,4,8][k];
  return keyline('Stable · carry 60%','Random walk · carry 100%')+axes(x,y,[0,2,4,6,8],[0,.5,1],'Periods since shock · vertical axis shows the response')+
   all([.6,1],(v,i)=>path(seq(n+1,t=>[x(t),y(v**t)]),i?warm:sea)+dot(x(n),y(v**n),i?warm:sea,'end'+i,i?8:11));
 });
 add('11_07','Accumulate a permanent input','How can a 0.20 impact become a 0.50 long-run gap?',[
  'A permanent one-unit increase in the input adds 0.20 in the first period.',
  'Next period the gap is 0.20 plus 60% of 0.20, or 0.32.',
  'Repeat the rule. The third gap is 0.392. Each additional increase is smaller.',
  'The gap approaches the dashed level of 0.50. At that level, carrying 60% forward and adding 0.20 leaves the gap unchanged.'
 ],k=>timeline(seq(8,i=>.5*(1-.6**(i+1))),k===3?7:k,'Gap between paths',0,.62,[0,.25,.5],'Periods after the change',.5));
 add('11_13','Count both neighboring dates','Why is there a two in the long-run variance?',[
  'Consider one month’s contribution to the slope calculation. Its variance is one.',
  'Suppose its covariance with the previous month is 0.2. This adds one neighboring term.',
  'By stationarity the next month contributes another 0.2. If other lags contribute zero, the long-run variance is 1.4.'
 ],k=>all([['Previous',.2],['Current',1],['Next',.2]],([s,v],i)=>card(158+272*i,119,240,s,i===1||k>i/2?fmt(v):'?',i===1?ink:sea))+
 label(430,249,['Own variance · 1','Running sum · 1.2','Long-run variance · 1.4'][k])+rect(150,279,[400,480,560][k],24,sea,5,'sum'));

 add('12_04','Carry yesterday’s error forward','Which part of this month’s error was predictable?',[
  'Suppose last month’s error was 2. Each month carries 60% of the previous error forward.',
  'Before adding the new shock, this month inherits 1.2.',
  'Add an unexpected shock of −1.5. This month’s error is now −0.3, even though the inherited part is positive.',
  'With no further shock, next month inherits −0.18. The model is carrying errors forward.'
 ],k=>timeline([2,k>1?-.3:1.2,-.18],k===3?2:k?1:0,'Error by month',-1,2.4,[-1,0,1,2],'Months since the initial error'));
 add('12_06','Average two correlated errors','How much uncertainty survives averaging?',[
  'Each error has variance one. With zero covariance, the variance of their average is 0.50.',
  'Let the covariance rise to 0.50. The two cross terms add 0.25 after dividing by four. The variance of the average rises to 0.75.',
  'If the errors are identical, their covariance is one. Averaging two copies leaves the original variance unchanged.'
 ],k=>rows([['First variance',.25,ink],['Second variance',.25,ink],['Both cross terms',k*.25,warm],['Variance of mean',.5+k*.25]],1,'Contributions after dividing by four'));
 add('12_10','Reorder the same residuals','Why does the order of the residuals matter?',[
  'Start with three residuals of +1 followed by three of −1. There is one jump. Its square is four, giving a statistic of 4 divided by 6.',
  'Rearrange the same six values. There are now three jumps. The squared differences sum to 12 and the statistic is two.',
  'Alternate the signs. Five jumps give 20 divided by 6. The denominator stayed at six. A formal test also needs the model assumptions.'
 ],k=>{
  const v=[[1,1,1,-1,-1,-1],[1,1,-1,-1,1,-1],[1,-1,1,-1,1,-1]][k],x=i=>113+132*i,y=i=>160-84*i;
  const dw=sum(v.slice(1).map((z,i)=>(z-v[i])**2))/6;
  return keyline('Residuals','Durbin–Watson  '+fmt(dw))+axes(x,y,[0,1,2,3,4,5],[-1,0,1],'Time order',i=>i+1)+
   path(v.map((a,i)=>[x(i),y(a)]),sea,5,'order')+all(v,(a,i)=>dot(x(i),y(a),i&&a!==v[i-1]?warm:ink,'error'+i,10));
 });
 add('13_02','Taper the lag weights','How much weight does a distant pair of months receive?',[
  'Start with a window of one lag. The same-month term gets weight one. Adjacent months get one half.',
  'Extend the window to two lags. The weights become two thirds and one third for lags one and two.',
  'With four lags the weights are 0.8, 0.6, 0.4 and 0.2. These multiply estimated cross-products, which can have either sign. A wider window need not increase the standard error.'
 ],k=>{
  const L=[1,2,4][k],x=i=>122+126*i,y=v=>262-183*v;
  return keyline('Newey–West weights · '+L+(L===1?' lag':' lags'))+axes(x,y,[0,1,2,3,4,5],[0,.5,1],'Months between observations')+
   all(seq(6,i=>Math.max(0,1-i/(L+1))),(v,i)=>bar(x(i),y,72,v,i?sea:ink,'w'+i)+txt(x(i),y(v)-9,fmt(v),ink,20));
 });
 add('13_12','Propagate an inflation shock','What is the response four quarters after a unit shock?',[
  'Raise the shock by one unit this quarter. Keep all other external draws fixed. The immediate inflation response is 0.8.',
  'One quarter later the model carries forward 60% of 0.8, giving 0.48. One more quarter gives 0.288.',
  'Continue multiplying by 0.6. At quarter four the response is about 0.104.',
  'The known path decays smoothly. An estimate from a finite sample can move above or below that path.'
 ],k=>timeline(seq(7,i=>.8*.6**i),[0,2,4,6][k],'Inflation response per unit shock',0,.95,[0,.4,.8],'Quarters after the shock'),'Known simulation rule');
 add('13_17','Slide the forecast window','Can independent shocks produce correlated projection errors?',[
  'In this example each two-period projection error adds two future shocks. Assume independent shocks with variance one.',
  'Move the start date forward by one. Both errors contain the second shock. Each error has variance two and their covariance is one.',
  'Move the start date forward once more. There is no shared shock. The earlier dependence came from overlapping windows.'
 ],k=>overlap(k,false));
 // Panels, policy comparisons and instruments
 add('14_07','Center one unit','Which part of the two-date comparison survives demeaning?',[
  'One unit moves from input 2 and outcome 10 to input 4 and outcome 14.',
  'The unit’s averages are 3 and 12. Mark that midpoint as the new origin.',
  'Subtract the two averages. The points move to (−1, −2) and (1, 2). The slope stays at two. One unit alone cannot separate a common year effect.'
 ],k=>{
  const x=scale(-2,5,103,790),y=scale(-4,16,265,54),a=k===2?-1:2,b=k===2?-2:10;
  return keyline(k===2?'Deviations from own averages':'Input and outcome levels')+axes(x,y,[-2,-1,0,1,2,3,4,5],[-4,0,4,8,12,16],'Input · vertical axis shows outcome')+
   line(x(a),y(b),x(a+2),y(b+4),sea,5,'','slope')+dot(x(a),y(b),sea,'first',11)+dot(x(a+2),y(b+4),sea,'second',11)+
   (k?line(x(a+1),48,x(a+1),267,warm,2,'6 6','v')+line(78,y(b+2),803,y(b+2),warm,2,'6 6','h')+dot(x(a+1),y(b+2),warm,'origin'):'');
 });
 add('14_21','Construct the missing path','What would eligible employment have been without expansion?',[
  'Before expansion employment was 40% for the eligible group and 60% for the comparison group. Different starting levels are possible.',
  'Employment rose to 48% and 63%. The observed difference in changes is eight minus three, or five percentage points.',
  'Assume the same untreated change. Add three points to 40%. The dashed path ends at 43%, so the estimated effect is five percentage points under the design assumptions.',
  'Suppose eligible employment would instead have risen by six points. The implied effect falls to two points. The four observations and the measured difference in changes stay fixed.'
 ],k=>{
  const y=v=>265-(v-35)*6.6,m=k===3?46:43;
  return keyline('Eligible group','Comparison group',ink,sea)+
   all([40,50,60],v=>line(99,y(v),708,y(v))+txt(83,y(v)+7,v+'%',muted,20,'end'))+
   all([[40,48,ink],[60,63,sea]],([a,b,c],i)=>line(172,y(a),k?616:172,y(k?b:a),c,5,'','g'+i)+dot(172,y(a),c)+txt(172,y(a)-16,a+'%',c)+
    (k?dot(616,y(b),c)+txt(638,y(b)+6,b+'%',c,22,'start',700):''))+
   (k>1?line(172,y(40),616,y(m),ink,4,'8 6','missing')+dot(616,y(m),ink,'assumed',6)+
    txt(626,266,m+'% assumed',ink,21)+line(599,y(48),599,y(m),ink,3,'','diff')+label(728,162,(48-m)+' points'):'')+
   txt(172,315,'Before')+txt(616,315,'After');
 });
 add('14_25','Reweight the locations','How can two positive local comparisons turn negative overall?',[
  'In location A, eligible employment rises by three points and comparison employment by two. The difference is +1.',
  'In location B the increases are nine and six points. The difference is +3.',
  'Mix the locations differently. Location A accounts for 75% of eligible mothers but only 25% of the comparison group. The overall difference becomes −0.5 points.',
  'Give both groups the eligible mix. The difference becomes +1.5 points. A causal interpretation still requires credible untreated trends within locations.'
 ],k=>{
  const [a,b]=[[3,2],[9,6],[4.5,5],[4.5,3]][k];
  return rows([['Eligible',a,ink],['Comparison',b,sea]],10,['Location A','Location B','Different location weights','Common location weights'][k]+' · changes in percentage points')+
   label(430,321,'Difference   '+(a>b?'+':'')+fmt(a-b)+(a-b===1?' point':' points'));
 });
 add('14_45','Switch on the offer','Whose attendance changes when a training place is offered?',[
  'Imagine ten people with no defiers. Three attend either way, three attend only if offered, and four never attend.',
  'Without an offer, only the first three attend. The attendance rate is 30%.',
  'Offer the place to everyone. The three compliers join. Attendance rises to 60%.',
  'A 0.90-point average score gain divided by a 0.30 attendance increase gives three score points. Interpreting this as a complier effect also requires random assignment and exclusion.'
 ],k=>keyline('Always attend','Attend only if offered')+
 all(seq(10,i=>i),i=>{const x=79+78*i,y=(k&&i<3||k>=2&&i<6)?107:203,c=i<3?sea:i<6?warm:muted;
  return dot(x,y,c,'person'+i,28)+txt(x,y+8,i+1,'white',22,'middle',600,'personLabel'+i)})+
 line(44,153,816,153)+txt(429,66,'Attending',muted,20)+txt(429,259,k?'Not attending':'Ten potential participants',muted,20)+
 label(430,315,['Group membership','No offer · 3 attend','Offer · 6 attend','3 additional participants'][k]));
 add('14_49','Allow a direct tax channel','How sensitive is the price elasticity to exclusion?',[
  'Start with no direct tax effect. Divide the controlled reduced form by the first stage to obtain the estimated price elasticity.',
  'Assume a direct increase of 0.005 log-quantity units per real cent. Subtract it before dividing. The implied price response becomes more negative.',
  'Try the opposite direct effect. The elasticity is now less negative. The direct effect is an assumption in each scenario. The regressions have stayed fixed.'
 ],k=>{
  const {first,reduced}=data.datasets.iv_controlled[0],g=[0,.005,-.005][k],b=(reduced-g)/first,x=scale(-1.5,-.75,85,775);
  return card(150,67,268,'Direct channel',fmt(g,3),warm)+card(430,67,268,'Adjusted numerator',fmt(reduced-g,5),ink)+card(710,67,268,'First stage',fmt(first,5),ink)+
   label(430,165,'Implied elasticity   '+fmt(b,3),sea)+line(85,235,775,235,ink)+
   all([-1.5,-1.25,-1,-.75],v=>txt(x(v),271,fmt(v)))+line(x(reduced/first),193,x(reduced/first),244,warm,3,'6 5')+
   dot(x(b),235,sea,'beta',13)+txt(430,321,'Dashed mark shows the estimate under exclusion.',muted,20);
 },'Stata estimates · assumed direct channel');
 // Binary outcomes
 const logistic=z=>1/(1+Math.exp(-z));
 function probability(k,tangent){
  const x=scale(-5,5,90,788),y=scale(0,1,261,61),t=(tangent?[-3,0,3]:[-4,-1,0,2,4])[k],p=logistic(t),b=p*(1-p);
  return keyline('Logit probability  '+fmt(100*p,1)+'%',tangent?'Local slope  '+fmt(b,3):'Index  '+fmt(t))+
   axes(x,y,[-4,-2,0,2,4],[0,.25,.5,.75,1],tangent?'Input · here the index equals the input':'Index',fmt,v=>100*v+'%')+curve(x,y,-5,5,logistic)+
   line(x(t),y(0),x(t),y(p),warm,3,'6 5','v')+line(x(-5),y(p),x(t),y(p),warm,3,'6 5','h')+
   (tangent?line(x(t-.9),y(p-.9*b),x(t+.9),y(p+.9*b),warm,5,'','tangent'):'')+dot(x(t),y(p),ink,'here',10);
 }
 add('15_03','Turn an index into a probability','What keeps a logit prediction between zero and one?',[
  'A very negative index gives a small positive probability. Here it is about 1.8%.',
  'Raise the index to −1. Follow the vertical guide to the curve, then read the probability on the left.',
  'At zero the logit probability is exactly one half.',
  'At two the probability is about 88%. The curve is already flattening.',
  'At four it is about 98.2%. The curve approaches one without reaching it at any finite index.'
 ],k=>probability(k,false));
 add('15_07','Fit three binary decisions','Which common probability best supports two events and one non-event?',[
  'Assume independent decisions with the same event probability. At 0.2 the observed sequence has probability \\(0.2\\times0.2\\times0.8=0.032\\).',
  'Try 0.5. The two events are now better supported and the product rises to 0.125.',
  'At two thirds the product reaches its maximum. In this constant-probability model, the fitted value is the observed event share.',
  'At 0.9 the non-event has probability only 0.1. Its small contribution pulls the product down again.'
 ],k=>{
  const x=scale(0,1,94,785),y=scale(0,.17,262,54),f=p=>p*p*(1-p),p=[.2,.5,2/3,.9][k];
  return keyline('Event probability  '+fmt(p,3),'Likelihood  '+fmt(f(p),3))+
   axes(x,y,[0,.2,.4,.6,.8,1],[0,.05,.1,.15],'Proposed event probability · vertical axis shows likelihood')+
   curve(x,y,0,1,f)+line(x(p),y(0),x(p),y(f(p)),warm,4,'6 6','v')+dot(x(p),y(f(p)),warm,'peak',11);
 });
 add('15_10','Compare local slopes','Does the same small input change matter equally everywhere?',[
  'On the left tail the probability is low. The tangent rises by about 0.045 probability units per unit of input locally.',
  'At the center the local slope reaches 0.25. This is where the logit curve is steepest.',
  'The right tail is flat again. These are local rates. For a binary switch, predict at each endpoint and subtract.'
 ],k=>probability(k,true));
 add('15_14','Expose the accuracy trap','Can a rule be 95% accurate and miss every denial?',[
  'Suppose five of 100 applications are denied. Each circle is one application. The five orange circles show the actual denials.',
  'Predict approval for everyone. The rule gets 95 approvals right but misses all five denials.',
  'Suppose a new rule flags ten cases, including four denials. It finds four out of five at the cost of six false alarms. Accuracy falls to 93%. Which mistakes cost more?'
 ],k=>all(seq(100,i=>i),i=>{const x=45+40*(i%20),y=83+41*Math.floor(i/20),flag=k===2&&(i<4||i>=5&&i<11);
  return (flag?rect(x-19,y-19,38,38,ink,6):'')+dot(x,y,i<5?warm:sea,'app'+i,14)})+
 keyline('Actual approvals','Actual denials')+label(430,311,['100 applications','0 denials found · 95 correct','Boxed predictions · 4 denials found · 93 correct'][k]));

 // Animate matched marks in data coordinates. Only new objects are traced.
 // A rapid second click always lands on the requested frame.
 // A tangent must stay on its curve during motion. Sample the actual
 // function throughout the transition rather than joining endpoints.
 function alongCurve(el,origin,attribute){
  const mark=el.dataset.mark;
  if(!['tangent','touch','peak','here','v','h','ridge','lasso'].includes(mark))return;
  let X,Y,F,D,span;
  switch(key+'_'+(data.lessons[key].slides[(selected??slide)-1]?.sourceNumber??selected??slide)){
   case '07_10':
    X=scale(0,30,89,795);Y=scale(490,600,266,52);F=t=>500+8*t-.2*t*t;D=t=>8-.4*t;span=4;break;
   case '07_41':
    X=scale(0,1.6,91,783);Y=scale(-.03,.85,269,54);F=t=>mark==='ridge'?.8/(1+t):Math.max(0,.8-t);break;
   case '15_7':
    X=scale(0,1,94,785);Y=scale(0,.17,262,54);F=t=>t*t*(1-t);break;
   case '15_3':case '15_10':
    X=scale(-5,5,90,788);Y=scale(0,1,261,61);F=logistic;D=t=>F(t)*(1-F(t));span=.9;break;
   default:return;
  }
  if(!['cy','y1','y2'].includes(attribute)||(mark==='v'&&attribute==='y1'))return;
  const tangent=mark==='tangent',xattr=tangent?'x1':attribute==='cy'?'cx':'x2';
  const t=node=>(Number(node.getAttribute(xattr))-X(0))/(X(1)-X(0))+(tangent?span:0);
  const a=t(origin),b=t(el);
  return seq(33,i=>{
   const z=a+(b-a)*i/32;
   return Y(F(z)+(tangent?D(z)*span*(attribute==='y1'?-1:1):0));
  }).join(';');
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function animate(svg,before){
  const old=new Map([...before.querySelectorAll('[data-mark]')].map(el=>[el.dataset.mark,el]));
  before.querySelectorAll('animate,animateMotion').forEach(node=>node.remove());
  const prior=new Set([...before.children].map(el=>el.outerHTML));
  for(const el of [...svg.children]){
   if(el.hasAttribute('data-travel')){
    if(!reduced.matches){
     const motion=document.createElementNS(svg.namespaceURI,'animateMotion');
     motion.setAttribute('path',el.dataset.travel);motion.setAttribute('dur','1.25s');
     el.append(motion);motion.addEventListener('endEvent',()=>el.remove(),{once:true});motion.beginElement();
    }else el.remove();
    continue;
   }
   if(reduced.matches||prior.has(el.outerHTML))continue;
   const origin=old.get(el.dataset.mark);
   if(origin){
    for(const attr of ['x','y','x1','y1','x2','y2','width','height','cx','cy','points','fill','stroke']){
     const a=origin.getAttribute(attr),b=el.getAttribute(attr);
     if(a===null||b===null)continue;
     const values=alongCurve(el,origin,attr);
     if(a===b&&!values)continue;
     const tween=document.createElementNS(svg.namespaceURI,'animate');
     const mode=values?{values}:['07_10','07_41','15_3','15_7','15_10'].includes(key+'_'+(data.lessons[key].slides[(selected??slide)-1]?.sourceNumber??selected??slide))?{from:a,to:b}:
       {from:a,to:b,calcMode:'spline',keyTimes:'0;1',keySplines:'0.32 0 0.18 1'};
     for(const [n,v] of Object.entries({attributeName:attr,dur:'.58s',...mode}))tween.setAttribute(n,v);
     el.append(tween);tween.beginElement();
    }
   }else if(el.matches('line,polyline')&&!el.hasAttribute('stroke-dasharray')){
    const length=el.getTotalLength();
    if(length>0)el.animate([{strokeDasharray:String(length),strokeDashoffset:String(length)},{strokeDasharray:String(length),strokeDashoffset:'0'}],{duration:580,easing:'ease-out'});
   }else el.animate([{opacity:0},{opacity:1}],{duration:420,easing:'ease-in-out'});
  }
 }
 const route=document.querySelector('.lesson-route'),buttons=document.createElement('span');
 buttons.className='motion-launch';
 buttons.innerHTML='<button type="button" id="motion-here" title="Show this animation (V)">Animate slide</button><button type="button" id="motion-list" title="All animations in this lecture">Animations ('+scenes.size+')</button>';
 route.append(buttons);
 const dialog=document.createElement('dialog');
 dialog.id='motion-dialog';dialog.setAttribute('aria-labelledby','motion-title');
 dialog.innerHTML='<div class="motion-head"><span id="motion-location"></span><button id="motion-menu">All animations</button><button id="motion-close">Back to slide</button></div>'+
  '<h2 id="motion-title"></h2><div id="motion-choices"></div>'+
  '<div id="motion-body"><button id="motion-stage" type="button" aria-describedby="motion-caption"></button>'+
  '<div id="motion-caption" role="status" aria-atomic="true"></div>'+
  '<div class="motion-nav"><button id="motion-reset">Restart</button><button id="motion-auto" aria-pressed="false">Play steps</button><button id="motion-listen" aria-pressed="false" title="Play this passage of the lecture with automatic steps">Listen</button><span id="motion-count"></span><button id="motion-prev">← Back</button><button id="motion-next">Next →</button></div></div>';
 document.body.append(dialog);
 const get=name=>dialog.querySelector('#motion-'+name);
 const here=buttons.firstElementChild,list=buttons.lastElementChild,stage=get('stage'),choices=get('choices');
 let slide=1,selected=null,currentFrame=0,clock=0;
 const active=()=>scenes.get(selected);
 const last=()=>active().frames.length-1;
 const stamp=()=>{try{history.replaceState(null,'',location.pathname+location.search+(dialog.open&&selected?'#animate':''))}catch{}};
 function stop(){
  clearTimeout(clock);clock=0;get('auto').textContent='Play steps';get('auto').setAttribute('aria-pressed','false');
 }
 function refresh(n){
  dismiss();suppressed=false;slide=n;
  here.hidden=!scenes.has(slide);
  if(!here.hidden)here.title=scenes.get(slide).title+' (V)';
  list.textContent=here.hidden?'Animations ('+scenes.size+')':'All animations';
  list.setAttribute('aria-label','All '+scenes.size+' animations for lecture '+Number(key));
  if(dialog.open&&selected!==slide)dialog.close();
 }
 function frame(n,first=false){
  const scene=active();
  currentFrame=Math.max(0,Math.min(last(),n));
  const done=currentFrame===last();
  const before=stage.querySelector('svg');
  stage.innerHTML='<svg viewBox="0 0 860 346" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+scene.draw(currentFrame)+'</svg>';
  animate(stage.firstElementChild,first?document.createElement('div'):before);
  get('caption').textContent=scene.frames[currentFrame];typeset(get('caption'));
  get('count').textContent='Step '+(currentFrame+1)+' of '+scene.frames.length;
  get('prev').disabled=currentFrame===0;
  get('next').disabled=done;
  get('reset').disabled=currentFrame===0;
  stage.setAttribute('aria-label',done?'Final step. Use Restart to begin again.':'Show next step');
  stage.setAttribute('aria-disabled',String(done));
  stage.title=done?'Last step · Back to review or Restart to begin again':'Click to advance · Arrow keys move back and forward';
  if(done)stop();
 }
 function manual(n){
  stopVoice();stop();
  if(n!==currentFrame&&n>=0&&n<=last())frame(n);
  if(!dialog.contains(document.activeElement)||document.activeElement.disabled)stage.focus({preventScroll:true});
 }
 function show(n){
  stopVoice();stop();pause();dismiss();selected=n;
  if(n&&slide!==n)goTo(n-1,false);
  get('listen').hidden=!n||!timing()||!document.querySelector('#voice-enabled').checked;
  get('listen').textContent='Listen';
  get('menu').hidden=!n;choices.hidden=!!n;get('body').hidden=!n;
  get('location').textContent='Lecture '+Number(key)+(n?'  /  Slide '+pageFor(n)+'  ·  '+active().source:'  /  Animations');
  get('title').textContent=n?active().question:'Choose a slide to animate';
  if(!dialog.open)dialog.showModal();
  if(n){frame(0,true);stage.focus({preventScroll:true})}
  else (choices.querySelector('[data-slide="'+slide+'"]')||choices.firstElementChild).focus({preventScroll:true});
  dialog.scrollTop=0;stamp();
 }
 for(const [n,scene] of scenes){
  const b=document.createElement('button');b.type='button';b.dataset.slide=n;
  b.innerHTML='<span>Slide '+pageFor(n)+'</span><strong>'+esc(scene.title)+'</strong><span>'+scene.frames.length+' steps →</span>';
  b.onclick=()=>show(n);choices.append(b);
 }
 const open=()=>show(scenes.has(slide)?slide:null);
 here.onclick=open;get('menu').onclick=list.onclick=()=>show(null);
 // The browser fires close asynchronously. Stop the audio before
 // changing dialog.open so a final frame cannot reopen the inline panel.
 function leave(){stopVoice();stop();dismiss()}
 get('close').onclick=()=>{leave();dialog.close()};
 dialog.addEventListener('cancel',leave);
 get('prev').onclick=()=>manual(currentFrame-1);
 get('reset').onclick=()=>manual(0);
 get('next').onclick=()=>manual(currentFrame+1);
 stage.onclick=()=>manual(currentFrame+1);
 function schedule(){
  const ms=Math.max(4600,active().frames[currentFrame].split(/\s+/).length*370);
  clock=setTimeout(()=>{frame(currentFrame+1);if(currentFrame<last())schedule()},ms);
 }
 get('auto').onclick=()=>{
  stopVoice();
  if(clock){stop();return}
  if(currentFrame===last())frame(0);
  get('auto').textContent='Pause';get('auto').setAttribute('aria-pressed','true');schedule();
 };
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 dialog.addEventListener('close',()=>{if(dialog.open)return;leave();selected=null;stage.replaceChildren();stamp();document.querySelector('#slide-title').focus({preventScroll:true})});
 dialog.onkeydown=ev=>{
  if(!selected||ev.ctrlKey||ev.altKey||ev.metaKey)return;
  const forward=['ArrowRight','ArrowDown','PageDown'].includes(ev.key);
  const backward=['ArrowLeft','ArrowUp','PageUp'].includes(ev.key);
  if(!forward&&!backward&&!['Home','End'].includes(ev.key))return;
  ev.preventDefault();ev.stopPropagation();
  if(ev.repeat)return;
  manual(forward?currentFrame+1:backward?currentFrame-1:ev.key==='Home'?0:last());
 };
 document.addEventListener('keydown',ev=>{
  if(ev.key.toLowerCase()==='v'&&!ev.repeat&&!ev.ctrlKey&&!ev.altKey&&!ev.metaKey&&!document.querySelector('dialog[open]')&&!ev.target.closest('input,select,textarea,[contenteditable]')){
   ev.preventDefault();open();
  }
 });
 // A single lecture recording drives the inline view and the large view.
 // Silent classroom playback retains its own timing and never starts speech.
 const timelineForSlide=data.lessons[key].motion||{};
 const timing=()=>timelineForSlide[slide];
 const viewport=document.querySelector('#slide-viewport');
 const panel=document.createElement('section');
 panel.id='motion-study';panel.hidden=true;
 panel.setAttribute('aria-labelledby','study-question');
 panel.innerHTML='<div class="study-toolbar"><span id="study-status"></span><button type="button" id="study-show" title="Keep the slide visible until the next slide">Show slide</button></div>'+
  '<h2 id="study-question"></h2><div id="study-graphic"></div><div id="study-note"></div>';
 viewport.prepend(panel);
 const graphic=panel.querySelector('#study-graphic'),status=panel.querySelector('#study-status');
 const follow=document.querySelector('#motion-follow');
 let enabled=false,suppressed=false,inlineStep=-1,savedScroll=0;
 let listening=false,resume=null,firstSpokenFrame=0;
 const visible=()=>!panel.hidden;
 function hidePanel(){
  if(panel.hidden)return;
  panel.hidden=true;viewport.classList.remove('showing-motion');
  inlineStep=-1;graphic.replaceChildren();fitSlide();
  viewport.scrollTop=savedScroll;
 }
 function dismiss(){enabled=false;hidePanel()}
 panel.querySelector('#study-show').onclick=()=>{
  suppressed=true;dismiss();
  document.querySelector('#slide-title').focus({preventScroll:true});
 };
 follow.onchange=()=>{
  suppressed=false;
  if(follow.checked){enabled=true;resync()}else dismiss();
 };
 function paused(){
  if(!listening)return;
  listening=false;resume=time();
  get('listen').textContent='Resume';get('listen').setAttribute('aria-pressed','false');
 }
 function stopVoice(){
  if(listening)pause();
  resume=null;
  get('listen').textContent='Listen';get('listen').setAttribute('aria-pressed','false');
 }
 get('listen').onclick=()=>{
  if(listening){pause();return}
  stop();
  const segment=timing();
  if(resume===null)firstSpokenFrame=currentFrame;
  const t=resume??segment.listen[currentFrame];
  resume=null;listening=true;
  get('listen').setAttribute('aria-pressed','true');get('listen').textContent='Pause voice';
  listen(Math.max(0,t));
 };
 function paintInline(n,transition){
  if(n===inlineStep)return;
  const scene=scenes.get(slide);
  if(!scene||!scene.frames[n])return;
  const entering=panel.hidden;
  if(entering){
   savedScroll=viewport.scrollTop;viewport.scrollTo(0,0);
   panel.querySelector('#study-question').textContent=scene.question;
   panel.hidden=false;viewport.classList.add('showing-motion');
  }
  const before=graphic.firstElementChild;
  graphic.innerHTML='<svg viewBox="0 0 860 346" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+scene.draw(n)+'</svg>';
  if(transition)animate(graphic.firstElementChild,before||document.createElement('div'));
  else graphic.querySelector('[data-travel]')?.remove();
  const note=panel.querySelector('#study-note');
  note.textContent=scene.frames[n];typeset(note);
  status.textContent='Step '+(n+1)+' of '+scene.frames.length+'  ·  '+scene.source;
  panel.dataset.frame=String(n+1);
  inlineStep=n;
  if(entering){
   const box=panel.getBoundingClientRect();
   const dock=document.querySelector('.lesson-player').getBoundingClientRect();
   if(((box.bottom>dock.top+1||innerWidth<=720)&&box.top>4)||box.top< -4)panel.scrollIntoView({block:'start',behavior:'instant'});
  }
 }
 function sync(t,playing,voice,transition){
  const segment=timing();
  if(!segment||!voice)return false;
  const n=segment.steps.findLastIndex(onset=>t+.01>=onset);
  if(dialog.open){
   if(!listening)return false;
   if(t>=segment.end-.025){
    stopVoice();get('listen').textContent='Replay';firstSpokenFrame=0;resume=segment.steps[0];
    return true;
   }
   const activeStep=Math.max(firstSpokenFrame,n);
   if(activeStep!==currentFrame)frame(activeStep);
   return false;
  }
  if(listening){leave();return true}
  if(playing)enabled=true;
  if(enabled&&!suppressed&&follow.checked&&n>=0&&t<segment.end-.025){
   paintInline(n,transition);
  }else hidePanel();
  return false;
 }
 function nextCue(){
  if(!visible())return false;
  const clip=timing();
  if(inlineStep<clip.steps.length-1)seek(clip.steps[inlineStep+1]);
  else{suppressed=true;dismiss()}
  return true;
 }
 return {open,refresh,sync,paused,visible,dismiss,nextCue,scrub(){enabled=true}};

}
