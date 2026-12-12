'use strict';
(()=>{
  const V=window.WorkViews,{esc,button,icon}=V;
  const app=document.querySelector('#app'),dialog=document.querySelector('#modal'),notice=document.querySelector('#notice');
  const params=new URL(location.href).searchParams;
  let code=(params.get('section')||'').toUpperCase(),host=params.get('mode')==='instructor';
  let entryMode=host?'instructor':params.get('mode')==='join'?'join':'login';
  const storageName=()=>host?'mizan-course-instructor':'mizan-course-'+code;
  const store=(key,value)=>{try{if(value)sessionStorage.setItem(key,value);else sessionStorage.removeItem(key);}catch{}};
  const stored=(key=storageName())=>{try{return sessionStorage.getItem(key)||'';}catch{return '';}};
  let token=stored(),v=null,info=null,view='discussion',rate=false,draft=null,dirty=false;
  let saveTimer,saving,polling=false,reading=0,noticeTimer,edit=0,pausedSave=false,pendingPost=null;
  const unsent=new Map();
  const positions=new Map();
  let hostTab='roster', search='', navigating=false;
  let retryTimer, retries=0, uncertain=null, pollFailures=0;
  const draftKey=(data=v)=>'mizan-draft-'+data.section.code+'-'+data.me.id+'-'+data.day;
  function toast(text,ms=5200){
    notice.hidden=false;notice.textContent=text;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>notice.hidden=true,ms);
  }
  function modal(title,html,canClose=true){
    dialog.innerHTML=`<div class="headpair"><h2 id="modal-title">${esc(title)}</h2>${canClose?button('dismiss',icon('close'),'icon','aria-label="Close"'):''}</div>${html}<p class="error" role="alert"></p>`;
    dialog.oncancel=event=>{if(!canClose)event.preventDefault();};
    if(!dialog.open)dialog.showModal();
  }
  function fail(error,form){
    const message=error.message||'Check the connection and try again.';
    const target=dialog.open?dialog.querySelector('.error'):form?.id==='work'?document.querySelector('#work-error'):form?.querySelector('.error');
    if(target)target.textContent=message;else toast(message);
  }
  async function api(op,fields={},keepalive=false){
    const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),25000);
    try{
      const response=await fetch(window.MIZAN_COURSE_API+'/api/semester',{
        method:'POST',cache:'no-store',credentials:'omit',keepalive,
        headers:{'Content-Type':'application/json',...(token?{'X-Lobby-Member':token}:{})},
        signal:controller.signal,body:JSON.stringify({op,code,...fields})
      });
      const data=await response.json();
      if(!response.ok)throw Object.assign(new Error(data.error||'Please try again.'),{status:response.status});
      return data;
    }catch(e){
      if(e.status)throw e;
      throw Error('The server hasn’t confirmed the request. Check your connection and try again.');
    }finally{clearTimeout(timeout);}
  }
  function link(section,mode){
    const url=new URL('./',location.href);if(section)url.searchParams.set('section',section);
    if(mode)url.searchParams.set('mode',mode);return url.href;
  }
  function url(){history.replaceState(null,'',link(code,host?'instructor':v?'':entryMode));}
  function draw(){
    document.body.classList.remove('show-nav');
    document.body.classList.toggle('sign-in', !v);
    app.innerHTML=!v?V.entry(entryMode,code,info):host?v.sections?V.sections(v):V.hostView(v,hostTab):V.workspace(v,view,rate,draft);
    document.title=(v?.task?.title|| (host?'Instructor':'Operations'))+' · Mizan Market';
    const text=document.querySelector('#message textarea');
    if(text){
      text.value=unsent.get(v.day)||'';
      resizeMessage(text);
    }
    if(host && v?.people) filterRoster(search);
  }
  function switchView(next) {
    const scroll = document.querySelector('.scroll');
    positions.set(view, {top:scroll.scrollTop, expanded:!!scroll.querySelector('details[open]')});
    view = next;
    draw();
    const position = positions.get(next);
    if (!position) return;
    const pane = document.querySelector('.scroll');
    const details = pane.querySelector('details');
    if (details) details.open = position.expanded;
    pane.scrollTop = position.top;
  }
  function resizeMessage(field) {
    field.rows = 1;
    // Native rows also work under the classroom server's strict style policy.
    while (field.rows < 4 && field.scrollHeight > field.clientHeight + 1) field.rows++;
  }
  function filterRoster(value) {
    search = value;
    const input = document.querySelector('#filter');
    if (!input) return;
    if (value !== input.value) input.value = value;
    const query = value.trim().toLowerCase();
    let matches = 0;
    for (const group of document.querySelectorAll('.roster-group')) {
      const team = group.querySelector('h3').textContent.toLowerCase();
      for (const row of group.querySelectorAll('.student-row')) {
        const person = v.people[Number(row.dataset.index)];
        const fields = [team, person.name, person.role, person.student];
        row.hidden = !fields.some(x => x.toLowerCase().includes(query));
        if (!row.hidden) matches++;
      }
      group.hidden = !group.querySelector('.student-row:not([hidden])');
    }
    document.querySelector('#no-matches').hidden = matches > 0;
  }
  function privateCode(key,reset=false){
    const formatted=key.match(/.{1,4}/g).join('-');
    modal(reset?'Replacement return code':'Save your return code',`<p>${reset?'Give this code privately to the student after checking their identity. The old code and sessions have been revoked.':'Keep this code somewhere private. You’ll need it with your student ID to sign in on another device.'}</p>
      <label>Section code<input readonly value="${esc(code)}"></label><label>Private return code<input readonly id="copy-value" value="${esc(formatted)}"></label>
      <div class="actions">${button('copy','Copy return code','outline')+button('dismiss',reset?'Done':'I saved my code','primary')}</div>`,false);
  }
  async function enter(mode,section=''){
    v=null;info=null;entryMode=mode;host=mode==='instructor';token='';code=section;draft=null;dirty=false;pausedSave=false;pendingPost=null;
    hostTab='roster';search='';retries=0;uncertain=null;clearTimeout(retryTimer);
    ++reading;
    clearTimeout(saveTimer);
    positions.clear();
    unsent.clear();
    view='discussion';
    rate=false;
    dialog.close();
    url();
    draw();
    if(mode==='join'&&section){
      await updateTeams();
    }
  }
  async function updateTeams() {
    const serial = ++reading;
    const form = document.querySelector('#entry');
    form.setAttribute('aria-busy','true');
    try {
      const find = form.querySelector('button.primary');
      if (form.dataset.mode==='lookup' && find) find.textContent='Finding section…';
      const found = await api('info');
      if (serial !== reading || v || entryMode !== 'join') return;
      const fields = new FormData(form);
      info = found;
      draw();
      for (const name of ['student','name']) {
        const input = document.querySelector('#entry [name="'+name+'"]');
        if (input) input.value = fields.get(name) || '';
      }
    } catch (error) {
      if (serial === reading) {
        const find = form.querySelector('button.primary');
        if (form.dataset.mode==='lookup' && find) find.textContent='Find my section';
        fail(error, form);
      }
    } finally { form.removeAttribute('aria-busy'); }
  }
  const buildDraft=(data)=>{
    const row=V.mine(data)||{answers:data.task.questions.map(()=>''),note:'',revision:0,ready:false};
    return {...row,answers:[...row.answers]};
  };
  function sameWork(a,b) {
    return a && b && a.note === b.note && a.ready === b.ready &&
      a.answers.length === b.answers.length && a.answers.every((answer,i)=>answer===b.answers[i]);
  }
  // Keep an unconfirmed edit in this tab only, scoped to the signed-in member.
  // Never replay an older draft over a newer revision from another device.
  function rememberDraft() {
    const {answers,note,revision,ready} = draft;
    store(draftKey(), JSON.stringify({answers,note,revision,ready,uncertain}));
  }
  function validDraft(row) {
    return Array.isArray(row?.answers) && row.answers.length === draft.answers.length &&
      row.answers.every(value=>typeof value==='string' && value.length<=24) &&
      typeof row.note==='string' && row.note.length<=800 &&
      Number.isSafeInteger(row.revision) && row.revision>=0 && typeof row.ready==='boolean';
  }
  function restoreDraft() {
    const saved = stored(draftKey());
    if (!saved || v.me.observer) return;
    let local;
    try { local = JSON.parse(saved); } catch { store(draftKey(),''); return; }
    if (!validDraft(local) || sameWork(local,draft)) {
      store(draftKey(),'');
      return;
    }
    if (!validDraft(local.uncertain)) local.uncertain=null;
    if (local.uncertain && sameWork(local.uncertain,draft)) {
      local.revision = draft.revision;
      local.uncertain = null;
    }
    pausedSave = !V.writable(v) || local.revision !== draft.revision;
    uncertain = local.uncertain;
    draft = local;
    dirty = true;
    edit++;
    view = 'analysis';
  }
  async function refresh(day=0,tab='discussion',section=code,discard=false) {
    const serial = ++reading;
    const oldKey = discard && draftKey();
    navigating = true;
    app.inert = true;
    app.setAttribute('aria-busy','true');
    try {
      const data = await api(host?(section?'hostView':'list'):'view',{day,code:section});
      if (serial !== reading) return;
      if (discard) {
        store(oldKey,'');
        dialog.close();
      }
      if (section !== code) { hostTab='roster'; search=''; }
      code = section;
      positions.clear();
      v = data;
      rate = false;
      view = tab;
      dirty = pausedSave = false;
      uncertain = null;
      clearTimeout(retryTimer);
      if (!host) {
        draft = buildDraft(v);
        if (tab==='resume') view = draft.revision && !draft.ready && !V.past(v) ? 'analysis' : 'discussion';
        restoreDraft();
      }
      url();
      draw();
      if (pausedSave) conflict();
      else if (dirty) {
        status('Retrying save…');
        saveTimer = setTimeout(saveDraft, 100);
      }
    } finally {
      if (serial === reading) {
        app.inert = navigating = false;
        app.removeAttribute('aria-busy');
      }
    }
  }
  async function signIn(form){
    const b=Object.fromEntries(new FormData(form)),mode=form.dataset.mode;
    if(mode==='lookup'){const section=b.code.trim().toUpperCase();return enter('join',section);}
    if(mode==='join'){b.team=Number(b.team);b.admission=info.admission;}
    if(mode==='login')b.code=b.code.trim().toUpperCase();
    let result;
    try { result=await api(host?'hostLogin':mode,b); }
    catch(error) {
      if (mode !== 'join' || error.status !== 409) throw error;
      await updateTeams();
      fail(error, document.querySelector('#entry'));
      return;
    }
    if(mode==='login')code=b.code;
    token=result.token;store(storageName(),token);
    url();
    try { await refresh(0,'resume'); }
    catch (error) { retryEntry(error); }
    finally { if(result.key) privateCode(result.key); }
  }
  function retryEntry(error) {
    app.innerHTML = `<main class="entry">${V.identity('Semester project')}
      <h1>Reopen your workspace</h1><p role="alert">${esc(error.message)}</p>
      ${button('retry-entry','Try again','primary')}</main>`;
  }
  function status(text) {
    const label = document.querySelector('#save-status');
    if (label) label.textContent = text;
    const summary = document.querySelector('#answered');
    if (summary) summary.textContent = V.answerCount(v.task.questions,draft.answers)+' of '+draft.answers.length+' answered';
    const ready = document.querySelector('#ready');
    if (ready) ready.textContent = draft.ready ? dirty ? 'Marking ready…' : 'Ready to review' : 'Mark ready';
  }
  function readWork(ready=false) {
    const form = document.querySelector('#work');
    if (!form || !v || host || !V.writable(v) || pausedSave) return;
    const fields = new FormData(form);
    draft.answers = v.task.questions.map((_,i)=>(fields.get('a'+i)||'').replaceAll('−','-'));
    draft.note = fields.get('note') || '';
    draft.ready = ready;
    dirty = true;
    edit++;
    rememberDraft();
    document.querySelector('#work-error').textContent = '';
    clearTimeout(retryTimer);
    clearTimeout(saveTimer);
    retries = 0;
    status('Saving…');
    saveTimer = setTimeout(saveDraft,460);
  }
  async function markReady(form) {
    const invalid = V.firstIncomplete(v.task.questions, draft.answers);
    if (invalid >= 0) {
      const field = form.querySelector('[name="a'+invalid+'"]');
      const hint = draft.answers[invalid].trim() ? ' Use a decimal point for numbers.' : '';
      const error = document.querySelector('#work-error');
      error.textContent = 'Complete question '+(invalid + 1)+' before marking ready.'+hint;
      field.focus({preventScroll:true});
      field.closest('fieldset').scrollIntoView({block:'center'});
      await flush();
      return;
    }
    if (!draft.ready) readWork(true);
    await flush();
    if (draft.ready) toast(v.day===10?'Your vote and analysis are saved.':'Ready for review. You can still make changes.');
  }
  function conflict() {
    pausedSave = true;
    const local = draft.answers.map((answer,i) => {
      const q=v.task.questions[i];
      return esc(answer===''?'—':q.options?q.options[Number(answer)]:answer);
    });
    modal('Check your draft',`<p>The assignment paused or closed, or another device saved a newer copy. These are your unsaved edits. Copy anything you want to keep.</p>
      <ol>${local.map(a=>`<li>${a}</li>`).join('')}</ol><p>${esc(draft.note)}</p>
      <div class="actions">${button('retry-save','Retry save','primary')+button('load-copy','Discard edits and reload','outline')}</div>`,false);
  }
  function saveDraft() {
    return flush().catch(error=>{
      if (!dialog.open) fail(error,document.querySelector('#work'));
    });
  }
  function flush() {
    clearTimeout(saveTimer);
    clearTimeout(retryTimer);
    if (saving) return saving;
    if (!dirty) return Promise.resolve();
    if (pausedSave) { conflict(); return Promise.reject(Error('Choose how to continue.')); }
    saving = sendDraft().catch(error=>{
      status('Not saved');
      if (error.status===409) conflict();
      else if (error.status===401) expired();
      else if (error.status===400) {
        draft.ready=false;
        rememberDraft();
        status('Check your input');
      } else if (!error.status || error.status>=500) {
        retries++;
        status('Waiting to save');
        if (navigator.onLine && retries <= 4) {
          retryTimer=setTimeout(saveDraft,Math.min(16000,1000*2**retries));
        }
      }
      throw error;
    }).finally(()=>saving=null);
    return saving;
  }
  async function sendDraft() {
    while (dirty) {
      const serial = edit;
      const day = v.day;
      // A request may have committed even if the connection dropped. Replaying
      // that exact snapshot first lets the server acknowledge it idempotently.
      const pending = uncertain || draft;
      const attempt = {
        day, answers:[...pending.answers], note:pending.note, revision:pending.revision, ready:pending.ready
      };
      uncertain = attempt;
      rememberDraft();
      let result;
      try { result=await api('save',attempt,true); }
      catch(error) {
        if (error.status && error.status<500) { uncertain=null; rememberDraft(); }
        throw error;
      }
      uncertain = null;
      draft.revision=result.revision;
      draft.updated=result.updated;
      v.work=v.work.filter(w=>w.day!==day).concat({...attempt,...result});
      const me=v.team.find(person=>person.role===v.me.role);
      if (me) me.status=attempt.ready?'Ready':'Working';
      retries=0;
      if (edit === serial && sameWork(draft,attempt)) {
        dirty=false;
        store(draftKey(),'');
        status(draft.ready?'Ready · saved':'Saved');
        const error=document.querySelector('#work-error');
        if (error && !error.textContent.startsWith('Complete question')) error.textContent='';
      } else rememberDraft();
    }
  }
  function expired(){
    if(dirty){
      modal('Your session ended',`<p>Your last changes are still on this screen. Sign in with your ID and return code to retry the save.</p>
        <form id="renew"><label>Student ID<input name="student" required autocomplete="username"></label><label>Return code<input name="key" type="password" required autocomplete="current-password"></label>
        <button class="primary">Sign in and save</button></form>`,false);
    }else{
      store(storageName(),'');enter(host?'instructor':'login',host?'':code);toast('Sign in again to resume work.');
    }
  }
  async function poll(){
    if(!v||!token||document.hidden||navigating||polling||dirty||saving||dialog.open||v.sections)return;
    const state=v,serial=reading,localEdit=edit;
    polling=true;
    try{
      const next=await api(host?'hostView':'view',{day:v.day,since:v.cursor});
      if (pollFailures) { pollFailures=0; toast('Connected',1800); }
      if (next.unchanged) return;
      if(state!==v||serial!==reading||localEdit!==edit||dirty||saving||dialog.open)return;
      const change=next.section.version!==v.section.version;
      if(host){
        const filter = document.querySelector('#filter');
        const range = filter && filter === document.activeElement && [filter.selectionStart,filter.selectionEnd];
        if(document.activeElement?.tagName==='SELECT')return;
        const open=Array.from(document.querySelectorAll('.file')).map(el=>el.open);
        const y=window.scrollY;
        if(change&&next.section.day>v.section.day)return await refresh();
        v=next;
        draw();
        document.querySelectorAll('.file').forEach((el,i)=>el.open=!!open[i]);
        if (range) {
          const field = document.querySelector('#filter');
          field?.focus({preventScroll:true});
          field?.setSelectionRange(...range);
        }
        window.scrollTo(0,y);
        return;
      }
      if(change&&next.section.day>v.section.day&&v.day===v.section.day){
        await refresh();toast('Now open · '+v.task.title);return;
      }
      const otherCopy=(V.mine(next)?.revision||0)>draft.revision;
      const el=document.querySelector('#messages');
      const messagesChanged=next.posts.at(-1)?.id!==v.posts.at(-1)?.id;
      v=next;
      if(change||otherCopy){
        const top=document.querySelector('.scroll')?.scrollTop||0;
        draft=buildDraft(v);draw();document.querySelector('.scroll').scrollTop=top;
        if(otherCopy)toast('Showing the latest saved copy.');
      }else {
        const list = document.querySelector('#team-list');
        if (list) list.innerHTML=V.teamList(v,false);
        if (!el || !messagesChanged) return;
        const scroller=el.parentElement,tail=scroller.scrollHeight-scroller.scrollTop-scroller.clientHeight<110;
        el.innerHTML=V.conversation(v);if(tail)scroller.scrollTop=scroller.scrollHeight;else toast('New team message');
      }
    } catch(e) {
      if (state!==v || serial!==reading) return;
      if(e.status===401)expired();
      else if(++pollFailures===1)toast('Connection interrupted. Retrying…');
    }
    finally{polling=false;}
  }
  function schedule() {
    const delay = Math.min(45000,(host?9500:5600) * 2**Math.min(pollFailures,3));
    setTimeout(async()=>{await poll();schedule();},delay+Math.random()*1900);
  }
  async function post(form){
    const input=form.elements.body,body=input.value.trim();if(!body)return;
    if(!pendingPost||pendingPost.day!==v.day||pendingPost.body!==body)pendingPost={body,receipt:crypto.randomUUID(),day:v.day};
    const current=pendingPost;input.readOnly=true;
    try{
      await api('post',current);
      if (pendingPost !== current) return;
      unsent.delete(current.day);
      pendingPost=null;
      input.value='';
      input.rows=1;
      if(view!=='discussion'||v?.day!==current.day)return;
      const state=v;
      const data=await api('view',{day:current.day});
      if(view!=='discussion'||v!==state||v?.day!==current.day)return;
      if(data.section.version!==v.section.version){await refresh();return;}
      const list = document.querySelector('#team-list');
      if (list) list.innerHTML=V.teamList(data,false);
      if ((V.mine(data)?.revision || 0) > draft.revision) draft = buildDraft(data);
      v=data;
      document.querySelector('#messages').innerHTML=V.conversation(v);
      const scroller=document.querySelector('.stream');scroller.scrollTop=scroller.scrollHeight;
    }finally{input.readOnly=false;}
  }
  function pickStudent(p){
    const row=p.work.find(w=>w.day===v.day);
    const answers=v.task.questions.map((q,i)=>{
      const val=row?.answers[i]||'';
      return `<li>${esc(q.prompt)}<br><b>${esc(!val?'No answer':q.options?q.options[Number(val)]:val)}</b></li>`;
    }).join('');
    modal(p.name,`<p>${esc(p.student)} · Team ${p.team} · ${esc(p.role)}</p>${p.observer?'':`<ol>${answers}</ol><p>${esc(row?.note||'No working notes.')}</p>`}
      <div class="actions">${button('replace','Replace return code','outline',`data-id="${esc(p.id)}"`)}</div>`);
  }
  function download(data){
    const rows=[['Section','Student ID','Name','Team','Role','Assignment','Status','Answer 1','Answer 2','Answer 3','Correct','Out of','Note','Saved (UTC)']];
    for(const m of data.people)for(let day=1;day<=data.section.day;day++){
      const w=m.work.find(r=>r.day===day);
      rows.push([data.section.code,m.student,m.name,m.team,m.role,data.days[day-1].title,m.observer?'Observer':w?.ready?'Ready':w?'Draft':'No work',
        ...[0,1,2].map(i=>w?.display?.[i]||''),m.observer?'':w?.correct.filter(Boolean).length||0,m.observer?'':3,w?.note||'',w?new Date(w.updated).toISOString():'']);
    }
    const cell=x=>{
      let text=String(x);if(/^[\s]*[=+@\-\t\r]/.test(text)&&!/^-\d+(?:[.]\d+)?$/.test(text))text="'"+text;
      return '"'+text.replaceAll('"','""')+'"';
    };
    const csv=rows.map(row=>row.map(cell).join(',')).join('\r\n');
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
    a.download='Mizan-'+code+'-results.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  }
  async function control(action,value){
    await api('control',{version:v.section.version,action,value});dialog.close();await refresh();
  }
  async function act(el){
    const {act:a,day,rate:chartRate,index,id}=el.dataset;
    if(a==='dismiss')return dialog.close();
    if(a==='retry-entry')return start();
    if(a==='refresh-teams')return updateTeams();
    if(a==='reveal'){
      const field=document.querySelector('#secret');
      const reveal=field.type==='password';
      field.type=reveal?'text':'password';
      el.textContent=reveal?'Hide':'Show';
      el.setAttribute('aria-pressed',String(reveal));
      return;
    }
    if(a==='roster'||a==='answers'){
      hostTab=a;
      document.querySelector('#teams-view').hidden=a!=='roster';
      document.querySelector('#answer-review').hidden=a!=='answers';
      for(const tab of document.querySelectorAll('.host .tabs button')){
        tab.classList.toggle('selected',tab===el);
        tab.setAttribute('aria-pressed',String(tab===el));
      }
      return;
    }
    if(a==='copy'){
      const input=dialog.querySelector('#copy-value');input.select();
      try{await navigator.clipboard.writeText(input.value);el.textContent='Copied';}catch{el.textContent='Selected for copying';}return;
    }
    if(['instructor','login','join','change'].includes(a)){
      const typed=document.querySelector('input[name=code]')?.value?.trim().toUpperCase()||code;
      return enter(a==='change'?'join':a,['change','instructor'].includes(a)?'':typed);
    }
    if(a==='menu'){toggleMenu(!document.body.classList.contains('show-nav'));return;}
    if(a==='load-copy')return refresh(v.day,'analysis',code,true);
    if(a==='retry-save'){
      pausedSave=false;
      dialog.close();
      await flush();
      return refresh(v.day,'analysis');
    }
    if(a==='logout'){
      await flush();await api('logout');store(storageName(),'');return enter(host?'instructor':'login',host?'':code);
    }
    if(a==='save'){await flush();status(draft.ready?'Ready · saved':draft.revision?'Saved':'No edits yet');return;}
    if(a==='sign'){
      const field=document.querySelector('[name=a'+index+']');
      const number=field.value.trim().replace('−','-');
      field.value=number.startsWith('-')?number.slice(1):'-'+number.replace(/^[+]/,'');
      field.focus();
      readWork();
      return;
    }
    if(a==='chart'){rate=chartRate==='1';document.querySelector('.graph').innerHTML=V.chart(v.task,rate);document.querySelector('[data-rate="'+chartRate+'"]').focus({preventScroll:true});return;}
    if(a==='team'){
      await flush();
      if(!v||host)return;
      const me=v.team.find(m=>m.role===v.me.role);
      if(me&&draft.revision)me.status=draft.ready?'Ready':'Working';
      modal('Team '+v.me.team,V.team(v));
      const initial=v;
      const fresh=await api('view',{day:v.day});
      if(dialog.open&&initial===v&&dialog.querySelector('.member')){
        v.team=fresh.team;const top=dialog.scrollTop;modal('Team '+v.me.team,V.team(v));dialog.scrollTop=top;
      }
      return;
    }
    if(['discussion','analysis','file','overview','progress'].includes(a)){
      await flush();
      switchView(a);
      return;
    }
    if(['day','current','workday'].includes(a)){await flush();return refresh(Number(day)||0,a==='workday'?'analysis':'discussion');}
    if(a==='sections'||a==='openSection')return refresh(0,'discussion',el.dataset.code||'');
    if(a==='live')return refresh();
    if(a==='invite'){
      const href=link(code,'join'),img=window.LobbyQR.image(href);
      const local=['localhost','127.0.0.1'].includes(location.hostname)?'<p class="muted">Local rehearsal. This link works only on this computer. A phone will need the published site.</p>':'';
      modal('Join '+v.section.label,`<p>Section code <b>${esc(code)}</b></p><img src="${img}" alt="Student check-in QR">${local}<label>Student link<input readonly id="copy-value" value="${esc(href)}"></label><div class="actions">${button('copy','Copy link','primary')}</div>`);return;
    }
    if(a==='pause'||a==='resume'||a==='next')return control(a);
    if(a==='review'){
      modal('Close this assignment?',`<p>Saved answers, including partial drafts, will count. Students will see the solutions and cannot edit their answers again.</p><div class="actions">${button('endReview','Close and show solutions','primary')+button('dismiss','Cancel','outline')}</div>`);return;
    }
    if(a==='endReview')return control('review');
    if(a==='student')return pickStudent(v.people[Number(index)]);
    if(a==='replace'){
      const person=v.people.find(p=>p.id===id);
      modal('Replace return code?',`<p>Verify ${esc(person.name)}’s identity first. All existing sessions will end. Team membership and work will stay in place.</p><div class="actions">${button('resetKey','Issue new code','primary',`data-id="${esc(id)}"`)+button('dismiss','Cancel','outline')}</div>`);return;
    }
    if(a==='resetKey'){const result=await api('replaceKey',{id});privateCode(result.key,true);return;}
    if(a==='csv'){
      const current=v;
      const latest=await api('hostView',{day:current.day});
      if(v?.section?.code===current.section.code)download(latest);
    }
  }
  document.addEventListener('click',async event=>{
    const el=event.target.closest('button[data-act]');if(!el||el.disabled||el.ariaBusy==='true')return;
    if(navigating || (el.closest('.entry') && document.querySelector('#entry[aria-busy=true]'))) return;
    el.ariaBusy='true';
    try{await act(el);}
    catch(e){
      if(e.status===401)expired();
      else if(!pausedSave)fail(e,document.querySelector('#work'));
    }finally{el.ariaBusy='false';}
  });
  document.addEventListener('submit',async event=>{
    event.preventDefault();const form=event.target;if(form.ariaBusy==='true')return;
    const alert=form.querySelector('.error');if(alert)alert.textContent='';
    form.ariaBusy='true';
    try{
      if(form.id==='entry')await signIn(form);
      if(form.id==='new-section'){
        const b=Object.fromEntries(new FormData(form));b.teams=Number(b.teams);
        const created=await api('create',b);
        form.reset();
        try { await refresh(0,'discussion',created.code); }
        catch { code=created.code;url();retryEntry(Error('Section created. Reconnect to open it.')); }
      }
      if(form.id==='message')await post(form);
      if(form.id==='work')await markReady(form);
      if(form.id==='renew'){
        const auth=await api('login',{...Object.fromEntries(new FormData(form)),resumeMember:v.me.id});token=auth.token;store(storageName(),token);
        dialog.close();await flush();
      }
    }catch(e){
      if(e.status===401&&!['entry','renew'].includes(form.id))expired();
      else if (!pausedSave) fail(e,form);
    }
    finally{form.ariaBusy='false';}
  });
  document.addEventListener('input',event=>{
    if(event.target.closest('#work'))readWork();
    if(event.target.closest('#message')){
      unsent.set(v.day,event.target.value);
      resizeMessage(event.target);
    }
    if(event.target.id==='filter')filterRoster(event.target.value);
  });
  document.addEventListener('change',async event=>{
    try{
      if(event.target.id==='assignment')await refresh(Number(event.target.value));
      if(event.target.id==='admission')await control('admission',event.target.value);
    }catch(e){fail(e);if(e.status===401)expired();else draw();}
  });
  function toggleMenu(open){
    const menu=document.querySelector('[aria-controls=rail]');
    document.body.classList.toggle('show-nav',open);
    menu?.setAttribute('aria-expanded',String(open));
    document.querySelector('.desk').inert=open;
    if(open)document.querySelector('#rail button:not(:disabled)')?.focus();
    else menu?.focus();
  }
  window.matchMedia('(max-width:760px)').addEventListener('change',()=>{
    if (document.body.classList.contains('show-nav')) toggleMenu(false);
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape' && document.body.classList.contains('show-nav')) toggleMenu(false);
    if(event.key==='Enter'&&event.target.closest('#message')&&!event.shiftKey&&!event.isComposing){event.preventDefault();event.target.form.requestSubmit();}
  });
  function reconnect() {
    if (dialog.open || pausedSave) return;
    if (dirty) saveDraft();
    else poll();
  }
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){ if(!pausedSave)saveDraft(); }
    else reconnect();
  });
  window.addEventListener('online',reconnect);
  window.addEventListener('pagehide',()=>{if(!pausedSave)saveDraft();});
  window.addEventListener('beforeunload',event=>{if(dirty){event.preventDefault();event.returnValue='';}});
  async function start(){
    if(!token)return enter(entryMode,code);
    try{await refresh(0,'resume');}
    catch(e){
      if(![401,403,404].includes(e.status))return retryEntry(e);
      store(storageName(),'');
      await enter(entryMode,code);
      fail(e,document.querySelector('#entry'));
    }
  }
  start().finally(schedule);
})();
