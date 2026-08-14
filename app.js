const DEFAULT_QUESTIONS = [
  'Are there any obstructions in the machine?',
  'Are the blades or wheels in good condition?',
  'Is there sufficient water supply?',
  'Is the machine fit for use?',
  'Is the surrounding area clear of hazards?',
  'Is the machine set to the correct size for the job?',
  'Are the lights, emergency-stop buttons and control panel in working order?',
  'Do the emergency stops correctly stop or disable the machine when tested?',
  'Is the machine structure free from damage, broken welds, dents or broken equipment?',
  'Are all guards in place, secure and displaying the correct warnings?',
  'Are all electrical connections, wiring and cables free from visible damage?',
  'Is the conveyor belt in good operational condition?'
];
const MACHINE_QUESTIONS={"Dropface Gluing": ["Is power supply functional?", "Are power cords in good condition?", "Are all emergency stops operational?", "Are all air lines in good condition?", "Is the taping table functional and in good condition?", "Is glue gun in good working order?", "Are all fans working and in good condition?", "Are all heat lamps working and in good condition?", "Is the surrounding area clear of hazards?", "Is your area clear and ready to start job?"], "4K Cutting": ["Is power supply functional?", "Are power cords where visible in good condition?", "Are all emergency stops operational?", "Are all guarding in place?", "Are there any obstructions in the machine?", "Is the correct blade fitted for required job?", "Is there sufficient water supply?", "Has the blade slide shaft been greased up?", "Is the pully belt in good condition?", "Is the guide set correctly for required job?", "Is the surrounding area clear of hazards?", "Is the machine fit for use?"], "Wash and Grind": ["Is power supply functional?", "Are power cords where visible in good condition?", "Are all emergency stops operational?", "Are all guarding in place?", "Are all air hoses, pressure hoses and water hoses in good condition?", "Are all wet grinders operational with sufficient water supply?", "Is the pressure washer in good condition and fit for use?", "Is the surrounding area clear of hazards?", "Is the area fit for operation."], "Mitring": ["Is power supply functional?", "Are power cords where visible in good condition?", "Are all emergency stops operational?", "Are all guarding in place?", "Are there any obstructions in the machine?", "Are the blades in good condition?", "Is there sufficient water on blades?", "Are the pressure rollers and guide in good working condition?", "Is the surrounding area clear of hazards?", "Is the conveyor belt working and in good condition?", "Is the machine fit for use?"], "Gangsaw 1": ["Is power supply functional?", "Are power cords where visible in good condition?", "Are all emergency stops operational?", "Are all guarding in place?", "Are there any obstructions in the machine?", "Are the blades in good condition?", "Is there sufficient water on blades?", "Are the pressure rollers and guide in good working condition?", "Is the surrounding area clear of hazards?", "Is the conveyor belt working and in good condition?", "Is the machine fit for use?"], "Gangsaw 2": ["Is power supply functional?", "Are power cords where visible in good condition?", "Are all emergency stops operational?", "Are all guarding in place?", "Are there any obstructions in the machine?", "Are the blades in good condition?", "Is there sufficient water on blades?", "Are the pressure rollers and guide in good working condition?", "Is the surrounding area clear of hazards?", "Is the conveyor belt working and in good condition?", "Is the machine fit for use?"], "Waterjet": ["Is power supply functional?", "Are power cords where visible in good condition?", "Are all emergency stops operational?", "Is the screen door in good condition?", "Are there any obstructions in the machine?", "Are the nozzle and tubes in good condition?", "Is there enough garnet? check last top up date.", "Is the surrounding area clear of hazards?", "Is the correct program selected to start job?", "Is the oil pump functional and turned on?", "Is the machine fit for use?"], "Edging": ["Is power supply functional?", "Are power cords where visible in good condition?", "Are all emergency stops operational?", "Are all guarding in place?", "Are there any obstructions in the machine?", "Is the correct grinding wheels fitted for required job?", "Is there sufficient water on grinding wheels?", "Are the pressure rollers wheels in good condition?", "Is the surrounding area clear of hazards?", "Is the conveyor belt working and in good condition?", "Is the machine free from all errors?", "Is the machine fit for use?"]};
const MACHINE_ALIASES={"dropfacegluingstation": "Dropface Gluing", "dropfacegluing": "Dropface Gluing", "4kcutting": "4K Cutting", "4kcut": "4K Cutting", "washgrind": "Wash and Grind", "washandgrind": "Wash and Grind", "mitremachine": "Mitring", "mitring": "Mitring", "mitre": "Mitring", "gangsaw1": "Gangsaw 1", "gangsaw2": "Gangsaw 2", "waterjet": "Waterjet", "waterjetmachine": "Waterjet", "edgingmachine": "Edging", "edging": "Edging", "multiheadedgingmachine": "Edging"};
let activeMachineQuestions=[];
function canonicalMachineName(name=''){const n=String(name).trim().toLowerCase().replace(/[^a-z0-9]/g,'');return MACHINE_ALIASES[n]||name}
async function loadQuestionsForMachine(machine){
 const canonical=canonicalMachineName(machine);let qs=[];
 if(canonical){try{const x=await cloud.from('precheck_machine_questions').select('position,question').eq('machine_name',canonical).eq('active',true).order('position');if(!x.error&&x.data?.length)qs=x.data.map(r=>r.question)}catch(e){console.warn(e)}}
 if(!qs.length)qs=MACHINE_QUESTIONS[canonical]||localList('questions',DEFAULT_QUESTIONS);
 activeMachineQuestions=qs;state.answers=qs.map(()=>({answer:'',comment:''}));renderChecklist()
}
function rememberMachine(){const v=$('#machineSelect')?.value;if(v)localStorage.setItem('precheck_last_machine',v)}
async function restoreRememberedMachine(){const el=$('#machineSelect'),v=localStorage.getItem('precheck_last_machine');if(v&&el&&[...el.options].some(o=>o.value===v))el.value=v;if(el?.value)await loadQuestionsForMachine(el.value)}

const DEFAULT_OPERATORS=['Ryan','Nat','Prince','Elsie','Hudson','King','George','Matt','Andrea','Recee','Tshering','Dhan'];
const DEFAULT_MACHINES=['Waterjet','Gangsaw 1','Mitring','Edging','Gangsaw 2','Wash and Chambering','Dropface Gluing','Skimmer Lids','Multi Head Edging Machine'];
const $=s=>document.querySelector(s);
const state={answers:[],signatures:{operator:false},signedAt:{operator:null}};
let db;
const SUPABASE_URL='https://jgtfmomuhdmrlqpgacjm.supabase.co';
const SUPABASE_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpndGZtb211aGRtcmxxcGdhY2ptIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE3MjQ2MjksImV4cCI6MjA3NzMwMDYyOX0._z4YJDFlDI88Q74Y5UWlki8bas6LdmQlgCbrKRppGvI';
const cloud=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
let realtimeChannel=null;


function localList(key,defaults){const v=JSON.parse(localStorage.getItem(key)||'null'); if(Array.isArray(v)) return v; localStorage.setItem(key,JSON.stringify(defaults)); return [...defaults];}
function saveList(key,list){localStorage.setItem(key,JSON.stringify(list)); refreshDropdowns(); renderManagers();}
function getQuestions(){return activeMachineQuestions.length?activeMachineQuestions:localList('questions',DEFAULT_QUESTIONS);}
function syncAnswersToQuestions(){const questions=getQuestions();state.answers=questions.map((_,i)=>state.answers[i]||{answer:'',comment:''});if(state.answers.length>questions.length)state.answers.length=questions.length;}
function esc(s=''){return String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));}
function todayISO(){return new Date().toISOString().slice(0,10)}
function nowTime(){return new Date().toTimeString().slice(0,5)}
function displayDate(d){return new Date(d+'T00:00:00').toLocaleDateString('en-AU',{weekday:'long',day:'2-digit',month:'long',year:'numeric'})}
function updateInspectionDay(){const d=$('#inspectionDate').value;$('#inspectionDay').textContent=d?new Date(d+'T00:00:00').toLocaleDateString('en-AU',{weekday:'long'}):'';}


async function cloudLists(){
  const [ops,machines,questions]=await Promise.all([
    cloud.from('precheck_operators').select('name').eq('active',true).order('name'),
    cloud.from('precheck_machines').select('name').eq('active',true).order('name'),
    cloud.from('precheck_questions').select('position,question').eq('active',true).order('position')
  ]);
  if(!ops.error&&ops.data?.length)localStorage.setItem('operators',JSON.stringify(ops.data.map(x=>x.name)));
  if(!machines.error&&machines.data?.length)localStorage.setItem('machines',JSON.stringify(machines.data.map(x=>x.name)));
  if(!questions.error&&questions.data?.length)localStorage.setItem('questions',JSON.stringify(questions.data.map(x=>x.question)));
  refreshDropdowns();
}
async function saveCloudInspection(r,doc){
  const hasIssue=r.answers.some(a=>a.answer==='No');
  const pdfBlob=doc.output('blob');
  const pdfPath=`${r.date}/${slug(r.machine)}/${r.id}.pdf`;
  const upload=await cloud.storage.from('precheck-files').upload(pdfPath,pdfBlob,{contentType:'application/pdf',upsert:true});
  if(upload.error) throw upload.error;
  const payload={id:r.id,machine:r.machine,operator:r.operator,inspection_date:r.date,questions:r.questions,answers:r.answers,
    general_comments:r.generalComments||null,operator_signature:r.operatorSignature,operator_signed_at:r.operatorSignedAt,
    pdf_path:pdfPath,has_issue:hasIssue,created_at:r.createdAt,updated_at:r.updatedAt};
  const saved=await cloud.from('precheck_inspections').insert(payload);
  if(saved.error) throw saved.error;
  r.pdfPath=pdfPath;r.hasIssue=hasIssue;
}
async function signedPdfUrl(path){
  const x=await cloud.storage.from('precheck-files').createSignedUrl(path,300);
  if(x.error)throw x.error; return x.data.signedUrl;
}
async function fetchCloudRecords(date=null){
  let q=cloud.from('precheck_inspections').select('*').order('created_at',{ascending:false});
  if(date)q=q.eq('inspection_date',date);
  const x=await q;if(x.error)throw x.error;return x.data||[];
}
function cloudRecordToLocal(r){return {id:r.id,machine:r.machine,operator:r.operator,date:r.inspection_date,questions:r.questions||[],answers:r.answers||[],
 generalComments:r.general_comments||'',operatorSignature:r.operator_signature||'',operatorSignedAt:r.operator_signed_at,
 createdAt:r.created_at,updatedAt:r.updated_at,pdfPath:r.pdf_path,hasIssue:r.has_issue};}
