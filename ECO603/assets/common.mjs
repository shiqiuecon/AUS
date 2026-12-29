export const data=window.ECO603;
export const url=path=>new URL(path,window.ECO603_BASE||location.href).href;
export const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function typeset(root=document.body){
 if(!window.renderMathInElement)return;
 // A label and its expression form one highlight target on every surface.
 for(const line of root.querySelectorAll('.concept-line:not(.equation-row)')){
  if(line.childElementCount)continue;
  const parts=line.textContent.split('\n');
  if(parts.length!==2||!parts[1].startsWith('\\('))continue;
  const label=document.createElement('span'),formula=document.createElement('span');
  label.className='equation-label';formula.className='equation-formula';
  label.textContent=parts[0];formula.textContent=parts[1];
  line.classList.add('equation-row');
  line.replaceChildren(label,formula);
 }
 window.renderMathInElement(root,{delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false,strict:'error',trust:false,ignoredTags:['script','noscript','style','textarea','pre','code'],errorCallback:(msg)=>{window.mathErrors??=[];window.mathErrors.push(msg);console.error(msg);}});
}
export function setupMap(){
 const dialog=document.querySelector('#map-dialog'),list=document.querySelector('#map-list');
 document.querySelector('#course-map').addEventListener('click',()=>{
  if(!list.childElementCount)list.innerHTML=data.course.map(c=>{const k=String(c.week).padStart(2,'0');return `<div class="map-row"><span>${k}</span><div><h3><a href="${url(`lesson.html?meeting=${k}&v=${data.revision}`)}">${escapeHTML(c.title)}</a></h3><p>${escapeHTML(c.question)}</p><p class="map-links"><a href="${url(`downloads/meeting_${k}_slides.pdf?v=${data.revision}`)}" download>Slides PDF</a> · <a href="${url(`transcript_${k}.html?v=${data.revision}`)}">Transcript</a> · <a href="${url(`practice.html?week=${c.week}&v=${data.revision}`)}">Practice</a></p></div><a href="${url(`lesson.html?meeting=${k}&v=${data.revision}`)}">Open lesson</a></div>`;}).join('');
  dialog.showModal();
 });
 document.querySelector('#close-map').addEventListener('click',()=>dialog.close());
 const toggle=document.querySelector('#transcript-toggle');
 if(!document.querySelector('.transcript')){toggle.hidden=true;}
}
setupMap();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>typeset());else typeset();

// Recorded slide numbers remain the stable keys for voice, diagrams and labs.
export function classLesson(original){
 const layout=original.classroom;
 const slides=layout.pages.map((item,i)=>{
  if(typeof item!=='number')return item;
  const s={...original.slides[item-1],study:item};
  if(i<layout.core)delete s.appendix;
  if(s.jump)s.jump=layout.pages.indexOf(s.jump)+1;
  return s;
 });
 return {...original,slides,connections:layout.connections,delivery:{...original.delivery,core:layout.core,blocks:layout.blocks}};
}

export function classTable(rows,print=false){
 const e=escapeHTML;
 return '<div class="grid-scroll"><table class="worked-grid">'+rows.map((row,i)=>'<tr>'+row.map((v,j)=>{
  if(!i||!j)return '<th scope="'+(!i?'col':'row')+'">'+e(v)+'</th>';
  if(!v.startsWith('?'))return '<td>'+e(v)+'</td>';
  const value=e(v.slice(1)),label=e(row[0]+' · '+rows[0][j]);
  return '<td>'+(print?'<b>'+value+'</b>':'<button class="cell-check" type="button" data-label="'+label+'" aria-label="'+label+'" aria-pressed="false" data-value="'+value+'">?</button>')+'</td>';
 }).join('')+'</tr>').join('')+'</table></div>';
}

/* The preceding conclusion and the next question are navigation, never part
   of an audio paragraph or an equation highlight. Keep them keyboard usable. */
export function pageThread(items) {
 return items.map(({label,text,href,to})=>{
  const content='<b>'+escapeHTML(label)+'</b><span>'+escapeHTML(text)+'</span>';
  if(to!=null)return '<button type="button" data-thread="'+Number(to)+'">'+content+'</button>';
  if(href)return '<a href="'+escapeHTML(href)+'">'+content+'</a>';
  return '<div>'+content+'</div>';
 }).join('');
}
