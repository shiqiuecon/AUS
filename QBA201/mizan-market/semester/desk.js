'use strict';
(()=>{
  const V=window.WorkViews,{esc,button,icon}=V;
  const app=document.querySelector('#app'),dialog=document.querySelector('#modal'),notice=document.querySelector('#notice');
  const params=new URL(location.href).searchParams;
  let code=(params.get('section')||'').toUpperCase(),host=params.get('mode')==='instructor';
  let entryMode=host?'instructor':params.get('mode')==='join'?'join':'login';
  const storageName=()=>host?'mizan-course-instructor':'mizan-course-'+code;
  const store=(key,value)=>{try{if(value)sessionStorage.setItem(key,value);else sessionStorage.removeItem(key);}catch{}};
  const stored=()=>{try{return sessionStorage.getItem(storageName())||'';}catch{return '';}};
  let token=stored(),v=null,info=null,view='discussion',rate=false,draft=null,dirty=false;
  let saveTimer,saving,polling=false,reading=0,noticeTimer,edit=0,pausedSave=false,pendingPost=null;
  const unsent=new Map();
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
    const target=dialog.open?dialog.querySelector('.error'):form?.querySelector('.error');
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
    app.innerHTML=!v?V.entry(entryMode,code,info):host?v.sections?V.sections(v):V.hostView(v):V.workspace(v,view,rate,draft);
    document.title=(v?.task?.title|| (host?'Instructor':'Operations'))+' · Mizan Market';
    const text=document.querySelector('#message textarea');
    if(text)text.value=unsent.get(v.day)||'';
  }
  function privateCode(key,reset=false){
    const formatted=key.match(/.{1,4}/g).join('-');
    modal(reset?'Replacement return code':'Save your return code',`<p>${reset?'Give this code privately to the student after checking their identity. The old code and sessions have been revoked.':'Keep this code somewhere private. You’ll need it with your student ID to sign in on another device.'}</p>
      <label>Section code<input readonly value="${esc(code)}"></label><label>Private return code<input readonly id="copy-value" value="${esc(formatted)}"></label>
      <div class="actions">${button('copy','Copy return code','outline')+button('dismiss',reset?'Done':'I saved my code','primary')}</div>`,false);
  }
  async function enter(mode,section=''){
    v=null;info=null;entryMode=mode;host=mode==='instructor';token='';code=section;draft=null;dirty=false;pausedSave=false;pendingPost=null;
    ++reading;clearTimeout(saveTimer);unsent.clear();view='discussion';rate=false;dialog.close();url();draw();
    if(mode==='join'&&section){
      try{const found=await api('info');if(!v&&entryMode==='join'&&section===code){info=found;draw();}}
      catch(e){fail(e,document.querySelector('#entry'));}
    }
  }
  const buildDraft=(data)=>{
    const row=V.mine(data)||{answers:data.task.questions.map(()=>''),note:'',revision:0,ready:false};
    return {...row,answers:[...row.answers]};
  };
  async function refresh(day=0,tab='discussion'){
    const serial=++reading;
    const data=await api(host?(code?'hostView':'list'):'view',{day});
    if(serial!==reading)return;
    v=data;rate=false;view=tab;dirty=false;pausedSave=false;
    if(!host){
      draft=buildDraft(v);
      if(tab==='resume')view=draft.revision&&!draft.ready&&!V.past(v)?'analysis':'discussion';
    }
    url();draw();
  }
  async function signIn(form){
    const b=Object.fromEntries(new FormData(form)),mode=form.dataset.mode;
    if(mode==='lookup'){const section=b.code.trim().toUpperCase();return enter('join',section);}
    if(mode==='join'){b.team=Number(b.team);b.admission=info.admission;}
    if(mode==='login')b.code=b.code.trim().toUpperCase();
    const result=await api(host?'hostLogin':mode,b);
    if(mode==='login')code=b.code;
    token=result.token;store(storageName(),token);
    try{await refresh(0,'resume');}finally{if(result.key)privateCode(result.key);}
  }
  const status=text=>{const el=document.querySelector('#save-status');if(el)el.textContent=text;};
  function readWork(ready=false){
    if(!v||host||!V.writable(v)||pausedSave)return;
    const form=document.querySelector('#work');if(!form)return;
    const fields=new FormData(form);
    draft.answers=v.task.questions.map((_,i)=>(fields.get('a'+i)||'').replaceAll('−','-'));
    draft.note=fields.get('note')||'';draft.ready=ready;
    dirty=true;edit++;form.querySelector('.error').textContent='';status('Saving…');
    form.querySelector('#ready').textContent=ready?'Marking ready…':'Mark ready';
    clearTimeout(saveTimer);saveTimer=setTimeout(()=>flush().catch(e=>fail(e,form)),460);
  }
  function conflict(){
    pausedSave=true;
    const local=draft.answers.map((a,i)=>{
      const q=v.task.questions[i];return esc(a===''?'—':q.options?q.options[Number(a)]:a);
    });
    modal('Review the saved copy',`<p>A newer copy exists or the assignment closed. Your changes here have not been saved. Copy any notes you want to keep before loading the server copy.</p>
      <ol>${local.map(a=>`<li>${a}</li>`).join('')}</ol><p>${esc(draft.note)}</p><div class="actions">${button('load-copy','Load saved work','primary')}</div>`,false);
  }
  function flush(){
    clearTimeout(saveTimer);
    if(saving)return saving;
    if(!dirty)return Promise.resolve();
    if(pausedSave){conflict();return Promise.reject(Error('Check the saved copy.'));}
    saving=(async()=>{
      while(dirty){
        const serial=edit,day=v.day,snapshot={day,answers:[...draft.answers],note:draft.note,revision:draft.revision,ready:draft.ready};
        const result=await api('save',snapshot,true);
        draft.revision=result.revision;draft.updated=result.updated;
        v.work=v.work.filter(w=>w.day!==day).concat({...snapshot,...result});
        if(edit===serial){dirty=false;status(draft.ready?'Ready · saved':'Saved');const el=document.querySelector('#ready');if(el)el.textContent=draft.ready?'Ready to review':'Mark ready';}
      }
    })().catch(e=>{
      status('Not saved');
      if(e.status===409)conflict();
      if(e.status===400){draft.ready=false;const el=document.querySelector('#ready');if(el)el.textContent='Mark ready';}
      if(e.status===401)expired();
      throw e;
    }).finally(()=>saving=null);
    return saving;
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
    if(!v||!token||document.hidden||polling||dirty||saving||dialog.open||v.sections)return;
    const state=v,serial=reading,localEdit=edit;
    polling=true;
    try{
      const next=await api(host?'hostView':'view',{day:v.day});
      if(state!==v||serial!==reading||localEdit!==edit||dirty||saving||dialog.open)return;
      const change=next.section.version!==v.section.version;
      if(host){
        if(!change&&JSON.stringify(v.people)===JSON.stringify(next.people))return;
        if(document.activeElement?.tagName==='SELECT')return;
        const open=Array.from(document.querySelectorAll('.file')).map(el=>el.open);
        const y=window.scrollY;
        if(change&&next.section.day>v.section.day)return await refresh();
        v=next;draw();document.querySelectorAll('.file').forEach((el,i)=>el.open=!!open[i]);window.scrollTo(0,y);return;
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
      }else if(el&&messagesChanged){
        const scroller=el.parentElement,tail=scroller.scrollHeight-scroller.scrollTop-scroller.clientHeight<110;
        el.innerHTML=V.conversation(v);if(tail)scroller.scrollTop=scroller.scrollHeight;else toast('New team message');
      }
    }catch(e){if(e.status===401&&state===v)expired();else if(state===v)toast('Reconnecting to the project…');}
    finally{polling=false;}
  }
  function schedule(){setTimeout(async()=>{await poll();schedule();},(host?9500:5600)+Math.random()*1900);}
  async function post(form){
    const input=form.elements.body,body=input.value.trim();if(!body)return;
    if(!pendingPost||pendingPost.day!==v.day||pendingPost.body!==body)pendingPost={body,receipt:crypto.randomUUID(),day:v.day};
    const current=pendingPost;input.readOnly=true;
    try{
      await api('post',current);unsent.delete(current.day);pendingPost=null;input.value='';
      if(view!=='discussion'||v?.day!==current.day)return;
      const data=await api('view',{day:current.day});
      if(view!=='discussion'||v?.day!==current.day)return;
      if(data.section.version!==v.section.version){await refresh();return;}
      v=data;document.querySelector('#messages').innerHTML=V.conversation(v);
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
  function download(){
    const rows=[['Section','Student ID','Name','Team','Role','Assignment','Status','Answer 1','Answer 2','Answer 3','Correct','Out of','Note','Saved (UTC)']];
    for(const m of v.people)for(let day=1;day<=v.section.day;day++){
      const w=m.work.find(r=>r.day===day);
      rows.push([v.section.code,m.student,m.name,m.team,m.role,v.days[day-1].title,m.observer?'Observer':w?.ready?'Ready':w?'Draft':'No work',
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
    if(a==='copy'){
      const input=dialog.querySelector('#copy-value');input.select();
      try{await navigator.clipboard.writeText(input.value);el.textContent='Copied';}catch{el.textContent='Selected for copying';}return;
    }
    if(['instructor','login','join','change'].includes(a)){
      const typed=document.querySelector('input[name=code]')?.value?.trim().toUpperCase()||code;
      return enter(a==='change'?'join':a,['change','instructor'].includes(a)?'':typed);
    }
    if(a==='menu'){document.body.classList.toggle('show-nav');return;}
    if(a==='load-copy'){dirty=false;pausedSave=false;dialog.close();return refresh(v.day,'analysis');}
    if(a==='logout'){
      await flush();await api('logout');store(storageName(),'');return enter(host?'instructor':'login',host?'':code);
    }
    if(a==='save'){await flush();status(draft.ready?'Ready · saved':draft.revision?'Saved':'No edits yet');return;}
    if(a==='sign'){
      const field=document.querySelector('[name=a'+index+']');field.value=field.value.startsWith('-')?field.value.slice(1):'-'+field.value;field.focus();readWork();return;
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
    if(['discussion','analysis','file','overview','progress'].includes(a)){await flush();view=a;draw();return;}
    if(['day','current','workday'].includes(a)){await flush();return refresh(Number(day)||0,a==='workday'?'analysis':'discussion');}
    if(a==='sections'||a==='openSection'){code=el.dataset.code||'';return refresh();}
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
    if(a==='csv')download();
  }
  document.addEventListener('click',async event=>{
    const el=event.target.closest('button[data-act]');if(!el||el.disabled||el.ariaBusy==='true')return;
    el.ariaBusy='true';
    try{await act(el);}catch(e){if(e.status===401)expired();else fail(e);}finally{el.ariaBusy='false';}
  });
  document.addEventListener('submit',async event=>{
    event.preventDefault();const form=event.target;if(form.ariaBusy==='true')return;
    const alert=form.querySelector('.error');if(alert)alert.textContent='';
    form.ariaBusy='true';
    try{
      if(form.id==='entry')await signIn(form);
      if(form.id==='new-section'){
        const b=Object.fromEntries(new FormData(form));b.teams=Number(b.teams);
        code=(await api('create',b)).code;await refresh();
      }
      if(form.id==='message')await post(form);
      if(form.id==='work'){
        readWork(true);await flush();
        if(draft.ready)toast(v.day===10?'Your vote and analysis are saved.':'Ready for review. You can still make changes.');
      }
      if(form.id==='renew'){
        const auth=await api('login',{...Object.fromEntries(new FormData(form)),resumeMember:v.me.id});token=auth.token;store(storageName(),token);
        dialog.close();await flush();
      }
    }catch(e){if(e.status===401&&!['entry','renew'].includes(form.id))expired();else fail(e,form);}
    finally{form.ariaBusy='false';}
  });
  document.addEventListener('input',event=>{
    if(event.target.closest('#work'))readWork();
    if(event.target.closest('#message'))unsent.set(v.day,event.target.value);
  });
  document.addEventListener('change',async event=>{
    try{
      if(event.target.id==='assignment')await refresh(Number(event.target.value));
      if(event.target.id==='admission')await control('admission',event.target.value);
    }catch(e){fail(e);if(e.status===401)expired();else draw();}
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape')document.body.classList.remove('show-nav');
    if(event.key==='Enter'&&event.target.closest('#message')&&!event.shiftKey&&!event.isComposing){event.preventDefault();event.target.form.requestSubmit();}
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)flush().catch(()=>{});else poll();});
  window.addEventListener('online',()=>{if(dirty)flush().catch(fail);else poll();});
  window.addEventListener('pagehide',()=>flush().catch(()=>{}));
  window.addEventListener('beforeunload',event=>{if(dirty){event.preventDefault();event.returnValue='';}});
  async function start(){
    if(!token)return enter(entryMode,code);
    try{await refresh(0,'resume');}
    catch(e){if(e.status===401||e.status===403||e.status===404)store(storageName(),'');await enter(entryMode,code);fail(e,document.querySelector('#entry'));}
  }
  start().finally(schedule);
})();