async function renderDashboard(){
  const date=$('#dashboardDate').value||todayISO(), search=($('#dashboardSearch').value||'').toLowerCase();
  try{
    const rows=await fetchCloudRecords(date);
    const filtered=rows.filter(r=>!search||r.machine.toLowerCase().includes(search)||r.operator.toLowerCase().includes(search));
    $('#statCompleted').textContent=rows.length;
    $('#statIssues').textContent=rows.filter(r=>r.has_issue).length;
    $('#statOperators').textContent=new Set(rows.map(r=>r.operator)).size;
    $('#statMachines').textContent=new Set(rows.map(r=>r.machine)).size;
    $('#dashboardUpdated').textContent=`${displayDate(date)} • Updated ${new Date().toLocaleTimeString('en-AU',{hour:'2-digit',minute:'2-digit'})}`;
    $('#dashboardList').innerHTML=filtered.length?filtered.map(r=>`<div class="dashboard-row ${r.has_issue?'issue':''}">
      <div class="person-cell"><div class="avatar">${esc((r.operator||'?').slice(0,1).toUpperCase())}</div><div><strong>${esc(r.operator)}</strong><div class="live-sub">${esc(r.machine)}</div></div></div>
      <div><span class="dash-status ${r.has_issue?'issue':'complete'}">${r.has_issue?'⚠ Issue':'✓ Completed'}</span></div>
      <div class="dashboard-time">${new Date(r.created_at).toLocaleTimeString('en-AU',{hour:'2-digit',minute:'2-digit'})}</div>
      <div class="dashboard-actions">${r.pdf_path?`<button class="secondary compact-btn" data-cloud-pdf="${esc(r.pdf_path)}">PDF</button>`:''}<button class="danger-outline compact-btn" data-dash-delete="${r.id}">Delete</button></div>
    </div>`).join(''):'<div class="empty dashboard-empty">No completed pre-checks for this date.</div>';
    document.querySelectorAll('[data-cloud-pdf]').forEach(b=>b.onclick=async()=>window.open(await signedPdfUrl(b.dataset.cloudPdf),'_blank'));
    document.querySelectorAll('[data-dash-delete]').forEach(b=>b.onclick=()=>deleteSavedInspection(b.dataset.dashDelete));
  }catch(e){$('#dashboardList').innerHTML='<div class="empty">Could not load live dashboard.</div>';console.error(e)}
}
function setupRealtime(){
  realtimeChannel=cloud.channel('factory-live')
    .on('postgres_changes',{event:'*',schema:'public',table:'precheck_inspections'},()=>{renderDashboard();renderHistory();renderOperationsDashboard()})
    .on('postgres_changes',{event:'*',schema:'public',table:'maintenance_jobs'},()=>{renderMaintenance();renderOperationsDashboard()})
    .on('postgres_changes',{event:'*',schema:'public',table:'inventory_items'},()=>{renderInventory();renderOperationsDashboard()})
    .on('postgres_changes',{event:'*',schema:'public',table:'factory_documents'},()=>renderDocuments())
    .subscribe();
}
async function setOnlineStatus(){
  const el=$('#onlineStatus');
  try{const x=await cloud.from('precheck_operators').select('id',{head:true,count:'exact'}).limit(1);if(x.error)throw x.error;el.textContent='● Live database connected';el.className='small online';}
  catch(e){el.textContent='● Offline — saves may stay on this device';el.className='small offline';}
}

function initDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open('PlantInspectionDB',1); req.onupgradeneeded=()=>{const d=req.result;if(!d.objectStoreNames.contains('inspections'))d.createObjectStore('inspections',{keyPath:'id'});};req.onsuccess=()=>{db=req.result;resolve()};req.onerror=()=>reject(req.error);});}
function putRecord(r){return new Promise((res,rej)=>{const tx=db.transaction('inspections','readwrite');tx.objectStore('inspections').put(r);tx.oncomplete=res;tx.onerror=()=>rej(tx.error);});}
function getRecords(){return new Promise((res,rej)=>{const req=db.transaction('inspections').objectStore('inspections').getAll();req.onsuccess=()=>res(req.result.sort((a,b)=>b.createdAt.localeCompare(a.createdAt)));req.onerror=()=>rej(req.error);});}
function getRecord(id){return new Promise((res,rej)=>{const req=db.transaction('inspections').objectStore('inspections').get(id);req.onsuccess=()=>res(req.result);req.onerror=()=>rej(req.error);});}
function deleteRecord(id){return new Promise((res,rej)=>{const tx=db.transaction('inspections','readwrite');tx.objectStore('inspections').delete(id);tx.oncomplete=res;tx.onerror=()=>rej(tx.error);});}

function refreshDropdowns(){
  const ops=localList('operators',DEFAULT_OPERATORS), machines=localList('machines',DEFAULT_MACHINES);
  const opVal=$('#operatorSelect').value,mVal=$('#machineSelect').value;
  $('#operatorSelect').innerHTML='<option value="">Select operator</option>'+ops.map(x=>`<option>${esc(x)}</option>`).join('');
  $('#machineSelect').innerHTML='<option value="">Select machine</option>'+machines.map(x=>`<option>${esc(x)}</option>`).join('');
  if(ops.includes(opVal))$('#operatorSelect').value=opVal;if(machines.includes(mVal))$('#machineSelect').value=mVal;
}
function renderChecklist(){
  const questions=getQuestions();syncAnswersToQuestions();
  $('#checklist').innerHTML=questions.map((q,i)=>{return `<div class="check-row" data-index="${i}"><div class="question">${i+1}. ${esc(q)}</div><div class="choice-group"><button type="button" class="choice yes" data-answer="Yes">Yes</button><button type="button" class="choice no" data-answer="No">No</button><button type="button" class="choice na" data-answer="N/A">N/A</button></div><div class="comment-wrap hidden"><input class="item-comment" placeholder="Comment required for No" /></div></div>`}).join('');
  document.querySelectorAll('.check-row').forEach(row=>{
    const i=+row.dataset.index;
    row.querySelectorAll('.choice').forEach(btn=>btn.onclick=()=>{
      state.answers[i].answer=btn.dataset.answer;
      row.querySelectorAll('.choice').forEach(b=>b.classList.toggle('selected',b===btn));
      const requiresComment=btn.dataset.answer==='No';
      row.classList.toggle('issue',requiresComment);
      row.querySelector('.comment-wrap').classList.toggle('hidden',!requiresComment && !state.answers[i].comment);
    });
    row.querySelector('.item-comment').oninput=e=>state.answers[i].comment=e.target.value;
  });
}
function setupSignature(canvasId,type){
  const c=document.getElementById(canvasId),ctx=c.getContext('2d');
  ctx.lineWidth=3;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#111';
  let drawing=false,last=null;
  const point=e=>{const r=c.getBoundingClientRect();return{x:(e.clientX-r.left)*(c.width/r.width),y:(e.clientY-r.top)*(c.height/r.height)}};
  const markSigned=()=>{state.signatures[type]=true;if(!state.signedAt[type])state.signedAt[type]=new Date().toISOString();updateSignedLabels();};
  c.addEventListener('pointerdown',e=>{e.preventDefault();drawing=true;c.setPointerCapture?.(e.pointerId);last=point(e);ctx.beginPath();ctx.arc(last.x,last.y,1.5,0,Math.PI*2);ctx.fillStyle='#111';ctx.fill();markSigned();},{passive:false});
  c.addEventListener('pointermove',e=>{if(!drawing)return;e.preventDefault();const p=point(e);ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.stroke();last=p;markSigned();},{passive:false});
  const end=e=>{if(!drawing)return;drawing=false;last=null;try{c.releasePointerCapture?.(e.pointerId)}catch(_){}};
  c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);c.addEventListener('lostpointercapture',()=>{drawing=false;last=null});
}
function clearSignature(id){
  const c=document.getElementById(id),ctx=c.getContext('2d');
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,c.width,c.height);ctx.restore();
  state.signatures.operator=false;state.signedAt.operator=null;updateSignedLabels();
}
function updateSignedLabels(){const el=$('#operatorSignedAt');el.textContent=state.signedAt.operator?'Signed '+new Date(state.signedAt.operator).toLocaleString('en-AU'):'Not signed';}

