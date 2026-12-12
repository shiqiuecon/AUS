'use strict';
window.WorkViews=(()=>{
  const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const initials=s=>s.trim().split(/\s+/).map(w=>Array.from(w)[0]).slice(0,2).join('').toUpperCase();
  const hue=name=>['blue','lilac','sand'][name.trim().toUpperCase().charCodeAt(0)%3];
  const time=t=>new Date(t).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
  const date=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
  const glyphs={
    lock:'M6 10h12a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1 M8 10V7a4 4 0 0 1 8 0v3',
    qr:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h3v3h4v4 M14 20v1 M21 14v.1',
    search:'M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0 M15 15l6 6',
    brief:'M5 2h9l5 5v15H5z M13 2v6h6 M8 12h8 M8 16h6',
    tasks:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2Z M7 12l3.5 3.5L17 8',
    logout:'M10 4H4v16h6 M8 12h13m-5-5 5 5-5 5',
    chat:'M21 11c0 5-4 8-9 8-1 0-2 0-3-.3L4 21l1.4-4.5A7.3 7.3 0 0 1 3 11c0-4.5 4-8 9-8s9 3.5 9 8Z',
    analysis:'M3 14h3v7H3z M10.5 8h3v13h-3z M18 3h3v18h-3z',
    files:'M3 5h6l2.5 3H21q1 0 1 1v10q0 1-1 1H3q-1 0-1-1V6q0-1 1-1Z',
    users:'M15 20v-1.5c0-2.6-2.6-4.5-6.5-4.5S2 16 2 18.5V20 M12.5 7.5a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M16 4a3.6 3.6 0 0 1 0 7 M17 14.2c3.5.6 5 2.1 5 4.5V20',
    arrow:'M3 12h18m-7-7 7 7-7 7', send:'m2.5 3 19 9-19 9L6 12 2.5 3Z M6 12h15',
    menu:'M3 5h18 M3 12h18 M3 19h18', close:'M5 5l14 14M5 19 19 5',check:'M4 12l5 5L20 6',
    copy:'M8 8h12v13H8zM4 16V3h11', back:'M20 12H4m7-7-7 7 7 7'
  };
  const icon=k=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" fill="none"><path d="${glyphs[k]}"/></svg>`;
  const button=(a,label,cls='quiet',attrs='')=>`<button type="button" class="${cls}" data-act="${a}" ${attrs}>${label}</button>`;
  const identity=subtitle=>`<div class="identity"><b class="brand" aria-hidden="true">M</b><div><strong>Mizan Market</strong><span>${esc(subtitle)}</span></div></div>`;
  const sectionInput=code=>`<label>Section code<input required name="code" minlength="8" value="${esc(code)}" maxlength="8" autocapitalize="characters" spellcheck="false" autocomplete="off"></label>`;
  const studentInput=`<label>Student ID<input name="student" required minlength="3" maxlength="24" autocomplete="username" spellcheck="false" pattern="[A-Za-z0-9\\-]{3,24}"></label>`;
  function secretInput(name, label, max) {
    return `<div><label for="secret">${label}</label><div class="secret">
      <input id="secret" name="${name}" type="password" required maxlength="${max}" spellcheck="false" autocomplete="current-password">
      ${button('reveal','Show','text','aria-controls="secret" aria-pressed="false"')}</div></div>`;
  }
  function entry(mode,code,info){
    const signin=mode==='login',host=mode==='instructor',join=mode==='join';
    const switcher=`<div class="switch">${button('login','Return to work',signin?'on':'','aria-pressed="'+signin+'"')+
      button('join','Join a team',join?'on':'','aria-pressed="'+join+'"')}</div>`;
    let form;
    if(host)form=`<h1>Instructor sign-in</h1>${secretInput('passcode','Instructor passcode',128)}<button class="primary">Open sections</button><a class="text" href="./recover.html">Forgot passcode?</a>`;
    else if(signin)form=`<h1>Welcome back</h1>${sectionInput(code)}${studentInput}${secretInput('key','Private return code',32)}<button class="primary">Resume work</button><p class="muted">Lost your return code? Your instructor can replace it without changing your work.</p>`;
    else if(!info)form=`<h1>Join a team</h1>${sectionInput(code)}<button class="primary">Find my section</button>`;
    else if(info.admission==='closed')form=`<h1>${esc(info.label)}</h1><p>Check-in is closed. Existing members can still return to their work.</p>${button('login','Return to work','primary')}`;
    else{
      const observer=info.admission==='observe';
      const seats=info.teams.map((n,i)=>observer&&!n?'':`<label class="seat"><input type="radio" name="team" value="${i+1}" required ${!observer&&n>=6?'disabled':''}><span>Team ${i+1}<small>${!observer&&n>=6?'Full':n+' of 6'}</small></span></label>`).join('');
      const available=info.teams.some(n=>observer?n>0:n<6);
      form=`<div class="headpair"><h1>${esc(info.label)}</h1>${button('change','Change section','text')}</div><label>Full name<input required name="name" autocomplete="name" minlength="2" maxlength="60"></label>${studentInput}<fieldset><legend>${observer?'Choose a team to observe':'Choose a team'}</legend><div class="seats">${seats}</div></fieldset>
        ${available?'':`<p class="muted">${observer?'Waiting for the first team to join.':'All teams are full. Ask your instructor about observing.'}</p>${button('refresh-teams','Refresh teams','outline')}`}
        <button class="primary" ${!available?'disabled':''}>${observer?'Join as observer':'Join team'}</button><small>${observer?'You can read the team’s work. Only team members can post or submit.':'Your teammates see your name and role. Only your instructor sees your ID.'}</small>`;
    }
    return `<main class="entry">${identity(host?'Instructor access':'Semester project')}${host?'':switcher}<form id="entry" data-mode="${join&&!info?'lookup':mode}">${form}<p role="alert" class="error"></p></form>${button(host?'login':'instructor',host?'Student sign-in':'Instructor sign-in','text')}</main>`;
  }
  function side(v,view){
    const m=v.me, active=!['overview','progress'].includes(view);
    let group='';
    const links=v.days.map(({group:g,title},i)=>{
      let titlebar='';
      if(g!==group){group=g;titlebar=`<h2>${esc(group)}</h2>`;}
      const selected=active&&i+1===v.day;
      const marker = i + 1 > v.section.day ? icon('lock') : i + 1 < v.section.day || v.section.phase==='review' ? icon('check') : '<i class="current-dot"></i>';
      return titlebar+button('day',marker+'<span>'+esc(title)+'</span>','row'+(selected?' active':''),`data-day="${i+1}" ${i+1>v.section.day?'disabled title="Opens later"':''} ${selected?'aria-current="page"':''}`);
    }).join('');
    return `<button class="veil" tabindex="-1" aria-label="Close menu" data-act="menu"></button><aside id="rail">
      ${identity('Operations · Team '+m.team)}<nav aria-label="Project">
      ${button('overview',icon('brief')+'Project brief',view==='overview'?'active':'')+button('progress',icon('tasks')+'My work',view==='progress'?'active':'')}
      ${links}</nav><footer><b class="avatar ${hue(m.name)}">${esc(initials(m.name))}</b><div><strong>${esc(m.name)}</strong><span>${esc(m.role)}</span></div>${button('logout',icon('logout'),'icon','aria-label="Sign out" title="Sign out"')}</footer></aside>`;
  }
  function top(v,view){
    const special={overview:'Project brief',progress:'My work'}[view];
    const tabs=[['discussion','chat','Discussion'],['analysis','analysis','My analysis'],['file','files','Case file']];
    return `<header class="top"><div class="headpair"><div class="title">${button('menu',icon('menu'),'icon mobile','aria-label="Project menu" aria-controls="rail" aria-expanded="false"')}<h1>${esc(special||v.task.title)}</h1></div>${button('team',icon('users')+'Team '+v.me.team,'outline team','aria-haspopup="dialog"')}</div>
     ${special?'':`<nav class="tabs" aria-label="Workspace">${tabs.map(([key,g,label])=>button(key,icon(g)+label,view===key?'selected':'',view===key?'aria-current="page"':'')).join('')}</nav>`}</header>`;
  }
  function chart(task,rate){
    const data=task.facts.map(([zone,late,n])=>[zone,rate?100*late/n:late]);
    const max=Math.max(...data.map(row=>row[1]));
    return `<div class="headpair"><h2>${esc(task.report)}</h2><div class="switch" aria-label="Chart measure">${['Count','Rate'].map((name,i)=>button('chart',name,rate===!!i?'on':'',`data-rate="${i}" aria-pressed="${rate===!!i}"`)).join('')}</div></div>
      <div class="bars" aria-label="${rate?'Late orders as a percentage of zone orders':'Number of late orders'}">${data.map(([name,x])=>`<div class="barrow"><span>${esc(name)}</span><div class="bar"><svg width="${100*x/max}%" height="100%" aria-hidden="true"><rect width="100%" height="100%" fill="currentColor"/></svg><b>${Number(x.toFixed(2))}${rate?'%':''}</b></div></div>`).join('')}</div><small>${esc(task.caption)}</small>`;
  }
  function exhibit(v,rate,table=false){
    const t=v.task;
    if(v.day===1&&!table)return `<section class="report graph">${chart(t,rate)}</section>`;
    const body=v.day===1?`<table><thead><tr><th>Zone</th><th>Late</th><th>Orders</th></tr></thead><tbody>${t.facts.map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:
      `<dl>${t.facts.map(([k,x])=>`<div><dt>${esc(k)}</dt><dd>${esc(x)}</dd></div>`).join('')}</dl>`;
    return `<section class="report"><h2>${esc(t.report)}</h2>${body}<small>${esc(t.caption)}</small></section>`;
  }
  const mine=v=>v.work.find(w=>w.day===v.day);
  const past=v=>v.day<v.section.day||v.section.phase==='review';
  const writable=v=>!v.me.observer&&v.day===v.section.day&&v.section.phase==='open';
  const cta=v=>v.me.observer?'View the assignment':past(v)?'Review my analysis':mine(v)?.ready?'View my analysis':mine(v)?'Resume my analysis':'Open my analysis';
  function post(p,more=''){
    return `<article class="post"><b class="avatar ${p.owner?'owner':p.mine?'self':hue(p.name)}">${esc(initials(p.name))}</b>
      <div><div class="by"><strong>${esc(p.name)}</strong><span>${esc(p.role)}${p.posted?" · "+time(p.posted):""}</span></div>
      <p>${esc(p.body)}</p>${more}</div></article>`;
  }
  const conversation=v=>v.posts.map(p=>post(p)).join('');
  function discussion(v,rate){
    const prompt={owner:true,name:'Mariam',role:'Owner',body:v.task.brief,posted:v.day===v.section.day?v.section.opened:null};
    const attachment=exhibit(v,rate)+`<div class="mobile-task${v.day===1?'':' before-report'}">${taskSummary(v)}</div>`;
    return `<div class="scroll stream" tabindex="-1">${post(prompt,attachment)}<div id="messages">${conversation(v)}</div></div>
      ${writable(v)?`<form id="message"><textarea rows="1" name="body" aria-label="Message Team ${v.me.team}" placeholder="Message Team ${v.me.team}" maxlength="700" required></textarea><button class="primary" aria-label="Send message">${icon('send')}</button></form>`:''}`;
  }
  function file(v,rate){
    return `<div class="scroll"><div class="reading"><h2>Case background</h2><p>${esc(v.task.detail)}</p>
      ${exhibit(v,rate,true)}<h3>For the team meeting</h3><p>${esc(v.task.discuss)}</p>
      ${button('analysis',cta(v),'primary')}</div></div>`;
  }
  function complete(question, value) {
    if (question.options) return question.options.some((_,j) => String(j) === value);
    return /^[-+−]?(?:[0-9]+(?:[.][0-9]*)?|[.][0-9]+)$/.test(value.trim());
  }
  function firstIncomplete(questions, answers) {
    return questions.findIndex((question,i) => !complete(question,answers[i]));
  }
  function answerCount(questions, answers) {
    return questions.filter((question,i) => complete(question,answers[i])).length;
  }
  function question(q,i,w,enabled,final){
    const value=w.answers[i]??'',answer=q.options?q.options[Number(q.answer)]:q.answer;
    const output=q.options?q.options.map((opt,j)=>`<label class="option"><input type="radio" name="a${i}" value="${j}" ${String(j)===value?'checked':''}><span>${esc(opt)}</span></label>`).join(''):
      `<div class="numeric"><input aria-label="Answer ${i+1}" type="text" name="a${i}" inputmode="decimal" maxlength="24" value="${esc(value)}" autocomplete="off">${enabled?button('sign','±','outline',`data-index="${i}" aria-label="Change sign for answer ${i+1}"`):''}<span>${esc(q.unit)}</span></div>`;
    const result=q.why?`<div class="solution"><strong>${value===''?'Unanswered':w.correct?.[i]?'Correct':'Check your answer'}</strong> · ${esc(answer)}<p>${esc(q.why)}</p></div>`:'';
    return `<fieldset ${enabled?'':'disabled'}><legend>${final?'Your board vote ·':i+1+'.'} ${esc(q.prompt)}</legend>${output}${result}</fieldset>`;
  }
  function voteResults(v){
    if(!v.poll)return '';
    const total=v.poll.reduce((a,t)=>a+t.votes,0);
    const labels=['Sign the original offer','Accept the split offer','Negotiate or walk away','Decline on savings evidence'];
    const results=labels.map((label,i)=>{
      const count=v.poll.find(t=>Number(t.vote)===i)?.votes||0;
      return `<div class="ballot"><span>${label}</span><b>${count}</b><progress aria-label="${label}" max="${total||1}" value="${count}"></progress></div>`;
    }).join('');
    return `<section class="report"><h2>Team vote</h2><p>${total} ${total===1?'vote':'votes'} recorded</p>${results}</section>`;
  }
  function analysis(v,draft){
    const enabled=writable(v);
    const answered = answerCount(v.task.questions, draft.answers);
    return `<div class="scroll analysis-scroll"><div class="reading"><h2>${esc(v.me.role)}</h2>
      <p>${esc(v.me.job)}</p><details class="file"><summary>${icon('files')}${esc(v.task.report)}</summary>${exhibit(v,false,true)}<p>${esc(v.task.detail)}</p></details>
      ${enabled?'<p class="muted">Answers save automatically. You can edit them until review opens.</p>':''}
      <form id="work">${v.task.questions.map((q,i)=>question(q,i,draft,enabled,v.day===10&&i===2)).join('')}
       ${!v.me.observer?`<label>${v.day===10?'Note for Mariam':'Working notes'}<textarea name="note" placeholder="Write your reasoning here" maxlength="800" rows="3" ${enabled?'':'readonly'}>${esc(draft.note)}</textarea></label>
       <small>Only you and the instructor can see these notes. Post a summary in Discussion for your team.</small>`:''}
      </form>${voteResults(v)}
      <h3>For discussion</h3><p>${esc(v.task.discuss)}</p>${button('discussion','Back to discussion','outline')}</div></div>
      ${enabled?`<div class="save-bar">
        <p role="alert" id="work-error" class="error"></p>
        <div class="save-meta"><strong id="answered">${answered} of ${draft.answers.length} answered</strong>
          <span id="save-status" role="status">${draft.ready?'Ready · saved':draft.revision?'Saved':'Autosave on'}</span></div>
        <div class="actions">${button('save','Save now','outline')}<button class="primary" form="work" id="ready">${draft.ready?'Ready to review':'Mark ready'}</button></div>
      </div>`:''}`;
  }
  function overview(v){
    return `<div class="scroll"><div class="reading"><h2>Should we buy dispatch software?</h2><p>You work for Mizan Market, an online grocer. Mariam, the owner, needs your advice on a contract before the next sales campaign. Shoppers want reliable delivery. The vendor says its software will save staff time and get more orders out on schedule.</p>
      <h3>Your assignment</h3><p>Start with the dispatch log. Find the problem, check how the trial was run and build a financial case. At the board meeting, vote on what Mariam should do.</p>
      <h3>Team ${v.me.team} · ${esc(v.me.role)}</h3><p>${esc(v.me.duty)}</p>
      <p>Open each report in Case file. Save your own answers in My analysis and discuss the business implications with your team. When your instructor releases feedback you can revisit earlier decisions in My work.</p>
      ${button('current','Open current assignment','primary')}<p class="muted">${esc(v.section.label)} · ${esc(v.section.code)} · Available through ${date(v.section.expires)}. This is a fictional business simulation.</p></div></div>`;
  }
  function progress(v){
    return `<div class="scroll"><div class="reading"><h2>${esc(v.section.label)}</h2><p>Section ${esc(v.section.code)} · ${esc(v.me.role)} · Team ${v.me.team}</p>
    ${v.days.map((d,i)=>{
      const w=v.work.find(w=>w.day===i+1),later=i+1>v.section.day;
      const status=later?'Upcoming':v.me.observer?'Read only':w?.correct?w.correct.filter(Boolean).length+' of 3 correct':i+1<v.section.day||v.section.phase==='review'?'Closed':w?.ready?'Ready':w?'Resume':'Open';
      return button('workday',`<span><strong>${esc(d.title)}</strong><small>${esc(d.topic)}</small></span><b>${status}</b>`,'history',`data-day="${i+1}" ${later?'disabled':''}`);
    }).join('')}</div></div>`;
  }
  function taskSummary(v) {
    const label = v.me.observer ? 'Observer' : 'Your task · ' + v.me.role;
    return `<section class="personal"><h2>${esc(label)}</h2><p>${esc(v.me.job)}</p>
      ${button('analysis',cta(v),'primary')}</section>`;
  }

  function teamList(v, expanded) {
    return v.team.map(person => {
      const state = person.status === 'Ready' ? 'ready' : person.status === 'Working' ? 'working' : '';
      return `<div class="member">
        <b class="avatar ${hue(person.name)}">${esc(initials(person.name))}</b>
        <div><strong>${esc(person.name)}</strong><small>${esc(person.role)}</small></div>
        <span class="state ${state}">${esc(person.status)}</span></div>
        ${expanded ? `<small class="assignment">${esc(person.job)}</small>` : ''}`;
    }).join('');
  }

  function team(v) {
    return `<p class="muted">${esc(v.task.title)}</p>${teamList(v,true)}<p>${esc(v.task.discuss)}</p>`;
  }

  function teamPanel(v) {
    return `<section class="team-panel" aria-label="Team workspace">
      ${taskSummary(v)}
      <div class="headpair"><h2>Team ${v.me.team}</h2>${button('team','View roles','text')}</div>
      <div id="team-list">${teamList(v,false)}</div>
    </section>`;
  }

  function workspace(v,view,rate,draft){
    const status=['overview','progress'].includes(view)?'':v.me.observer?'You joined as an observer. You can read the discussion and reports.':
      past(v)?(view==='analysis'?'Review the decisions below.':'Review open. See the reasoning in My analysis.'):v.section.phase==='paused'?'Work is paused. Your saved answers are here when the instructor resumes.':'';
    const body=({discussion:()=>discussion(v,rate),overview:()=>overview(v),progress:()=>progress(v),file:()=>file(v,rate),analysis:()=>analysis(v,draft)})[view]();
    const room = view === 'discussion';
    return `<div class="workspace${room?' has-team':''}">${side(v,view)}
      <main class="desk">${top(v,view)}${status?`<div class="status">${status}</div>`:''}${body}</main>
      ${room ? teamPanel(v) : ''}</div>`;
  }
  function hostHeader(){
    return `<header class="hostbar">${identity('Instructor')}${button('logout',icon('logout')+'Sign out','on-dark')}</header>`;
  }
  function sections(v){
    return `${hostHeader()}<main class="host section-list"><h1>My sections</h1>
      ${v.sections.map(s=>button('openSection',`<span><strong>${esc(s.label)}</strong><small>${esc(s.code)} · ${s.joined} joined · ${esc(v.days[s.day-1].title)}</small></span><b class="state ${s.phase==='open'?'ready':''}">${statusName[s.phase]}</b>`,'history',`data-code="${esc(s.code)}"`)).join('')}
      <details class="file" ${v.sections.length?'':'open'}><summary>New section</summary>
      <form id="new-section"><label>Section name<input name="label" maxlength="64" minlength="2" required placeholder="QBA201 · Section 01"></label>
      <label>Number of teams<input name="teams" type="number" value="5" required min="1" max="30"></label>
      <small>Up to six active students per team. Work stays available for 240 days. New sections start with Delivery performance.</small>
      <button class="primary">Create section</button><p class="error" role="alert"></p></form></details></main>`;
  }
  const statusName={open:'Open',paused:'Paused',review:'Review'};
  const picker=v=>`<label>Assignment<select id="assignment">${v.days.map((d,i)=>`<option value="${i+1}" ${v.day===i+1?'selected':''} ${v.section.day<i+1?'disabled':''}>${esc(d.title)}${i+1===v.section.day?' · current':''}</option>`).join('')}</select></label>`;
  function groupRoster(v) {
    const groups = new Map();
    v.people.forEach((person, index) => {
      if (!groups.has(person.team)) groups.set(person.team, []);
      const work = person.work.find(row => row.day === v.day);
      groups.get(person.team).push({person, index, work});
    });
    const count = v.task.questions.length;
    return Array.from(groups, ([number, members]) => {
      const active = members.filter(({person}) => !person.observer);
      const ready = active.filter(({work}) => work?.ready).length;
      const rows = members.map(({person, index, work}) => {
        const n = work?.answers.filter(answer => answer.trim()).length || 0;
        const label = person.observer ? 'Observer' : work?.ready ? 'Ready' : n ? n+' of '+count+' answered' : 'No answers';
        const state = work?.ready ? 'ready' : n ? 'working' : '';
        return button('student', `<b class="avatar ${hue(person.name)}">${esc(initials(person.name))}</b>
          <span><strong>${esc(person.name)}</strong><small>${esc(person.role)}</small></span>
          <b class="state ${state}">${label}</b>`,'student-row',`data-index="${index}"`);
      }).join('');
      return `<section class="roster-group"><div class="headpair"><h3>Team ${number}</h3>
        <small>${ready} of ${active.length} ready</small></div>${rows}</section>`;
    }).join('');
  }

  function answerReview(v, rows) {
    const breakdown = v.task.questions.map((q,i) => {
      const responses = rows.map(w => w?.answers[i]?.trim()).filter(Boolean);
      const ok = rows.filter(w => w?.correct[i]).length;
      const answers = q.options
        ? q.options.map((option,j) => `<div class="response"><strong>${responses.filter(x=>x===String(j)).length}</strong>
            <span>${esc(option)}</span>${q.answer===String(j)?'<b class="state ready">Correct</b>':''}</div>`).join('')
        : `<p><strong>Student answers</strong> ${esc(responses.join(', ')||'None yet')}</p>`;
      return `<details class="file" data-question="${i}">
        <summary>${i+1}. ${esc(q.prompt)}
          <small>${responses.length ? ok+' of '+responses.length+' correct' : 'No answers yet'} · ${rows.length-responses.length} unanswered</small>
        </summary>${answers}<p class="solution">${esc(q.why)}</p></details>`;
    }).join('');
    return `<h2>Discussion guide</h2><p>${esc(v.task.discuss)}</p>${breakdown}`;
  }

  function hostView(v, tab) {
    const s = v.section;
    const current = v.day === s.day;
    let controls;
    if (!current) controls = button('live','Back to current assignment','primary');
    else if (s.phase === 'review') {
      controls = s.day < v.days.length ? button('next','Open '+esc(v.days[s.day].title),'primary') : '<b>Project complete</b>';
    } else {
      const pause = s.phase === 'open';
      controls = button(pause?'pause':'resume',pause?'Pause work':'Resume work','outline') +
        button('review','Close and review','primary');
    }
    const active = v.people.filter(p=>!p.observer);
    const rows = active.map(p=>p.work.find(w=>w.day===v.day));
    const ready = rows.filter(w=>w?.ready).length;
    const started = rows.filter(w=>w?.answers.some(answer=>answer.trim())).length;
    const roster = tab !== 'answers';
    const admission = [['team','Join a team'],['observe','Observe only'],['closed','Check-in closed']];
    return `${hostHeader()}<main class="host">${button('sections',icon('back')+'All sections','text')}
      <div class="headpair section-heading"><h1>${esc(s.label)}</h1>${button('invite',icon('qr')+'Student link and QR','outline')}</div>
      <p class="muted section-caption">${esc(s.code)} · ${active.length} members · ${v.people.length-active.length} observers · Available through ${date(s.expires)}</p>
      <div class="controls">
        ${picker(v)}
        <label>New arrivals<select id="admission">${admission.map(([value,label])=>`<option value="${value}" ${value===s.admission?'selected':''}>${label}</option>`).join('')}</select></label>
        <div class="actions">${controls}</div>
      </div>
      <div class="progress-line">
        <strong class="state ${current&&s.phase==='open'?'ready':''}">${current?statusName[s.phase]:'Review'}</strong>
        <progress max="${active.length||1}" value="${ready}" aria-label="Students ready"></progress>
        <strong>${ready} of ${active.length} ready</strong><span>${started-ready} in progress · ${active.length-started} no answers</span>
      </div>
      <nav class="tabs" aria-label="Instructor views">
        ${button('roster',icon('users')+'Team progress',roster?'selected':'',`aria-pressed="${roster}"`)}
        ${button('answers',icon('analysis')+'Answer review',!roster?'selected':'',`aria-pressed="${!roster}"`)}
      </nav>
      <section id="teams-view" ${roster?'':'hidden'}>
        ${v.people.length?`<label class="filter">${icon('search')}<input id="filter" type="search" placeholder="Find a student or team" aria-label="Find a student or team" autocomplete="off"></label>
          <div id="roster">${groupRoster(v)}</div>
          <p id="no-matches" hidden>No student or team matches your search.</p>`:'<p>Share the student link to start check-in.</p>'}
      </section>
      <section id="answer-review" ${roster?'hidden':''}>${answerReview(v,rows)}</section>
      <footer class="export">${button('csv','Download results','outline',v.people.length?'':'disabled')}
        <small>Includes IDs, answers and scores. Scores can change until review opens.</small></footer>
      </main>`;
  }
  return {esc,icon,entry,workspace,team,sections,hostView,button,chart,conversation,teamList,firstIncomplete,answerCount,mine,writable,past,cta,identity,date};
})();