async function refreshSettingsFromCloud(){
  await cloudLists();
  renderManagers();
}
function settingsTable(key){return key==='operators'?'precheck_operators':key==='machines'?'precheck_machines':'precheck_questions';}
async function deleteSettingItem(key,name,index){
  const table=settingsTable(key);
  let query=cloud.from(table).delete();
  query=key==='questions'?query.eq('position',index+1):query.eq('name',name);
  const result=await query;
  if(result.error)throw result.error;
  if(key==='questions'){
    const remaining=localList('questions',DEFAULT_QUESTIONS).filter((_,i)=>i!==index);
    // Rebuild question positions safely so ordering remains 1..N.
    const delAll=await cloud.from('precheck_questions').delete().gte('position',1);
    if(delAll.error)throw delAll.error;
    if(remaining.length){
      const ins=await cloud.from('precheck_questions').insert(remaining.map((question,i)=>({position:i+1,question,active:true})));
      if(ins.error)throw ins.error;
    }
  }
  await refreshSettingsFromCloud();
  if(key==='questions'){state.answers=[];renderChecklist();}
}
function renderManagers(){
  const render=(key,container,defaults)=>{const list=localList(key,defaults);$(container).innerHTML=list.map((n,i)=>`<div class="manager-item"><span>${esc(n)}</span><button type="button" class="danger-outline" data-key="${key}" data-i="${i}">Delete</button></div>`).join('');};
  render('operators','#operatorManager',DEFAULT_OPERATORS);
  render('machines','#machineManager',DEFAULT_MACHINES);
  render('questions','#questionManager',DEFAULT_QUESTIONS);
  document.querySelectorAll('.manager-item button').forEach(b=>b.onclick=async()=>{
    const key=b.dataset.key,list=localList(key,key==='questions'?DEFAULT_QUESTIONS:[]),i=+b.dataset.i,name=list[i];
    const message=key==='questions'?`Delete this checklist item?\n\n${name}\n\nOld saved inspections will not be changed.`:`Delete ${name}? Old inspections will not be changed.`;
    if(!confirm(message))return;
    b.disabled=true;
    try{await deleteSettingItem(key,name,i)}
    catch(e){console.error(e);alert('Could not delete this setting: '+e.message)}
    finally{b.disabled=false}
  });
}
async function addName(key,input){
  const el=$(input),name=el.value.trim();if(!name)return;
  const defaults=key==='questions'?DEFAULT_QUESTIONS:[];
  const list=localList(key,defaults);
  if(list.some(x=>x.toLowerCase()===name.toLowerCase()))return alert(key==='questions'?'That checklist item already exists.':'That name already exists.');
  const table=settingsTable(key);
  const payload=key==='questions'?{position:list.length+1,question:name,active:true}:{name,active:true};
  const result=await cloud.from(table).insert(payload);
  if(result.error)return alert('Could not add this setting: '+result.error.message);
  el.value='';
  await refreshSettingsFromCloud();
  if(key==='questions'){state.answers=[];renderChecklist();}
}

function validate(){
  if(fieldRequired('machine')&&!$('#machineSelect').value)return 'Select a machine.';
  if(fieldRequired('operator')&&!$('#operatorSelect').value)return 'Select an operator.';
  const unanswered=state.answers.findIndex(a=>!a.answer);if(unanswered>=0)return `Answer checklist item ${unanswered+1}.`;
  const bad=state.answers.findIndex(a=>a.answer==='No'&&!a.comment.trim());if(bad>=0)return `Enter a comment for checklist item ${bad+1}.`;
  if(fieldRequired('operator_signature')&&!state.signatures.operator)return 'Operator signature is required.';
  return '';
}
function slug(s){return s.trim().replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'')}
function collectRecord(id){return {id:id||crypto.randomUUID(),machine:$('#machineSelect').value,operator:$('#operatorSelect').value,date:$('#inspectionDate').value,questions:structuredClone(getQuestions()),answers:structuredClone(state.answers),generalComments:$('#generalComments').value.trim(),operatorSignature:$('#operatorSignature').toDataURL('image/png'),operatorSignedAt:state.signedAt.operator,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};}

function buildPDF(r){
  const {jsPDF}=window.jspdf;
  const doc=new jsPDF({orientation:'portrait',unit:'mm',format:'a4'});
  const margin=9,pageW=210,contentW=192;
  let y=10;

  doc.setFont('helvetica','bold');doc.setFontSize(15);
  doc.text('Plant Inspection Checklist',pageW/2,y,{align:'center'});y+=6;
  doc.setFontSize(8.5);doc.setFont('helvetica','normal');
  const info=[['Machine',r.machine],['Inspected By',r.operator],['Date',displayDate(r.date)]];
  info.forEach(([k,v],i)=>{const x=margin+i*64;doc.setFont('helvetica','bold');doc.text(k+':',x,y);doc.setFont('helvetica','normal');doc.text(String(v),x+18,y,{maxWidth:44});});
  y+=5;

  const widths=[96,11,11,11,63];
  const heads=['Inspection Item','Yes','No','N/A','Comments'];
  let x=margin;
  doc.setFillColor(230,238,245);doc.rect(margin,y,contentW,6,'F');
  doc.setFont('helvetica','bold');doc.setFontSize(7.6);
  heads.forEach((h,i)=>{doc.rect(x,y,widths[i],6);doc.text(h,x+1.5,y+4.2);x+=widths[i]});
  y+=6;

  const recordQuestions=Array.isArray(r.questions)&&r.questions.length?r.questions:getQuestions();
  doc.setFontSize(7.1);
  r.answers.forEach((a,i)=>{
    const q=recordQuestions[i]||`Checklist item ${i+1}`;
    const lines=doc.splitTextToSize(`${i+1}. ${q}`,widths[0]-3).slice(0,2);
    const comments=doc.splitTextToSize(a.comment||'',widths[4]-3).slice(0,2);
    const h=Math.max(7,Math.max(lines.length,comments.length)*3.1+2);
    const issueAnswer=a.answer==='No';
    if(issueAnswer){doc.setFillColor(255,235,235);doc.rect(margin,y,contentW,h,'F');}
    x=margin;for(let c=0;c<widths.length;c++){doc.rect(x,y,widths[c],h);x+=widths[c];}
    doc.setFont('helvetica','normal');doc.text(lines,margin+1.5,y+3.3);
    ['Yes','No','N/A'].forEach((m,j)=>{if(a.answer===m){doc.setFont('helvetica','bold');doc.text('X',margin+widths[0]+j*11+5.5,y+4.2,{align:'center'});}});
    doc.setFont('helvetica','normal');if(comments.length)doc.text(comments,margin+widths[0]+33+1.5,y+3.3);
    y+=h;
  });

  y+=4;
  doc.setFontSize(10);doc.setFont('helvetica','bold');doc.text('Daily Operator Sign-Off',margin,y);y+=5;
  doc.setFontSize(7.8);
  doc.text('General Comments:',margin,y);doc.setFont('helvetica','normal');
  const general=doc.splitTextToSize(r.generalComments||'—',125).slice(0,2);
  doc.text(general,margin+28,y);y+=Math.max(5,general.length*3.6);
  doc.setFont('helvetica','bold');doc.text(`Operator: ${r.operator}`,margin,y);y+=2;
  const sigH=Math.min(21,Math.max(14,278-y));
  doc.rect(margin,y,78,sigH);
  if(r.operatorSignature)doc.addImage(r.operatorSignature,'PNG',margin+2,y+1.5,74,sigH-3);
  doc.setFontSize(7);doc.setFont('helvetica','normal');
  doc.text(r.operatorSignedAt?new Date(r.operatorSignedAt).toLocaleString('en-AU'):'',margin+82,y+5);
  footer(doc,r);
  return doc;
}
function footer(doc,r){const pages=doc.getNumberOfPages();doc.setPage(pages);doc.setFontSize(8);doc.setTextColor(100);doc.text(`${r.machine} • ${displayDate(r.date)}`,12,291);doc.text(`Page ${pages}`,198,291,{align:'right'});doc.setTextColor(0);}
function pdfBlobData(doc){return doc.output('datauristring');}
function dataUriToBlob(uri){
  const parts=uri.split(','),meta=parts[0]||'',data=parts[1]||'';
  const mime=(meta.match(/data:([^;]+)/)||[])[1]||'application/pdf';
  const binary=meta.includes(';base64')?atob(data):decodeURIComponent(data);
  const bytes=new Uint8Array(binary.length);
  for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
  return new Blob([bytes],{type:mime});
}
function openPDFBlob(blob,previewWindow=null){
  const url=URL.createObjectURL(blob);
  if(previewWindow && !previewWindow.closed){
    previewWindow.location.replace(url);
  }else{
    window.open(url,'_blank','noopener');
  }
  setTimeout(()=>URL.revokeObjectURL(url),300000);
  return true;
}
async function openDataUri(uri,previewWindow=null){return openPDFBlob(dataUriToBlob(uri),previewWindow);}
async function openPDFDoc(doc,previewWindow=null){return openPDFBlob(doc.output('blob'),previewWindow);}

async function saveInspection(){
  const error=validate();if(error)return alert(error);
  const btn=$('#saveBtn');btn.disabled=true;btn.textContent='Saving…';
  try{
    const r=collectRecord();if(!window.jspdf?.jsPDF){await new Promise((ok,bad)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js';s.onload=ok;s.onerror=()=>bad(new Error('PDF library could not load. Check internet and refresh.'));document.head.appendChild(s)})}const doc=buildPDF(r);r.pdfData=pdfBlobData(doc);
    await saveCloudInspection(r,doc);
    await putRecord(r);
    alert('Inspection saved online successfully. The live dashboard has been updated.');
    await resetForm(true);
  }catch(e){
    console.error(e);alert('Could not save the inspection: '+e.message);
  }finally{btn.disabled=false;btn.textContent='Complete Inspection & Auto Save';}
}
async function resetForm(keepMachine=false){
  const machine=$('#machineSelect').value;
  ['generalComments'].forEach(id=>$('#'+id).value='');
  $('#inspectionDate').value=todayISO();updateInspectionDay();clearSignature('operatorSignature');
  $('#operatorSelect').value='';
  if(keepMachine&&machine){
    $('#machineSelect').value=machine;rememberMachine();
    await loadQuestionsForMachine(machine);
  }else{
    $('#machineSelect').value='';
    activeMachineQuestions=[];
    state.answers=getQuestions().map(()=>({answer:'',comment:''}));
    renderChecklist();
  }
  window.scrollTo({top:0,behavior:'smooth'});
}


async function exportBackup(){
  try{
    const backup={
      version:1,
      exportedAt:new Date().toISOString(),
      operators:localList('operators',DEFAULT_OPERATORS),
      machines:localList('machines',DEFAULT_MACHINES),
      questions:getQuestions(),
      inspections:await getRecords()
    };
    const blob=new Blob([JSON.stringify(backup,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');
    a.href=url;
    a.download=`Plant-Inspection-Backup-${todayISO()}.json`;
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),2000);
  }catch(e){console.error(e);alert('Could not create backup: '+e.message);}
}

async function importBackup(file){
  try{
    const data=JSON.parse(await file.text());
    if(!data||!Array.isArray(data.inspections))throw new Error('Invalid backup file');
    if(Array.isArray(data.operators))localStorage.setItem('operators',JSON.stringify(data.operators));
    if(Array.isArray(data.machines))localStorage.setItem('machines',JSON.stringify(data.machines));
    if(Array.isArray(data.questions))localStorage.setItem('questions',JSON.stringify(data.questions));
    for(const r of data.inspections)await putRecord(r);
    refreshDropdowns();renderManagers();
    alert(`Backup restored successfully (${data.inspections.length} inspections).`);
  }catch(e){console.error(e);alert('Could not restore backup: '+e.message);}
}


function safeFilePart(value=''){
  return String(value).trim().replace(/[\\/:*?"<>|]+/g,'-').replace(/\s+/g,' ').slice(0,80) || 'Unknown';
}
function triggerBlobDownload(blob,filename){
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),3000);
}
function setBulkProgress(message,visible=true){
  const el=$('#bulkProgress');
  if(!el)return;
  el.textContent=message;
  el.classList.toggle('hidden',!visible);
}
async function downloadPdfZip(records,button,zipLabel='Plant-Inspection-PDFs'){
  const withPdf=(records||[]).filter(r=>r.pdfPath||r.pdf_path);
  if(!withPdf.length)return alert('No online PDFs found for the selected records.');
  if(typeof JSZip==='undefined')return alert('ZIP download library did not load. Check the internet connection and try again.');
  const original=button?.textContent||'Download PDFs (.ZIP)';
  if(button){button.disabled=true;button.textContent='Preparing ZIP…';}
  setBulkProgress(`Preparing 0 of ${withPdf.length} PDFs…`);
  try{
    const zip=new JSZip();
    const used=new Set();
    for(let i=0;i<withPdf.length;i++){
      const r=withPdf[i];
      const path=r.pdfPath||r.pdf_path;
      setBulkProgress(`Downloading ${i+1} of ${withPdf.length}: ${r.operator} — ${r.machine}`);
      if(button)button.textContent=`${i+1}/${withPdf.length} PDFs…`;
      const dl=await cloud.storage.from('precheck-files').download(path);
      if(dl.error)throw new Error(`Could not download ${r.operator} / ${r.machine}: ${dl.error.message}`);
      const date=r.date||r.inspection_date||'No-Date';
      const base=`${date}_${safeFilePart(r.operator)}_${safeFilePart(r.machine)}`;
      let name=`${base}.pdf`,n=2;
      while(used.has(name)){name=`${base}_${n++}.pdf`;}
      used.add(name);
      zip.file(name,dl.data);
    }
    setBulkProgress('Creating ZIP file…');
    if(button)button.textContent='Creating ZIP…';
    const blob=await zip.generateAsync({type:'blob',compression:'DEFLATE',compressionOptions:{level:6}});
    triggerBlobDownload(blob,`${zipLabel}-${todayISO()}.zip`);
    setBulkProgress(`Done — ${withPdf.length} PDFs packed into one ZIP.`);
    setTimeout(()=>setBulkProgress('',false),5000);
  }catch(e){
    console.error(e);
    setBulkProgress('',false);
    alert('Could not create the PDF ZIP: '+e.message);
  }finally{
    if(button){button.disabled=false;button.textContent=original;}
  }
}
async function getHistoryFilteredCloudRecords(){
  const all=(await fetchCloudRecords()).map(cloudRecordToLocal);
  const q=($('#historySearch')?.value||'').toLowerCase();
  const d=$('#historyDate')?.value||'';
  return all.filter(r=>(!q||r.machine.toLowerCase().includes(q)||r.operator.toLowerCase().includes(q))&&(!d||r.date===d));
}
async function downloadHistoryPdfZip(){
  const btn=$('#historyDownloadAllBtn');
  try{
    const records=await getHistoryFilteredCloudRecords();
    const date=$('#historyDate').value;
    const label=date?`Plant-Inspection-PDFs-${date}`:'Plant-Inspection-PDFs-All';
    await downloadPdfZip(records,btn,label);
  }catch(e){console.error(e);alert('Could not load the online inspection list: '+e.message);}
}
async function downloadDashboardPdfZip(){
  const btn=$('#dashboardDownloadAllBtn');
  try{
    const date=$('#dashboardDate').value||todayISO();
    const search=($('#dashboardSearch').value||'').toLowerCase();
    const rows=await fetchCloudRecords(date);
    const records=rows.map(cloudRecordToLocal).filter(r=>!search||r.machine.toLowerCase().includes(search)||r.operator.toLowerCase().includes(search));
    await downloadPdfZip(records,btn,`Plant-Inspection-PDFs-${date}`);
  }catch(e){console.error(e);alert('Could not load the dashboard PDFs: '+e.message);}
}


async function deleteSavedInspection(id){
  try{
    const x=await cloud.from('precheck_inspections').select('*').eq('id',id).maybeSingle();if(x.error)throw x.error;const record=x.data;if(!record)return alert('Inspection was not found online.');
    if(!confirm(`Delete this saved inspection?\n\n${record.operator} — ${record.machine} — ${record.inspection_date}\n\nThis permanently deletes the record and PDF.`))return;
    await adminAction('inspection_delete',{id});await deleteRecord(id).catch(()=>{});await renderHistory();await renderOperationsDashboard();
  }catch(e){if(e.message!=='Admin action cancelled')alert('Could not delete the inspection: '+e.message)}
}

async function renderHistory(){
  let records=[];
  try{records=(await fetchCloudRecords()).map(cloudRecordToLocal)}catch(e){records=await getRecords()}
  const q=$('#historySearch').value.toLowerCase(),d=$('#historyDate').value;
  const filtered=records.filter(r=>(!q||r.machine.toLowerCase().includes(q)||r.operator.toLowerCase().includes(q))&&(!d||r.date===d));
  $('#historyList').innerHTML=filtered.length?filtered.map(r=>{const hasIssue=r.hasIssue??(Array.isArray(r.answers)&&r.answers.some(a=>a.answer==='No'));return `<div class="history-item ${hasIssue?'fail':''}"><div><strong>${esc(r.machine)}</strong> <span class="status-pill ${hasIssue?'fail':'pass'}">${hasIssue?'Issues Found':'Completed'}</span><div class="history-meta">${displayDate(r.date)} • ${esc(r.operator)}</div></div><div class="history-actions"><button type="button" class="secondary" data-pdf="${r.id}">PDF</button><button type="button" class="danger-outline" data-delete-inspection="${r.id}">Delete</button></div></div>`}).join(''):'<div class="empty">No saved inspections found.</div>';
  document.querySelectorAll('[data-pdf]').forEach(b=>b.onclick=async()=>{
    try{
      const r=records.find(x=>x.id===b.dataset.pdf);
      if(r?.pdfPath){window.open(await signedPdfUrl(r.pdfPath),'_blank');return}
      const local=await getRecord(b.dataset.pdf);if(!local?.pdfData)throw new Error('PDF not found');await openDataUri(local.pdfData);
    }catch(e){console.error(e);alert('Could not open the PDF: '+e.message)}
  });  document.querySelectorAll('[data-delete-inspection]').forEach(b=>b.onclick=()=>deleteSavedInspection(b.dataset.deleteInspection));
}



// ===== Admin Control Centre v8 =====
let adminPinSession='';
let fieldConfig={};
let inventoryCategories=[];
let inventoryUnits=[];

async function adminPinIsSet(){const x=await cloud.rpc('admin_pin_is_set');if(x.error)throw x.error;return x.data===true}
async function verifyAdminPin(pin){const x=await cloud.rpc('admin_verify_pin',{p_pin:String(pin||'')});if(x.error)throw x.error;return x.data===true}
function closePinDialog(result=false){const d=$('#adminPinDialog');if(d.open)d.close(result?'ok':'cancel')}
async function ensureAdminUnlocked(reason='admin settings'){
  if(adminPinSession&&await verifyAdminPin(adminPinSession).catch(()=>false))return true;
  const isSet=await adminPinIsSet();
  return await new Promise(resolve=>{
    const dlg=$('#adminPinDialog'),title=$('#pinDialogTitle'),help=$('#pinDialogHelp'),input=$('#adminPinInput'),err=$('#pinError'),confirm=$('#confirmPinBtn'),cancel=$('#cancelPinBtn');
    err.classList.add('hidden');err.textContent='';input.value='';
    title.textContent=isSet?'Admin PIN':'Create Admin PIN';
    help.textContent=isSet?`Enter the admin PIN to ${reason}.`:'Create a PIN (minimum 4 digits). This protects edits and deletions on every device.';
    confirm.textContent=isSet?'Unlock':'Create PIN';
    const cleanup=()=>{confirm.onclick=null;cancel.onclick=null;input.onkeydown=null};
    cancel.onclick=()=>{cleanup();dlg.close();resolve(false)};
    confirm.onclick=async()=>{
      const pin=input.value.trim();if(pin.length<4){err.textContent='PIN must be at least 4 digits.';err.classList.remove('hidden');return}
      confirm.disabled=true;
      try{
        if(isSet){if(!await verifyAdminPin(pin))throw new Error('Incorrect PIN')}
        else {const s=await cloud.rpc('admin_set_initial_pin',{p_pin:pin});if(s.error)throw s.error}
        adminPinSession=pin;cleanup();dlg.close();resolve(true)
      }catch(e){err.textContent=e.message||String(e);err.classList.remove('hidden')}
      finally{confirm.disabled=false}
    };
    input.onkeydown=e=>{if(e.key==='Enter')confirm.click()};
    dlg.showModal();setTimeout(()=>input.focus(),80)
  })
}
async function adminAction(action,payload={}){
  if(!await ensureAdminUnlocked('make this change'))throw new Error('Admin action cancelled');
  const x=await cloud.functions.invoke('factory-admin',{body:{pin:adminPinSession,action,payload}});
  if(x.error){adminPinSession='';throw new Error(x.error.message||'Admin request failed')}
  if(x.data?.error){if(/pin/i.test(x.data.error))adminPinSession='';throw new Error(x.data.error)}
  return x.data?.data;
}

async function loadFieldConfig(){
  const x=await cloud.from('system_field_config').select('*').order('sort_order');if(x.error){console.warn(x.error);return}
  fieldConfig=Object.fromEntries((x.data||[]).map(r=>[r.field_key,r]));applyFieldConfig();renderFieldConfigManager()
}
function fieldRule(key){return fieldConfig[key]||{enabled:true,required:false,label:key}}
function fieldEnabled(key){return fieldRule(key).enabled!==false}
function fieldRequired(key){return fieldEnabled(key)&&fieldRule(key).required===true}
function applyFieldConfig(){
  document.querySelectorAll('[data-field-key]').forEach(el=>{const key=el.dataset.fieldKey,c=fieldRule(key);el.classList.toggle('config-hidden',c.enabled===false);const label=el.querySelector('.field-label');if(label&&c.label)label.textContent=c.label});
  const sig=$('#signatureRequiredBadge');if(sig){sig.textContent=fieldRequired('operator_signature')?'Required':'Optional';sig.className=fieldRequired('operator_signature')?'required':'optional'}
  [['machineSelect','machine'],['operatorSelect','operator'],['inspectionDate','inspection_date']].forEach(([id,key])=>{const el=$('#'+id);if(el)el.required=fieldRequired(key)})
}
function renderFieldConfigManager(){
  const rows=Object.values(fieldConfig).sort((a,b)=>a.sort_order-b.sort_order);
  const el=$('#fieldConfigManager');if(!el)return;
  el.innerHTML=rows.map(r=>`<div class="config-row" data-config-key="${esc(r.field_key)}"><div class="config-label"><input class="config-label-input" value="${esc(r.label)}"></div><label class="toggle-line"><input type="checkbox" class="config-enabled" ${r.enabled?'checked':''}> Show</label><label class="toggle-line"><input type="checkbox" class="config-required" ${r.required?'checked':''}> Required</label><button type="button" class="primary compact-btn config-save">Save</button></div>`).join('');
  el.querySelectorAll('.config-save').forEach(b=>b.onclick=async()=>{const row=b.closest('.config-row'),key=row.dataset.configKey,payload={field_key:key,label:row.querySelector('.config-label-input').value.trim(),enabled:row.querySelector('.config-enabled').checked,required:row.querySelector('.config-required').checked,sort_order:fieldConfig[key]?.sort_order||0};try{await adminAction('field_config_update',payload);await loadFieldConfig()}catch(e){alert(e.message)}})
}

async function loadInventorySetup(){
  const [c,u]=await Promise.all([cloud.from('inventory_categories').select('*').order('name'),cloud.from('inventory_units').select('*').order('name')]);
  if(!c.error)inventoryCategories=c.data||[];if(!u.error)inventoryUnits=u.data||[];renderInventorySetup();populateInventorySetupDropdowns()
}
function populateInventorySetupDropdowns(){
  const cat=$('#inventoryCategory'),unit=$('#inventoryUnit');
  if(cat){const cur=cat.value;cat.innerHTML='<option value="">Uncategorised</option>'+inventoryCategories.filter(x=>x.active).map(x=>`<option>${esc(x.name)}</option>`).join('');if([...cat.options].some(o=>o.value===cur))cat.value=cur}
  if(unit){const cur=unit.value;unit.innerHTML=inventoryUnits.filter(x=>x.active).map(x=>`<option>${esc(x.name)}</option>`).join('');if([...unit.options].some(o=>o.value===cur))unit.value=cur;else if([...unit.options].some(o=>o.value==='ea'))unit.value='ea'}
}
function editableSetupRow(type,r){return `<div class="editable-row"><input value="${esc(r.name)}" data-setup-name><div class="editable-actions"><button class="secondary compact-btn" data-setup-save="${type}" data-id="${r.id}">Save</button><button class="danger-outline compact-btn" data-setup-delete="${type}" data-id="${r.id}">Delete</button></div></div>`}
function renderInventorySetup(){
  if($('#inventoryCategoryManager'))$('#inventoryCategoryManager').innerHTML=inventoryCategories.map(r=>editableSetupRow('category',r)).join('');
  if($('#inventoryUnitManager'))$('#inventoryUnitManager').innerHTML=inventoryUnits.map(r=>editableSetupRow('unit',r)).join('');
  document.querySelectorAll('[data-setup-save]').forEach(b=>b.onclick=async()=>{const row=b.closest('.editable-row'),name=row.querySelector('[data-setup-name]').value.trim();if(!name)return;try{await adminAction(b.dataset.setupSave+'_upsert',{id:Number(b.dataset.id),name});await loadInventorySetup()}catch(e){alert(e.message)}});
  document.querySelectorAll('[data-setup-delete]').forEach(b=>b.onclick=async()=>{if(!confirm('Delete this '+b.dataset.setupDelete+'?'))return;try{await adminAction(b.dataset.setupDelete+'_delete',{id:Number(b.dataset.id)});await loadInventorySetup()}catch(e){alert(e.message)}})
}

async function loadAdminOperatorsMachines(){
  const [o,m]=await Promise.all([cloud.from('precheck_operators').select('*').order('name'),cloud.from('precheck_machines').select('*').order('name')]);
  const ops=o.data||[],machines=m.data||[];
  $('#adminOperatorList').innerHTML=ops.map(r=>`<div class="editable-row"><input value="${esc(r.name)}" data-admin-name><div class="editable-actions"><button class="secondary compact-btn" data-op-save="${r.id}">Save</button><button class="danger-outline compact-btn" data-op-delete="${r.id}">Delete</button></div></div>`).join('');
  $('#adminMachineList').innerHTML=machines.map(r=>`<div class="editable-row"><input value="${esc(r.name)}" data-admin-name><div class="editable-actions"><button class="secondary compact-btn" data-machine-save="${r.id}">Save</button><button class="danger-outline compact-btn" data-machine-delete="${r.id}">Delete</button></div></div>`).join('');
  $('#questionMachineSelect').innerHTML=machines.map(r=>`<option>${esc(r.name)}</option>`).join('');
  document.querySelectorAll('[data-op-save]').forEach(b=>b.onclick=async()=>{try{await adminAction('operator_upsert',{id:Number(b.dataset.opSave),name:b.closest('.editable-row').querySelector('[data-admin-name]').value.trim()});await loadAdminOperatorsMachines();await cloudLists()}catch(e){alert(e.message)}});
  document.querySelectorAll('[data-op-delete]').forEach(b=>b.onclick=async()=>{if(!confirm('Delete this operator? Old records stay unchanged.'))return;try{await adminAction('operator_delete',{id:Number(b.dataset.opDelete)});await loadAdminOperatorsMachines();await cloudLists()}catch(e){alert(e.message)}});
  document.querySelectorAll('[data-machine-save]').forEach(b=>b.onclick=async()=>{try{await adminAction('machine_upsert',{id:Number(b.dataset.machineSave),name:b.closest('.editable-row').querySelector('[data-admin-name]').value.trim()});await loadAdminOperatorsMachines();await cloudLists();fillModuleMachineSelects()}catch(e){alert(e.message)}});
  document.querySelectorAll('[data-machine-delete]').forEach(b=>b.onclick=async()=>{if(!confirm('Delete this machine? Old records stay unchanged.'))return;try{await adminAction('machine_delete',{id:Number(b.dataset.machineDelete)});await loadAdminOperatorsMachines();await cloudLists();fillModuleMachineSelects()}catch(e){alert(e.message)}});
  await renderMachineQuestionEditor()
}
async function renderMachineQuestionEditor(){
  const machine=$('#questionMachineSelect')?.value;if(!machine)return;
  const x=await cloud.from('precheck_machine_questions').select('*').eq('machine_name',canonicalMachineName(machine)).order('position');
  const rows=x.data||[],el=$('#machineQuestionEditor');if(!el)return;
  el.innerHTML=rows.map((r,i)=>`<div class="question-edit-row"><span class="question-pos">${i+1}</span><textarea data-question-text rows="2">${esc(r.question)}</textarea><div class="question-row-actions"><button class="secondary compact-btn" data-q-up="${r.id}" ${i===0?'disabled':''}>↑</button><button class="secondary compact-btn" data-q-down="${r.id}" ${i===rows.length-1?'disabled':''}>↓</button><button class="primary compact-btn" data-q-save="${r.id}">Save</button><button class="danger-outline compact-btn" data-q-delete="${r.id}">Delete</button></div></div>`).join('')||'<div class="empty">No machine-specific questions yet.</div>';
  document.querySelectorAll('[data-q-save]').forEach(b=>b.onclick=async()=>{const r=rows.find(x=>String(x.id)===b.dataset.qSave);try{await adminAction('question_upsert',{id:r.id,machine_name:r.machine_name,position:r.position,question:b.closest('.question-edit-row').querySelector('[data-question-text]').value.trim(),active:true});await renderMachineQuestionEditor()}catch(e){alert(e.message)}});
  document.querySelectorAll('[data-q-delete]').forEach(b=>b.onclick=async()=>{if(!confirm('Delete this question?'))return;try{await adminAction('question_delete',{id:Number(b.dataset.qDelete)});await normalizeQuestionPositions(machine);await renderMachineQuestionEditor()}catch(e){alert(e.message)}});
  const move=async(id,dir)=>{const idx=rows.findIndex(r=>String(r.id)===String(id)),other=rows[idx+dir];if(idx<0||!other)return;const a=rows[idx];try{await adminAction('question_upsert',{id:a.id,machine_name:a.machine_name,position:9999,question:a.question,active:a.active});await adminAction('question_upsert',{id:other.id,machine_name:other.machine_name,position:a.position,question:other.question,active:other.active});await adminAction('question_upsert',{id:a.id,machine_name:a.machine_name,position:other.position,question:a.question,active:a.active});await renderMachineQuestionEditor()}catch(e){alert(e.message)}};
  document.querySelectorAll('[data-q-up]').forEach(b=>b.onclick=()=>move(b.dataset.qUp,-1));document.querySelectorAll('[data-q-down]').forEach(b=>b.onclick=()=>move(b.dataset.qDown,1))
}
async function normalizeQuestionPositions(machine){const x=await cloud.from('precheck_machine_questions').select('*').eq('machine_name',canonicalMachineName(machine)).order('position');for(let i=0;i<(x.data||[]).length;i++){const r=x.data[i];if(r.position!==i+1)await adminAction('question_upsert',{id:r.id,machine_name:r.machine_name,position:i+1,question:r.question,active:r.active})}}

async function openAdminSettings(){if(!await ensureAdminUnlocked('open Settings'))return;await Promise.all([loadFieldConfig(),loadInventorySetup(),loadAdminOperatorsMachines()]);$('#settingsDialog').showModal()}
function setupAdminTabs(){document.querySelectorAll('[data-admin-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-admin-tab]').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('[data-admin-pane]').forEach(p=>p.classList.toggle('hidden',p.dataset.adminPane!==b.dataset.adminTab))})}

// ===== Factory Operations Modules v7 =====
let maintenanceCache=[], inventoryCache=[], documentsCache=[];

function machineOptionsHtml(includeBlank=true){
  const machines=localList('machines',DEFAULT_MACHINES);
  return (includeBlank?'<option value="">Select machine</option>':'')+machines.map(m=>`<option>${esc(m)}</option>`).join('');
}
function fillModuleMachineSelects(){
  ['#maintMachine','#documentMachine'].forEach((sel,i)=>{const el=$(sel);if(el)el.innerHTML=(i===1?'<option value="">All / General</option>':'<option value="">Select machine</option>')+localList('machines',DEFAULT_MACHINES).map(m=>`<option>${esc(m)}</option>`).join('')});
}
function fmtDateTime(v){return v?new Date(v).toLocaleString('en-AU',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):'—'}
function fmtDateOnly(v){return v?new Date(v+'T00:00:00').toLocaleDateString('en-AU',{day:'2-digit',month:'short',year:'numeric'}):'—'}
function priorityClass(p){return String(p||'').toLowerCase().replace(/\s+/g,'-')}

async function fetchMaintenance(){
  const x=await cloud.from('maintenance_jobs').select('*').order('created_at',{ascending:false});
  if(x.error)throw x.error;maintenanceCache=x.data||[];return maintenanceCache;
}
async function renderMaintenance(){
  try{
    const rows=await fetchMaintenance();
    const q=($('#maintenanceSearch')?.value||'').toLowerCase(),status=$('#maintenanceStatusFilter')?.value||'';
    const filtered=rows.filter(r=>(!status||r.status===status)&&(!q||[r.machine,r.title,r.assigned_to,r.notes].some(v=>String(v||'').toLowerCase().includes(q))));
    $('#maintOpenCount').textContent=rows.filter(r=>r.status!=='Completed').length;
    $('#maintHighCount').textContent=rows.filter(r=>r.status!=='Completed'&&['High','Critical'].includes(r.priority)).length;
    const today=todayISO();$('#maintDueCount').textContent=rows.filter(r=>r.status!=='Completed'&&r.due_date&&r.due_date<=today).length;
    $('#maintenanceList').innerHTML=filtered.length?filtered.map(r=>`<article class="module-item maintenance-item priority-${priorityClass(r.priority)}">
      <div class="module-item-main"><div class="module-item-title"><strong>${esc(r.title)}</strong><span class="machine-chip">${esc(r.machine)}</span></div>
      <div class="module-meta">${esc(r.priority)} priority • ${esc(r.status)}${r.assigned_to?' • '+esc(r.assigned_to):''}${r.due_date?' • Due '+fmtDateOnly(r.due_date):''}</div>
      ${r.notes?`<div class="module-notes">${esc(r.notes)}</div>`:''}</div>
      <div class="module-item-actions">
        <select data-maint-status="${r.id}"><option ${r.status==='Open'?'selected':''}>Open</option><option ${r.status==='In Progress'?'selected':''}>In Progress</option><option ${r.status==='Waiting Parts'?'selected':''}>Waiting Parts</option><option ${r.status==='Completed'?'selected':''}>Completed</option></select>
        <button class="danger-outline compact-btn" data-maint-delete="${r.id}">Delete</button>
      </div></article>`).join(''):'<div class="empty">No maintenance jobs found.</div>';
    document.querySelectorAll('[data-maint-status]').forEach(el=>el.onchange=async()=>{try{const r=maintenanceCache.find(x=>x.id===el.dataset.maintStatus);await adminAction('maintenance_upsert',{...r,status:el.value,id:r.id});renderMaintenance();renderOperationsDashboard()}catch(e){if(e.message!=='Admin action cancelled')alert(e.message)}});
    document.querySelectorAll('[data-maint-delete]').forEach(b=>b.onclick=async()=>{if(!confirm('Delete this maintenance job?'))return;try{await adminAction('maintenance_delete',{id:b.dataset.maintDelete});renderMaintenance();renderOperationsDashboard()}catch(e){if(e.message!=='Admin action cancelled')alert(e.message)}});
  }catch(e){console.error(e);$('#maintenanceList').innerHTML='<div class="empty">Could not load maintenance.</div>'}
}
async function saveMaintenanceJob(){
  const machine=$('#maintMachine').value,title=$('#maintTitle').value.trim();if(!machine||!title)return alert('Select a machine and enter the maintenance job/fault.');
  const payload={machine,title,priority:$('#maintPriority').value,status:$('#maintStatus').value,assigned_to:$('#maintAssigned').value.trim()||null,due_date:$('#maintDueDate').value||null,notes:$('#maintNotes').value.trim()||null};
  try{await adminAction('maintenance_upsert',payload);['maintTitle','maintAssigned','maintDueDate','maintNotes'].forEach(id=>$('#'+id).value='');$('#maintenanceForm').classList.add('hidden');renderMaintenance();renderOperationsDashboard()}catch(e){if(e.message!=='Admin action cancelled')alert('Could not save maintenance: '+e.message)}
}

async function fetchInventory(){
  const x=await cloud.from('inventory_items').select('*').order('name');
  if(x.error)throw x.error;inventoryCache=x.data||[];return inventoryCache;
}
function isLowStock(r){return Number(r.quantity)<=Number(r.min_quantity)}
async function renderInventory(){
  try{
    const rows=await fetchInventory(),q=($('#inventorySearch')?.value||'').toLowerCase(),filter=$('#inventoryFilter')?.value||'';
    const filtered=rows.filter(r=>(!q||[r.name,r.category,r.location].some(v=>String(v||'').toLowerCase().includes(q)))&&(!filter||(filter==='low'&&isLowStock(r))||(filter==='out'&&Number(r.quantity)<=0)));
    $('#inventoryTotalCount').textContent=rows.length;$('#inventoryLowCount').textContent=rows.filter(isLowStock).length;$('#inventoryZeroCount').textContent=rows.filter(r=>Number(r.quantity)<=0).length;
    $('#inventoryList').innerHTML=filtered.length?filtered.map(r=>`<article class="module-item inventory-item ${isLowStock(r)?'stock-low':''}">
      <div class="module-item-main"><div class="module-item-title"><strong>${esc(r.name)}</strong>${isLowStock(r)?'<span class="dash-status issue">Low Stock</span>':'<span class="dash-status complete">In Stock</span>'}</div>
      <div class="module-meta">${esc(r.category||'Uncategorised')} • ${esc(r.location||'No location')}</div>
      <div class="stock-qty"><strong>${Number(r.quantity)}</strong> ${esc(r.unit)} <span>Minimum ${Number(r.min_quantity)}</span></div><div class="stock-bar-wrap"><div class="stock-bar ${Number(r.quantity)<=Number(r.min_quantity)?'low':Number(r.quantity)<=Number(r.min_quantity)*1.5?'warning':'ok'}" style="width:${Math.min(100,Math.max(4,Number(r.min_quantity)>0?(Number(r.quantity)/(Number(r.min_quantity)*2))*100:100))}%"></div></div></div>
      <div class="module-item-actions inventory-actions"><button class="secondary compact-btn" data-stock-edit="${r.id}">Edit</button><button class="secondary compact-btn" data-stock-minus="${r.id}">−1</button><button class="secondary compact-btn" data-stock-plus="${r.id}">+1</button><button class="danger-outline compact-btn" data-stock-delete="${r.id}">Delete</button></div>
    </article>`).join(''):'<div class="empty">No inventory items found.</div>';
    document.querySelectorAll('[data-stock-edit]').forEach(b=>b.onclick=()=>editInventoryItem(b.dataset.stockEdit));
    document.querySelectorAll('[data-stock-minus]').forEach(b=>b.onclick=()=>adjustInventory(b.dataset.stockMinus,-1));
    document.querySelectorAll('[data-stock-plus]').forEach(b=>b.onclick=()=>adjustInventory(b.dataset.stockPlus,1));
    document.querySelectorAll('[data-stock-delete]').forEach(b=>b.onclick=async()=>{if(!confirm('Delete this inventory item?'))return;try{await adminAction('inventory_delete',{id:b.dataset.stockDelete});renderInventory();renderOperationsDashboard()}catch(e){if(e.message!=='Admin action cancelled')alert(e.message)}});
  }catch(e){console.error(e);$('#inventoryList').innerHTML='<div class="empty">Could not load inventory.</div>'}
}
async function adjustInventory(id,delta){try{await adminAction('inventory_adjust',{id,delta});renderInventory();renderOperationsDashboard()}catch(e){if(e.message!=='Admin action cancelled')alert(e.message)}}
async function saveInventoryItem(){
  const name=$('#inventoryName').value.trim();if(!name)return alert('Enter an inventory item name.');
  const payload={id:$('#inventoryEditId').value||undefined,name,category:$('#inventoryCategory').value||null,quantity:Number($('#inventoryQuantity').value||0),min_quantity:Number($('#inventoryMin').value||0),unit:$('#inventoryUnit').value||'ea',location:$('#inventoryLocation').value.trim()||null,notes:$('#inventoryNotes').value.trim()||null};
  try{await adminAction('inventory_upsert',payload);clearInventoryForm();$('#inventoryForm').classList.add('hidden');await renderInventory();await renderOperationsDashboard()}catch(e){if(e.message!=='Admin action cancelled')alert('Could not save inventory: '+e.message)}
}
function clearInventoryForm(){['inventoryEditId','inventoryName','inventoryLocation','inventoryNotes'].forEach(id=>$('#'+id).value='');$('#inventoryQuantity').value='0';$('#inventoryMin').value='0';populateInventorySetupDropdowns()}
function editInventoryItem(id){const r=inventoryCache.find(x=>x.id===id);if(!r)return;$('#inventoryEditId').value=r.id;$('#inventoryName').value=r.name;populateInventorySetupDropdowns();$('#inventoryCategory').value=r.category||'';$('#inventoryQuantity').value=r.quantity;$('#inventoryMin').value=r.min_quantity;$('#inventoryUnit').value=r.unit||'ea';$('#inventoryLocation').value=r.location||'';$('#inventoryNotes').value=r.notes||'';$('#inventoryForm').classList.remove('hidden');$('#inventoryName').focus()}

async function fetchDocuments(){
  const x=await cloud.from('factory_documents').select('*').order('created_at',{ascending:false});
  if(x.error)throw x.error;documentsCache=x.data||[];return documentsCache;
}
async function renderDocuments(){
  try{
    const rows=await fetchDocuments(),q=($('#documentsSearch')?.value||'').toLowerCase(),cat=$('#documentsCategoryFilter')?.value||'';
    const filtered=rows.filter(r=>(!cat||r.category===cat)&&(!q||[r.name,r.category,r.machine].some(v=>String(v||'').toLowerCase().includes(q))));
    $('#documentsList').innerHTML=filtered.length?filtered.map(r=>`<article class="module-item document-item"><div class="module-item-main"><div class="module-item-title"><strong>${esc(r.name)}</strong><span class="machine-chip">${esc(r.category||'Other')}</span></div><div class="module-meta">${esc(r.machine||'General')} • ${fmtDateTime(r.created_at)}${r.size_bytes?' • '+Math.round(r.size_bytes/1024)+' KB':''}</div></div><div class="module-item-actions"><button class="secondary compact-btn" data-doc-open="${r.id}">Open</button><button class="danger-outline compact-btn" data-doc-delete="${r.id}">Delete</button></div></article>`).join(''):'<div class="empty">No documents found.</div>';
    document.querySelectorAll('[data-doc-open]').forEach(b=>b.onclick=async()=>{const r=documentsCache.find(x=>x.id===b.dataset.docOpen);const s=await cloud.storage.from('factory-documents').createSignedUrl(r.storage_path,300);if(s.error)alert(s.error.message);else window.open(s.data.signedUrl,'_blank')});
    document.querySelectorAll('[data-doc-delete]').forEach(b=>b.onclick=async()=>{const r=documentsCache.find(x=>x.id===b.dataset.docDelete);if(!r||!confirm('Delete this file?'))return;try{await adminAction('document_delete',{id:r.id});renderDocuments()}catch(e){if(e.message!=='Admin action cancelled')alert(e.message)}});
  }catch(e){console.error(e);$('#documentsList').innerHTML='<div class="empty">Could not load documents.</div>'}
}
async function uploadFactoryDocument(){
  const f=$('#documentFile').files[0];if(!f)return alert('Choose a file.');
  const btn=$('#uploadDocumentBtn');btn.disabled=true;btn.textContent='Uploading…';
  try{
    const safe=f.name.replace(/[^a-zA-Z0-9._-]+/g,'-'),path=`${new Date().toISOString().slice(0,10)}/${crypto.randomUUID()}-${safe}`;
    const up=await cloud.storage.from('factory-documents').upload(path,f,{contentType:f.type||'application/octet-stream'});if(up.error)throw up.error;
    const ins=await cloud.from('factory_documents').insert({name:f.name,category:$('#documentCategory').value,machine:$('#documentMachine').value||null,storage_path:path,mime_type:f.type||null,size_bytes:f.size});if(ins.error)throw ins.error;
    $('#documentFile').value='';$('#documentUploadForm').classList.add('hidden');await renderDocuments();
  }catch(e){alert('Could not upload file: '+e.message)}finally{btn.disabled=false;btn.textContent='Upload'}
}

async function renderOperationsDashboard(){
  try{
    const date=$('#dashboardDate')?.value||todayISO();
    await renderDashboard();
    const [maint,inv]=await Promise.all([fetchMaintenance(),fetchInventory()]);
    const open=maint.filter(r=>r.status!=='Completed'),high=open.filter(r=>['High','Critical'].includes(r.priority)),low=inv.filter(isLowStock);
    $('#opsMaintenanceCount').textContent=open.length;$('#opsMaintenanceSub').textContent=high.length?`${high.length} high / critical`:'No high-priority jobs';$('#opsLowStockCount').textContent=low.length;
    $('#opsMaintenancePreview').innerHTML=open.slice(0,5).map(r=>`<div class="ops-mini-item"><div><strong>${esc(r.machine)}</strong><span>${esc(r.title)}</span></div><span class="priority-pill ${priorityClass(r.priority)}">${esc(r.priority)}</span></div>`).join('')||'<div class="empty compact-empty">No open maintenance.</div>';
    $('#opsInventoryPreview').innerHTML=low.slice(0,5).map(r=>`<div class="ops-mini-item"><div><strong>${esc(r.name)}</strong><span>${Number(r.quantity)} ${esc(r.unit)} remaining</span></div><span class="dash-status issue">Min ${Number(r.min_quantity)}</span></div>`).join('')||'<div class="empty compact-empty">No low-stock items.</div>';
  }catch(e){console.error('Operations dashboard:',e)}
}

async function renderReports(){
  const from=$('#reportFrom').value,to=$('#reportTo').value||todayISO();
  try{
    let pq=cloud.from('precheck_inspections').select('*').lte('inspection_date',to);
    let mq=cloud.from('maintenance_jobs').select('*').lte('created_at',to+'T23:59:59');
    if(from){pq=pq.gte('inspection_date',from);mq=mq.gte('created_at',from+'T00:00:00')}
    const [p,m]=await Promise.all([pq,mq]);if(p.error)throw p.error;if(m.error)throw m.error;
    const pre=p.data||[],maint=m.data||[];
    $('#reportPrestarts').textContent=pre.length;$('#reportIssues').textContent=pre.filter(r=>r.has_issue).length;$('#reportMaintenance').textContent=maint.length;$('#reportCompletedMaintenance').textContent=maint.filter(r=>r.status==='Completed').length;
    const byMachine={};pre.forEach(r=>byMachine[r.machine]=(byMachine[r.machine]||0)+1);
    const byStatus={};maint.forEach(r=>byStatus[r.status]=(byStatus[r.status]||0)+1);
    $('#reportMachineBreakdown').innerHTML=Object.entries(byMachine).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div><span>${esc(k)}</span><strong>${v}</strong></div>`).join('')||'<div class="empty">No data.</div>';
    $('#reportMaintenanceBreakdown').innerHTML=Object.entries(byStatus).map(([k,v])=>`<div><span>${esc(k)}</span><strong>${v}</strong></div>`).join('')||'<div class="empty">No data.</div>';
  }catch(e){alert('Could not build report: '+e.message)}
}

window.addEventListener('DOMContentLoaded',async()=>{
  const bind=(selector,event,handler)=>{
    const el=$(selector);
    if(!el){console.warn('Missing UI element:',selector);return false;}
    el.addEventListener(event,handler);
    return true;
  };
  try{
    await initDB();
    await cloudLists().catch(e=>console.warn('Cloud list load failed:',e));
    refreshDropdowns();

    await restoreRememberedMachine().catch(e=>console.warn('Machine restore failed:',e));
    if(!state.answers.length)state.answers=getQuestions().map(()=>({answer:'',comment:''}));
    renderChecklist();
    setupSignature('operatorSignature','operator');

    $('#inspectionDate').value=todayISO();
    updateInspectionDay();
    $('#todayLabel').textContent=new Date().toLocaleDateString('en-AU',{weekday:'long',day:'numeric',month:'long',year:'numeric'});

    document.querySelectorAll('[data-clear]').forEach(b=>b.onclick=()=>clearSignature(b.dataset.clear));

    bind('#saveBtn','click',saveInspection);
    bind('#machineSelect','change',async()=>{rememberMachine();await loadQuestionsForMachine($('#machineSelect').value)});
    bind('#resetBtn','click',()=>{if(confirm('Clear this form?'))resetForm(false)});

    bind('#dashboardBtn','click',()=>{
      $('#dashboardDate').value=todayISO();
      renderOperationsDashboard();
      $('#dashboardDialog').showModal();
    });
    bind('#closeDashboardBtn','click',()=>$('#dashboardDialog').close());
    bind('#dashboardSearch','input',renderDashboard);
    bind('#dashboardDate','change',renderDashboard);
    bind('#dashboardTodayBtn','click',()=>{$('#dashboardDate').value=todayISO();renderDashboard()});
    bind('#dashboardDownloadAllBtn','click',downloadDashboardPdfZip);

    bind('#historyBtn','click',()=>{renderHistory();$('#historyDialog').showModal()});
    bind('#historySearch','input',renderHistory);
    bind('#historyDate','change',renderHistory);
    bind('#clearHistoryFilters','click',()=>{$('#historySearch').value='';$('#historyDate').value='';renderHistory()});
    bind('#historyDownloadAllBtn','click',downloadHistoryPdfZip);

    bind('#settingsBtn','click',openAdminSettings);
    bind('#closeSettingsBtn','click',()=>$('#settingsDialog').close());
    bind('#addOperatorBtn','click',()=>addName('operators','#newOperator'));
    bind('#addMachineBtn','click',()=>addName('machines','#newMachine'));
    bind('#addQuestionBtn','click',()=>addName('questions','#newQuestion'));

    bind('#newOperator','keydown',e=>{if(e.key==='Enter'){e.preventDefault();addName('operators','#newOperator')}});
    bind('#newMachine','keydown',e=>{if(e.key==='Enter'){e.preventDefault();addName('machines','#newMachine')}});
    bind('#newQuestion','keydown',e=>{if(e.key==='Enter'){e.preventDefault();addName('questions','#newQuestion')}});

    bind('#backupDataBtn','click',exportBackup);
    bind('#restoreDataBtn','click',()=>$('#restoreDataInput').click());
    bind('#restoreDataInput','change',e=>{const f=e.target.files[0];if(f)importBackup(f);e.target.value=''});

    bind('#inspectionDate','change',updateInspectionDay);

    // Factory modules
    bind('#maintenanceBtn','click',()=>{fillModuleMachineSelects();renderMaintenance();$('#maintenanceDialog').showModal()});
    bind('#closeMaintenanceBtn','click',()=>$('#maintenanceDialog').close());
    bind('#newMaintenanceBtn','click',async()=>{if(await ensureAdminUnlocked('create maintenance jobs'))$('#maintenanceForm').classList.remove('hidden')});
    bind('#cancelMaintenanceBtn','click',()=>$('#maintenanceForm').classList.add('hidden'));
    bind('#saveMaintenanceBtn','click',saveMaintenanceJob);
    bind('#maintenanceSearch','input',renderMaintenance);
    bind('#maintenanceStatusFilter','change',renderMaintenance);

    bind('#inventoryBtn','click',async()=>{await loadInventorySetup();renderInventory();$('#inventoryDialog').showModal()});
    bind('#closeInventoryBtn','click',()=>$('#inventoryDialog').close());
    bind('#newInventoryBtn','click',async()=>{if(await ensureAdminUnlocked('add or edit inventory')){clearInventoryForm();await loadInventorySetup();$('#inventoryForm').classList.remove('hidden')}});
    bind('#cancelInventoryBtn','click',()=>$('#inventoryForm').classList.add('hidden'));
    bind('#saveInventoryBtn','click',saveInventoryItem);
    bind('#inventorySearch','input',renderInventory);
    bind('#inventoryFilter','change',renderInventory);

    bind('#documentsBtn','click',()=>{fillModuleMachineSelects();renderDocuments();$('#documentsDialog').showModal()});
    bind('#closeDocumentsBtn','click',()=>$('#documentsDialog').close());
    bind('#showDocumentUploadBtn','click',async()=>{if(await ensureAdminUnlocked('upload factory documents'))$('#documentUploadForm').classList.remove('hidden')});
    bind('#cancelDocumentUploadBtn','click',()=>$('#documentUploadForm').classList.add('hidden'));
    bind('#uploadDocumentBtn','click',uploadFactoryDocument);
    bind('#documentsSearch','input',renderDocuments);
    bind('#documentsCategoryFilter','change',renderDocuments);

    bind('#reportsBtn','click',()=>{const now=todayISO();$('#reportTo').value=now;if(!$('#reportFrom').value){const d=new Date();d.setDate(d.getDate()-30);$('#reportFrom').value=d.toISOString().slice(0,10)}renderReports();$('#reportsDialog').showModal()});
    bind('#closeReportsBtn','click',()=>$('#reportsDialog').close());
    bind('#refreshReportsBtn','click',renderReports);

    bind('#opsOpenHistoryBtn','click',()=>{$('#dashboardDialog').close();renderHistory();$('#historyDialog').showModal()});
    bind('#opsOpenMaintenanceBtn','click',()=>{$('#dashboardDialog').close();fillModuleMachineSelects();renderMaintenance();$('#maintenanceDialog').showModal()});
    bind('#opsOpenInventoryBtn','click',()=>{$('#dashboardDialog').close();renderInventory();$('#inventoryDialog').showModal()});

    // Admin Control Centre bindings
    setupAdminTabs();
    bind('#adminAddOperatorBtn','click',async()=>{const name=$('#adminNewOperator').value.trim();if(!name)return;try{await adminAction('operator_upsert',{name});$('#adminNewOperator').value='';await loadAdminOperatorsMachines();await cloudLists()}catch(e){alert(e.message)}});
    bind('#adminAddMachineBtn','click',async()=>{const name=$('#adminNewMachine').value.trim();if(!name)return;try{await adminAction('machine_upsert',{name});$('#adminNewMachine').value='';await loadAdminOperatorsMachines();await cloudLists();fillModuleMachineSelects()}catch(e){alert(e.message)}});
    bind('#questionMachineSelect','change',renderMachineQuestionEditor);
    bind('#refreshQuestionEditorBtn','click',renderMachineQuestionEditor);
    bind('#adminAddQuestionBtn','click',async()=>{const machine=$('#questionMachineSelect').value,q=$('#adminNewQuestion').value.trim();if(!machine||!q)return;const x=await cloud.from('precheck_machine_questions').select('position').eq('machine_name',canonicalMachineName(machine)).order('position',{ascending:false}).limit(1);const pos=(x.data?.[0]?.position||0)+1;try{await adminAction('question_upsert',{machine_name:canonicalMachineName(machine),position:pos,question:q,active:true});$('#adminNewQuestion').value='';await renderMachineQuestionEditor()}catch(e){alert(e.message)}});
    bind('#addInventoryCategoryBtn','click',async()=>{const name=$('#newInventoryCategory').value.trim();if(!name)return;try{await adminAction('category_upsert',{name});$('#newInventoryCategory').value='';await loadInventorySetup()}catch(e){alert(e.message)}});
    bind('#addInventoryUnitBtn','click',async()=>{const name=$('#newInventoryUnit').value.trim();if(!name)return;try{await adminAction('unit_upsert',{name});$('#newInventoryUnit').value='';await loadInventorySetup()}catch(e){alert(e.message)}});
    bind('#changeAdminPinBtn','click',async()=>{const old=$('#changePinOld').value,newPin=$('#changePinNew').value;if(newPin.length<4)return alert('New PIN must be at least 4 digits.');const x=await cloud.rpc('admin_change_pin',{p_old:old,p_new:newPin});if(x.error)return alert(x.error.message);adminPinSession=newPin;$('#changePinOld').value='';$('#changePinNew').value='';alert('Admin PIN changed.')});

    await loadFieldConfig().catch(console.warn);
    await loadInventorySetup().catch(console.warn);
    fillModuleMachineSelects();

    setOnlineStatus();
    setupRealtime();

    if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(console.warn);
  }catch(e){
    console.error('App startup error:',e);
    const status=$('#onlineStatus');
    if(status){status.textContent='● App startup error — refresh after updating files';status.className='small offline';}
    alert('The app could not finish starting: '+e.message);
  }
});
