const sets = {
  "cuats_physics": {
    "family": "CU-ATS",
    "part": "Physics",
    "minutes": 9,
    "type": "physics",
    "title": "CU-ATS Physics",
    "items": []
  },
  "cuats_chemistry": {
    "family": "CU-ATS",
    "part": "Chemistry",
    "minutes": 8,
    "type": "chemistry",
    "title": "CU-ATS Chemistry",
    "items": []
  },
  "tbat_biology": {
    "family": "TBAT",
    "part": "Biology",
    "minutes": 7,
    "type": "biology",
    "title": "TBAT Biology",
    "items": []
  },
  "tbat_chemistry": {
    "family": "TBAT",
    "part": "Chemistry",
    "minutes": 8,
    "type": "chemistry",
    "title": "TBAT Chemistry",
    "items": []
  },
  "tbat_physics": {
    "family": "TBAT",
    "part": "Physics",
    "minutes": 9,
    "type": "physics",
    "title": "TBAT Physics",
    "items": []
  },
  "math": {
    "family": "SAT",
    "part": "Math",
    "minutes": 9,
    "type": "math",
    "title": "SAT Math",
    "items": []
  },
  "rw": {
    "family": "SAT",
    "part": "Reading and Writing",
    "minutes": 7,
    "type": "verbal",
    "title": "SAT Reading and Writing",
    "items": []
  },
  "cuaat_math": {
    "family": "CU-AAT",
    "part": "Math",
    "minutes": 9,
    "type": "math",
    "title": "CU-AAT Math",
    "items": []
  },
  "cuaat_verbal": {
    "family": "CU-AAT",
    "part": "Verbal",
    "minutes": 7,
    "type": "verbal",
    "title": "CU-AAT Verbal",
    "items": []
  },
  "ucat": {
    "family": "UCAT",
    "part": "",
    "minutes": 6,
    "type": "reason",
    "title": "UCAT",
    "items": []
  },
  "act_science": {
    "family": "ACT",
    "part": "Science",
    "minutes": 7,
    "type": "science",
    "title": "ACT Science",
    "items": []
  },
  "akat": {
    "family": "AKAT",
    "part": "",
    "minutes": 8,
    "type": "reason",
    "title": "AKAT",
    "items": []
  },
  "act_math": {
    "family": "ACT",
    "part": "Math",
    "minutes": 8,
    "type": "math",
    "title": "ACT Math",
    "items": []
  }
};
'use strict';
const taskPass=new URLSearchParams(location.hash.slice(1)).get('task');
const tabKey='ignite.student.visit7.'+(taskPass??'public');
let receiptKey=crypto.randomUUID().replaceAll('-','')+crypto.randomUUID().replaceAll('-','');
try{receiptKey=sessionStorage.getItem(tabKey)||receiptKey;sessionStorage.setItem(tabKey,receiptKey)}catch{}
const signed={student:null,practice:taskPass===null,email:''};
let selections=[],counts={},readyToPick=false,fetching=false;
function accountFetch(path,data,signal){
 return fetch('https://ukslcqtrkepxputcnxbm.supabase.co/functions/v1/student-pages',{
   method:'POST',mode:'cors',credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',
   headers:{'Content-Type':'application/json'},
   body:JSON.stringify({route:path,receipt:receiptKey,pass:taskPass,data:data??null}),signal:signal||AbortSignal.timeout(20000)});
}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
window.addEventListener('hashchange',()=>location.reload());
const app=document.querySelector('#app'), dialog=document.querySelector('#dialog'), box=document.querySelector('#dialogContent');
const letters='ABCD';
let data={}, view='home', subject=null, eliminator=false, selection=null, needsSave=false;
const html=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const STUDENT_KEY='ignite.student.exam7.'+receiptKey;
let student=signed.student,registering=false;

function restore(){try{
  const previous=JSON.parse(sessionStorage.getItem(STUDENT_KEY));
  if(student&&previous?.id===student.id&&previous.data&&Object.values(previous.data).every(a=>a.registrationId===student.id)){
    data=previous.data;
    if(Object.hasOwn(sets,previous.active)&&data[previous.active]?.edition?.items?.length){
     subject=previous.active;view=data[subject].done?'result':'exam'
    }
  }
  else sessionStorage.removeItem(STUDENT_KEY);
}catch{}}
function save(){
  if(!student)return;
  try{sessionStorage.setItem(STUDENT_KEY,JSON.stringify({id:student.id,data,active:['exam','result'].includes(view)?subject:null}));needsSave=false}
  catch{needsSave=true}
}
async function showHistory(){
  if(!student)return;
  modal('ประวัติผลสอบของฉัน','<p role="status" id="pastResults">กำลังโหลดผลสอบ…</p>');
  const target=el('pastResults');
  try{
    const response=await accountFetch('/api/history');
    if(!response.ok)throw Error();
    const {history}=await response.json();
    const date=new Intl.DateTimeFormat('th-TH',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Bangkok'});
    target.innerHTML=history.length?'<span class="hint">ผลสอบในการลงทะเบียนครั้งนี้ · เวลาไทย</span>'+
      history.map(r=>'<span class="pastRow"><span><b lang="en">'+html(sets[r.section]?.title||r.section)+'</b><small>'+(r.task?html(r.room+' · '+r.task)+' · ':'')+html(date.format(new Date(r.at)))+' · ชุด '+html(r.revision)+'</small></span><strong>'+html(r.score)+' / '+html(r.total)+'</strong></span>').join(''):'ยังไม่มีผลสอบที่ส่งจากแท็บนี้';
  }catch{target.textContent='ยังโหลดประวัติไม่ได้ กรุณาตรวจการเชื่อมต่อหรือโหลดหน้าใหม่'}
}
function identify(p){
 student=p.student;signed.email=p.email||'';selections=(p.selected||[]).filter(k=>Object.hasOwn(sets,k));
 el('signedEmail').textContent=signed.email;el('signout').hidden=!student;
}
function logout(e){
 if(registering||pendingRequests.size){say('กรุณารอให้บันทึกสำเร็จก่อน');return}
 if(!confirm('ล้างข้อมูลผู้สอบและคำตอบในแท็บนี้? คะแนนที่ส่งสำเร็จยังอยู่ในระบบ'+(signed.practice?'':' หากยังทำไม่เสร็จต้องขอลิงก์ใหม่จากทีมวิชาการ')))return;
 try{sessionStorage.removeItem(STUDENT_KEY);sessionStorage.removeItem(tabKey)}catch{}
 if(location.hash)location.replace(location.pathname);else location.reload();
}
document.getElementById('signout').addEventListener('click',logout);

function registrationPage(){
  const levels=['ม.1','ม.2','ม.3','ม.4','ม.5','ม.6','Grade 7','Grade 8','Grade 9','Grade 10','Grade 11','Grade 12','จบมัธยมศึกษาแล้ว','อื่น ๆ'];
  return '<div class="wrap regWrap"><button class="regBack" data-a="change">← เปลี่ยนวิชาสอบ</button><div class="regBox surface"><section class="hero intro">'+
    '<div class="heroContent"><span class="eyebrow" lang="en">PLACEMENT TEST &nbsp; / &nbsp; 02</span><h1>วิชาที่เลือก</h1>'+
    (selectedJob?'<p>'+html(selectedJob.room+' · '+selectedJob.title)+'</p>':'')+
    '<ul>'+(selectedJob?[chosen]:selections).map(k=>'<li>'+html(sets[k].title)+' <small>'+(selectedJob?selectedJob.total:counts[k])+' ข้อ · '+minutesFor(k,selectedJob?selectedJob.total:counts[k])+' นาที</small></li>').join('')+'</ul>'+art8+'</div></section>'+
    '<form id="registration" autocomplete="off"><h2>ลงทะเบียนผู้สอบ</h2>'+
    '<p class="muted">ลงทะเบียนครั้งเดียว ใช้ข้อมูลนี้ได้ทุกวิชา ระบบจะเริ่มจับเวลาเมื่อคุณกดเริ่มสอบ</p>'+
    '<fieldset class="regFields"><legend class="srOnly">ข้อมูลผู้สอบ</legend>'+
    '<label>ชื่อ<input name="first_name" required maxlength="80" placeholder="ชื่อจริง"></label>'+
    '<label>นามสกุล<input name="last_name" required maxlength="80" placeholder="นามสกุล"></label>'+
    '<label class="wide">โรงเรียน<input name="school" required maxlength="160" placeholder="ชื่อโรงเรียนหรือสถาบัน"></label>'+
    '<label>ระดับชั้น<select name="grade_level" required><option value="" disabled selected>เลือกระดับชั้น</option>'+
    levels.map(v=>'<option>'+v+'</option>').join('')+'</select></label>'+
    '<label>รหัสนักเรียน <span>(ถ้ามี)</span><input name="student_code" maxlength="40" placeholder="เว้นว่างเพื่อรับรหัสใหม่"></label>'+
    '<label>ชื่อเล่น<input name="nickname" required maxlength="80"></label>'+
    '<label>เบอร์โทรศัพท์ <span>(ไม่บังคับ)</span><input name="phone" type="tel" maxlength="30"></label>'+
    '<label class="wide">เป้าหมายการเรียน <span>(ไม่บังคับ)</span><input name="goal" maxlength="180" placeholder="เช่น เตรียมสมัครคณะวิศวกรรมศาสตร์"></label>'+
    '<label>อีเมลรับคะแนน<input name="email" required type="email" maxlength="254" placeholder="name@example.com" autocapitalize="none" spellcheck="false"></label>'+
    '<label>กรอกอีเมลซ้ำ<input name="email_again" required type="email" maxlength="254" autocapitalize="none" spellcheck="false"></label>'+
    '</fieldset><p class="regHelp">'+(selectedJob?'ใช้อีเมลที่ทีมวิชาการระบุในงานนี้เท่านั้น ':'')+'ระบบทดลองนี้บันทึกข้อมูลและคะแนนใน Supabase และซิงก์ผลไปยัง Google Sheets สำหรับทีมวิชาการ เมื่อส่งคำตอบ ระบบจะส่งผลจริงไปยังอีเมลที่กรอกโดยไม่ใช้ OTP โปรดใช้อีเมลของคุณเองและตรวจให้ถูกต้อง หากใช้เครื่องร่วมกัน ให้กดจบการใช้งานหลังสอบ</p>'+
    '<p id="regError" role="alert"></p><button type="submit" class="btn">ลงทะเบียนและไปหน้าก่อนสอบ</button></form></div></div>';
}
function studentBar(){
  return '<div class="studentBar"><div><strong>'+html(student.name)+'</strong> <span>รหัสนักเรียน '+html(student.code)+'</span></div>'+
    '<button class="soft" data-a="history">ประวัติผลสอบของฉัน</button></div>';
}

function studentLabel(){
  return student?' · '+html(student.code):' · รอบสอบเดิม';
}
async function registerStudent(form){
  if(registering||student||view!=='register')return;
  const error=el('regError'),submit=form.querySelector('button'),fields=form.querySelector('fieldset');
  error.textContent='';
  const body={};
  for(const name of ['first_name','last_name','school','grade_level','email','email_again','student_code','nickname','phone','goal']){
    const field=form.elements[name],value=field.value.trim();
    if((!['student_code','phone','goal'].includes(name)&&!value)||(name==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))){
      error.textContent=name==='email'?'กรุณากรอกอีเมลให้ครบ เช่น name@example.com':'กรุณากรอกข้อมูลให้ครบ';
      field.focus();return;
    }
    body['p_'+name]=value;
  }
  if(body.p_email.toLowerCase()!==body.p_email_again.toLowerCase()){error.textContent='อีเมลทั้งสองช่องไม่ตรงกัน';form.elements.email_again.focus();return}
  body.selected=selectedJob?[selectedJob.section]:selections;
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),15000);
  registering=true;submit.disabled=fields.disabled=true;submit.textContent='กำลังลงทะเบียน…';
  try{
    const response=await accountFetch('/api/register',body,ctrl.signal);
    if(response.status===403){error.textContent='ตรวจอีเมลที่แจ้งทีมวิชาการ หรือติดต่อทีมวิชาการเพื่อรับลิงก์ใหม่';return}
    if(response.status===429){error.textContent='มีการลงทะเบียนจำนวนมาก กรุณาลองใหม่ใน 10 นาที';return}
    if(response.status===400){error.textContent='กรุณาตรวจชื่อ โรงเรียน ระดับชั้น และอีเมลอีกครั้ง';return;}
    if(!response.ok)throw Error('registration');
    const result=await response.json();
    if(!result?.student?.id||result.email!==body.p_email.toLowerCase())throw Error();
    identify(result);
    data={};draft={};save();go('home');if(signed.practice)await offerStart(chosen);else if(selectedJob)await startTask(selectedJob.id);
    if(needsSave)say('เบราว์เซอร์นี้เก็บรอบสอบไม่ได้ กรุณาอย่ารีเฟรชหรือปิดแท็บ');
  }catch{
    error.textContent='ยังยืนยันการลงทะเบียนไม่ได้ ตรวจอินเทอร์เน็ตแล้วกดลงทะเบียนอีกครั้ง';
  }finally{
    clearTimeout(timer);registering=false;submit.disabled=fields.disabled=false;submit.textContent='ลงทะเบียนและไปหน้าก่อนสอบ';
  }
}

document.addEventListener('submit',e=>{
  if(e.target.id==='registration'){e.preventDefault();registerStudent(e.target)}
});

const state=()=>data[subject], section=()=>attemptSection(subject), question=()=>section().items[state().at];
const el=id=>document.getElementById(id);

function say(s){el('alert').textContent=s;clearTimeout(say.t);say.t=setTimeout(()=>el('alert').textContent='',2400)}
function closeDialog(){if(dialog.open)dialog.close()}
function modal(title,body){closeDialog();box.innerHTML='<div class="gridhead"><h2 id="modalTitle">'+title+'</h2><button class="iconbtn" data-a="close" aria-label="ปิดหน้าต่าง">✕</button></div>'+body;dialog.setAttribute('aria-labelledby','modalTitle');dialog.showModal()}
const LEGACY_SECTIONS = sets;
let liveBank = null;
let bankStatus = 'loading';
let bankRequest = null;
let proposed = null;

function availableSection(id) {
  const items = liveBank?.sections[id] || LEGACY_SECTIONS[id].items;
  const base = LEGACY_SECTIONS[id];
  return {...base,items,minutes:minutesFor(id,items.length)};
}
function attemptSection(id) {
  const frozen = data[id]?.edition;
  return frozen ? {...LEGACY_SECTIONS[id],items:frozen.items,minutes:frozen.minutes} : LEGACY_SECTIONS[id];
}
function validQuestion(q,id) {
  if(!q || typeof q.id!=='string'||typeof q.stem!=='string'||typeof q.skill!=='string'||
     Object.hasOwn(q,'key')||Object.hasOwn(q,'why'))return false;
  if(q.options!==undefined&&(!Array.isArray(q.options)||q.options.length!==4||!q.options.every(v=>typeof v==='string')))return false;
  if(id==='rw'&&(!q.options||typeof q.passage!=='string'))return false;
  if(q.passage!==undefined&&typeof q.passage!=='string')return false;
  if(q.notes!==undefined&&(!Array.isArray(q.notes)||!q.notes.every(v=>typeof v==='string')))return false;
  if(q.table!==undefined){
    const t=q.table;
    if(!t||typeof t.caption!=='string'||!Array.isArray(t.head)||!t.head.every(v=>typeof v==='string')||
       !Array.isArray(t.rows)||!t.rows.every(row=>Array.isArray(row)&&row.length===t.head.length&&row.every(v=>typeof v==='string')))return false;
  }
  return true;
}
async function refreshBank(){
 bankStatus='loading';
 try{
 const r=await accountFetch('/api/catalog');if(!r.ok)throw Error();
 counts=(await r.json()).counts;if(!counts)throw Error();bankStatus='ready';
 }catch{bankStatus='error'}finally{if(view==='home')paint()}
}
async function offerStart(id,retake=false){
 if(!student||fetching)return;
 const person=student;fetching=true;
 modal('กำลังเตรียมข้อสอบ','<p>กำลังโหลดชุดสอบ…</p>');
 try{
  const r=await accountFetch('/api/bank?section='+encodeURIComponent(id));
  if(!dialog.open)return;
  if(r.status===423){modal('ใช้สิทธิ์สอบครบแล้ว','<p>อีเมลนี้ใช้สิทธิ์สอบวิชานี้ครบแล้ว กรุณาติดต่อผู้ดูแลหากต้องการสอบอีกครั้ง</p>');return}
  if(!r.ok)throw Error();
  const bank=await r.json(),items=bank.sections?.[id];
  if(!bank.revision||!Array.isArray(items)||!items.length||!items.every(q=>validQuestion(q,id)))throw Error();
  if(person!==student||!dialog.open)return;
  liveBank=bank;
 }catch{closeDialog();say('โหลดชุดสอบไม่ได้ กรุณาลองอีกครั้ง');return}finally{fetching=false}
  const set=availableSection(id);
  proposed={id,set,revision:liveBank.revision,registrationId:student.id};
  if(id==='ucat')return showUcatBefore(set,'',retake?'การสอบใหม่จะแทนรอบเดิมในแท็บนี้ แต่ยังเก็บคะแนนเดิมในระบบ':'');
  modal(set.title,'<p>อีเมลรับผลสอบ '+html(signed.email)+'</p><p>'+set.items.length+' ข้อ · '+set.minutes+' นาที</p><p class="hint">'+
    (retake?'เริ่มรอบใหม่จะแทนผลเดิมในเบราว์เซอร์ คะแนนที่ส่งไว้แล้วจะยังอยู่ในระบบ':'เริ่มจับเวลาเมื่อกดเริ่มสอบ')+
    '</p><div class="actions"><button class="soft" data-a="close">กลับ</button><button class="btn" data-a="start" data-id="'+id+'">เริ่มสอบ</button></div>');
}
function showUcatBefore(set,label,note){
  closeDialog();box.innerHTML=IgnitePlacement.launchPrompt(set,label,signed.email,note);
  dialog.setAttribute('aria-labelledby','modalTitle');dialog.showModal();
}
function makeSession(id){
  const offer=proposed;
  proposed=null;
  const set=offer.set,n=set.items.length;
  return {assignment:offer.assignment,taskName:offer.taskName,registrationId:student.id,submissionId:crypto.randomUUID(),edition:offer.revision?{revision:offer.revision,items:set.items,minutes:set.minutes}:null,
    at:0,deadline:Date.now()+set.minutes*60000,done:false,expired:false,hidden:false,
    answers:Array(n).fill(''),flags:Array(n).fill(false),cuts:Array.from({length:n},()=>[]),hl:{}};
}

const answered=s=>s.answers.filter(a=>a.trim()!=='').length;
// Keep one ID per attempt so a retry cannot add a second score.
const pendingRequests = new Set();
const submissionErrors = new Map();

function freezeAttempt(id, expired) {
  const attempt = data[id];
  if (attempt.done) return;
  if(dockSession===attempt)clearDock();
  attempt.done = true;
  attempt.expired = expired;
  attempt.submissionId ||= crypto.randomUUID();
  save();
  sendAttempt(id);
}

function checkTime() {
  let changed = false;
  for (const id of Object.keys(sets)) {
    const attempt = data[id];
    if (attempt && !attempt.done && Date.now() >= attempt.deadline) {
      freezeAttempt(id, true);
      changed = true;
    }
  }
  return changed;
}

function submissionError(response, body) {
  if(response.status===423)return 'ใช้สิทธิ์สอบวิชานี้ครบแล้ว หากต้องการสอบซ้ำ กรุณาติดต่อผู้ดูแล';
  if (body?.code === 'PGRST202' || response.status === 404) {
    return 'ยังบันทึกผลไม่ได้ กรุณาแจ้งผู้ดูแลพร้อมรหัสผลสอบ แล้วกดส่งอีกครั้ง';
  }
  if (response.status === 401 || response.status === 403) {
    return 'ระบบไม่อนุญาตให้บันทึกผล กรุณาแจ้งผู้ดูแลพร้อมรหัสผลสอบ';
  }
  if (response.status === 409) {
    return 'รอบนี้มีคำตอบอีกชุดที่บันทึกไว้แล้ว โปรดแจ้งผู้ดูแลพร้อมรหัสผลสอบ';
  }
  return 'ระบบยังไม่ยืนยันการบันทึก (HTTP ' + response.status + ') กรุณาลองส่งอีกครั้ง';
}

async function sendAttempt(id) {
  const attempt = data[id];
  if (!attempt?.done || attempt.receipt) return;
  attempt.submissionId ||= crypto.randomUUID();
  const reference = attempt.submissionId;
  if (pendingRequests.has(reference)) return;
  save();
  pendingRequests.add(reference);
  submissionErrors.delete(reference);
  if (view === 'result' && subject === id) paint();

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    if(!student||student.id!==attempt.registrationId||!attempt.edition)throw Error('Registration mismatch');
    const response=await accountFetch('/api/submit',{assignment:attempt.assignment,registration:attempt.registrationId,p_attempt_id:reference,
      p_section:id,p_answers:attempt.answers,p_revision:attempt.edition.revision},controller.signal);
    const receipt = await response.json().catch(() => null);
    if (!response.ok) {
      submissionErrors.set(reference, submissionError(response, receipt));
      return;
    }
    const valid = receipt?.id === reference && (!attempt.registrationId || receipt.registration_id===attempt.registrationId) && receipt.section === id &&
      receipt.total_questions === attempt.answers.length && (!attempt.edition || receipt.revision === attempt.edition.revision) &&
      Number.isInteger(receipt.score) && receipt.score >= 0 && receipt.score <= receipt.total_questions &&
      Array.isArray(receipt.skills)&&receipt.skills.reduce((n,x)=>n+x.total,0)===receipt.total_questions;
    if (!valid) throw new Error('Invalid receipt');
    if (data[id]?.submissionId === reference) {
      data[id].receipt = receipt;
      save();
    }
  } catch {
    submissionErrors.set(reference, 'ยังไม่ได้รับการยืนยันจากระบบ ตรวจการเชื่อมต่อแล้วกดส่งอีกครั้ง');
  } finally {
    clearTimeout(timeout);
    pendingRequests.delete(reference);
    if (view === 'home' || (view === 'result' && subject === id)) paint();
  }
}

function resumeSubmissions() {
  for (const id of Object.keys(sets)) {
    const attempt = data[id];
    if (attempt?.done && attempt.submissionId && !attempt.receipt) sendAttempt(id);
  }
}

function deliveryText(r){
 return ({sent:'ส่งรายงานทางอีเมลแล้ว',queued:'รอคิวส่งรายงานทางอีเมล',processing:'กำลังส่งรายงาน',failed:'ส่งอีเมลไม่สำเร็จ โปรดติดต่อผู้ดูแล',limited:'ถึงขีดจำกัดการส่งรายงานทางอีเมลแล้ว'})[r.delivery]||'บันทึกแล้ว';
}
setInterval(async()=>{
 if(document.hidden||view!=='result')return;
 const r=state()?.receipt;
 if(!r||!['processing','queued'].includes(r.delivery))return;
 try{const res=await accountFetch('/api/delivery?id='+encodeURIComponent(r.id));if(!res.ok)return;
 const p=await res.json();if(p.delivery&&view==='result'&&r===state()?.receipt){r.delivery=p.delivery;save();el('delivery').textContent=deliveryText(r)}}catch{}
},20000);
function results(){
 const a=state(),r=a.receipt,sending=pendingRequests.has(a.submissionId),next=selections.find(id=>id!==subject&&!data[id]?.receipt);
 const homeBtn='<button class="soft" data-a="home">'+(signed.practice?'เลือกวิชาอื่น':'กลับหน้างานสอบ')+'</button>';
 if(!r)return '<div class="wrap"><section class="surface result"><h1>'+html(section().title)+'</h1><p role="status">'+html(sending?'กำลังตรวจและบันทึกคะแนน…':submissionErrors.get(a.submissionId)||'รอส่งคำตอบ')+'</p><div class="actions">'+homeBtn+(sending?'':'<button class="btn" data-a="sync">ลองส่งอีกครั้ง</button>')+'</div></section></div>';
 return report8(r,a);
}
function insights8(r){
 const marks=100*r.score/r.total_questions;
 const sorted=[...r.skills].sort((a,b)=>a.correct/a.total-b.correct/b.total);
 const focus=sorted.find(x=>x.correct*10<7*x.total);
 return {level:r.level90||(marks>=85?'พร้อมต่อยอด':marks>=70?'พื้นฐานดี':marks>=40?'กำลังพัฒนา':'ควรทบทวนพื้นฐาน'),
 tip:focus?'เริ่มจาก '+focus.name+' โดยทบทวนแนวคิดที่ใช้ ลองทำโจทย์อีก 3 ข้อ แล้วอธิบายวิธีคิดของแต่ละข้อก่อนฝึกจับเวลา':'ลองโจทย์ที่ซับซ้อนขึ้น แล้วฝึกทำแบบจับเวลา ตรวจวิธีคิดซ้ำแม้ในข้อที่ตอบถูก',sorted}
}
function criteria90(r){
 const rules=Array.isArray(r.scale90)?r.scale90:[{"min":0,"label":"ควรทบทวนพื้นฐาน"},{"min":40,"label":"กำลังพัฒนา"},{"min":70,"label":"พื้นฐานดี"},{"min":85,"label":"พร้อมต่อยอด"}];
 return rules.map(b=>b.min+'% '+b.label).join(' · ');
}
function report8(r,a){
 const {level,tip,sorted}=insights8(r),pct=Math.round(1000*r.score/r.total_questions)/10;
 const next=selections.find(id=>id!==subject&&!data[id]?.receipt);
 return `<div class="wrap report8"><div class="heading8"><h1>รายงานผลสอบ</h1><button class="soft" data-a="pdf8">${glyph8('M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5')} ดาวน์โหลด PDF</button></div>
 <section class="score8"><div class="ring8" style="--percent:${pct}%"><strong>${pct}%</strong></div>
 <div><small>${a.expired?'หมดเวลา · ':''}บันทึกคะแนนแล้ว</small><h2>${html(r.title)}</h2>
 <p>${html(student.name)} · ถูก ${r.score} / ${r.total_questions} ข้อ · เว้น ${a.answers.length-answered(a)} ข้อ</p></div><b>${html(level)}</b></section>
 <p class="mail8">${glyph8('M2 4h20v16H2zM2 5l10 8L22 5')} <span id="delivery" role="status">${deliveryText(r)}</span> · ${html(signed.email)}</p>
 <div class="details8"><section class="surface"><h2>ผลรายทักษะ</h2>
 ${sorted.map(x=>`<div class="skill8"><div class="statLine"><strong>${html(x.name)}</strong><b>${x.correct} / ${x.total}</b></div><progress max="${x.total}" value="${x.correct}" class="${x.correct*10>=7*x.total?'good':'practice'}"></progress><small>${x.correct*10>=7*x.total?'จุดแข็ง':'ควรฝึกเพิ่ม'}${x.blank?' · เว้น '+x.blank+' ข้อ':''}</small></div>`).join('')}</section>
 <section class="surface"><h2>แผนฝึกของคุณ</h2><p>${html(tip)}</p>${r.course?'<div class="course8">คอร์สแนะนำ<strong>'+html(r.course)+'</strong></div>':''}<p class="muted">เกณฑ์ขั้นต่ำก่อนปัดเศษ · ${html(criteria90(r))} · ทักษะที่ตอบถูกตั้งแต่ 70% ถือเป็นจุดแข็ง ผลนี้ใช้วางแผนฝึกเบื้องต้น ไม่ใช่คะแนนมาตรฐานของสนามสอบ</p></section></div>
 <div class="actions">${signed.practice&&next?'<button class="btn" data-a="pick" data-id="'+next+'">ทำวิชาถัดไป · '+html(sets[next].title)+'</button>':''}
 <button class="soft" data-a="home">${signed.practice?'เลือกวิชาอื่น':'กลับหน้างานสอบ'}</button>
 ${signed.practice?'<button class="soft" data-a="retry">ลองทำวิชานี้อีกครั้ง</button>':''}</div></div>`
}
// Rasterize each page locally so the PDF includes Thai glyphs without remote fonts.
function pdf8(r){
 const {level,tip,sorted}=insights8(r),pages=[],canvas=document.createElement('canvas');canvas.width=1240;canvas.height=1754;
 const c=canvas.getContext('2d');
 function label(t,x,y,size,color='#252346',max=1070){c.fillStyle=color;c.font='600 '+size+'px Tahoma, sans-serif';c.fillText(String(t),x,y,max)}
 const bytes=str=>Uint8Array.from(atob(str),x=>x.charCodeAt(0));
 for(let i=0;i<Math.max(1,sorted.length);i+=10){
  c.fillStyle='#fff';c.fillRect(0,0,1240,1754);c.fillStyle='#37306f';c.fillRect(0,0,1240,335);
  label('IGNITE    /    PLACEMENT TEST',80,81,28,'#e0dafe');label(r.title,80,176,62,'white',755);
  label(student.name+'   ·   '+student.code,80,250,31,'white',760);
  label(r.score+' / '+r.total_questions,885,160,64,'#ffe49f',280);label((Math.round(1000*r.score/r.total_questions)/10)+'%  ·  '+level,885,235,31,'white',285);
  label('ผลรายทักษะ',80,425,40);label('ตอบถูก / ทั้งหมด',940,425,25);
  sorted.slice(i,i+10).forEach((x,k)=>{
   const y=500+k*87;label(x.name,80,y,29,'#37306f',880);label(x.correct+' / '+x.total,1010,y,28);
   c.fillStyle='#edeef6';c.fillRect(80,y+18,1080,12);c.fillStyle=x.correct*10>=7*x.total?'#128573':'#d97827';c.fillRect(80,y+18,1080*x.correct/x.total,12)
  });
  const top=505+Math.min(10,sorted.length-i)*87;
  c.fillStyle='#f3f1ff';c.fillRect(58,top-48,1124,254);
  label('แผนฝึกของคุณ',80,top+6,34);let line='',y=top+62;c.font='600 26px Tahoma, sans-serif';
  for(const ch of tip){if(c.measureText(line+ch).width>1060){label(line,80,y,26);y+=36;line=''}line+=ch}
  label(line,80,y,26);if(r.course)label('คอร์สแนะนำ  ·  '+r.course,80,top+176,27,'#5942b3');
  label('ระดับความสามารถ · '+level+' · ขั้นต่ำ '+(r.scale90?.find(b=>b.label===level)?.min??(r.score*100>=85*r.total_questions?85:r.score*100>=70*r.total_questions?70:r.score*100>=40*r.total_questions?40:0))+'%',80,1615,23,'#565370');
  label('ชุดทดลอง · จุดแข็งตั้งแต่ 70% · ผลนี้ไม่ใช่คะแนนมาตรฐานของสนามสอบ',80,1682,23,'#565370',940);label(String(pages.length+1),1115,1682,23);
  pages.push(bytes(canvas.toDataURL('image/jpeg',.92).split(',')[1]))
 }
 const chunks=[],offsets=[0];let size=0;
 function push(str){const b=typeof str==='string'?new TextEncoder().encode(str):str;size+=b.length;chunks.push(b)}
 function obj(id,body){offsets.push(size);push(id+' 0 obj\n'+body+'\n')}
 push('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>\nendobj');obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>\nendobj');
 pages.forEach((b,i)=>{
  const n=3+i*3,cmd='q 595 0 0 842 0 0 cm /Im Do Q\n';
  obj(n,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im '+(n+1)+' 0 R >> >> /Contents '+(n+2)+' 0 R >>\nendobj');
  obj(n+1,'<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+b.length+' >>\nstream');push(b);push('\nendstream\nendobj\n');
  obj(n+2,'<< /Length '+cmd.length+' >>\nstream\n'+cmd+'endstream\nendobj')
 });
 const start=size;push('xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(x=>String(x).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF');
 const url=URL.createObjectURL(new Blob(chunks,{type:'application/pdf'})),link=document.createElement('a');link.href=url;link.download='Ignite-'+subject+'-report.pdf';link.click();setTimeout(()=>URL.revokeObjectURL(url),60000)
}
function go(page,id=subject){closeDialog();if(page==='home')id=null;view=page;subject=id;selection=null;eliminator=false;save();paint();if(page==='home')refreshTasks();window.scrollTo(0,0)}
function paint(){
  if(dockSession&&(view!=='exam'||state()!==dockSession||state()?.done))clearDock();
  document.body.dataset.stage=view;
  if(view==='exam'&&subject==='ucat'&&!state().done){
    checkTime();
    if(!state().done){
      IgnitePlacement.mount(app,state(),section(),{table:dataTable,save,
        valid(){checkTime();if(state()?.done){go('result');return false}return view==='exam'&&subject==='ucat'},
        submit(){freezeAttempt('ucat',false);go('result')}
      });return;
    }
    view='result';
  }
  IgnitePlacement.destroy();
  if(view==='register'){app.innerHTML=registrationPage();artGraph();return;}
  checkTime();
  if(view==='exam' && state().done) view='result';
  app.innerHTML=view==='home'?home():view==='exam'?exam():results();
  document.body.dataset.stage=view;
  if(view==='exam') {
    const st=state(),hl=st.hl[st.at]||{};
    for(const segment of app.querySelectorAll('[data-seg]'))ExamText.highlight(segment,hl[segment.dataset.seg]);
    tick();
  }
  if(view==='home'){
    artGraph();
  }
}

let filterFamily='',chosen='',draft={};
const paths={
 physics:'<ellipse cx="14" cy="14" rx="12.3" ry="5.3" transform="rotate(-42 14 14)"/><ellipse cx="14" cy="14" rx="12.3" ry="5.3" transform="rotate(42 14 14)"/><circle cx="14" cy="14" r="2" fill="currentColor"/>',
 chemistry:'<path d="M10 3h8M11 3v8L4.5 22q-.9 3 2.5 3h14q3.4 0 2.5-3L17 11V3M9 15q2-1.5 5 .1t5 0"/><circle cx="12" cy="20" r="1"/><path d="M16.5 18h.2"/>',
 biology:'<path d="M6 4C6 14 22 14 22 24M22 4c0 10-16 10-16 20M7 6h14M7 22h14M10 10h8M10 18h8"/>',
 math:'<path d="M4 8h8M8 4v8M17 8h7M5 17l6 6m0-6-6 6m12-5h7m-7 4h7"/>',
 verbal:'<path d="M14 7C11 5 7 4 2.5 5v17q6-1.5 11.5 2 5-3.5 11.5-2V5C21 4 17 5 14 7v17M6 10l4 1M6 14l4 1M18 11l4-1M18 15l4-1"/>',
 reason:'<path d="M4 5h8v8H4zM16 19l4-4 4 4-4 4zM8 16l5 8H3z"/><circle cx="20" cy="9" r="4"/>',
 science:'<path d="M4 3v21h21M9 20v-4m6 4v-7m6 7V9M7 12l6-5 4 1 6-5"/>'
};
let selectedJob=null;
let desk={tasks:[],rooms:[]},taskLoading=false,taskProblem=false;
async function refreshTasks(){
 if(signed.practice||taskLoading)return;
 taskLoading=true;taskProblem=false;
 const who=student;
 if(view==='home')paint();
 try{
  const response=await accountFetch('/api/tasks');
  if(response.status===403||response.status===401)throw Error();
  if(!response.ok)throw Error();
  const next=await response.json();if(!Array.isArray(next.tasks))throw Error();
  if(who===student)desk=next;
 }catch{taskProblem=true}finally{taskLoading=false;if(view==='home')paint()}
}
async function startTask(tid){
 const t=desk.tasks.find(x=>x.id===tid);if(!t)return;
 if(!student){selectedJob=t;choose(t.section);return}
 const id=t.section,prior=data[id],who=student;
 if(prior?.assignment===t.id){go(prior.done?'result':'exam',id);return}
 if(t.score!=null){showHistory();return}
 if(prior&&!prior.receipt){say('กรุณาทำงานวิชาเดียวกันที่ค้างอยู่ให้เสร็จก่อน');return}
 const marker=proposed={};
 modal('กำลังเตรียมข้อสอบ','<p class="hint">กำลังตรวจสอบสิทธิ์และโหลดชุดสอบ…</p>');
 try{
  const r=await accountFetch('/api/bank?assignment='+encodeURIComponent(tid));if(!r.ok)throw Error();
  const bank=await r.json(),items=bank.sections?.[id];
  if(proposed!==marker||!dialog.open||student!==who||view!=='home')return;
  if(bank.assignment!==tid||bank.revision!==t.revision||!Array.isArray(items)||items.length!==t.total||!items.every(q=>validQuestion(q,id)))throw Error();
  const base=LEGACY_SECTIONS[id],minutes=minutesFor(id,items.length);
  proposed={id,set:{...base,items,minutes},revision:bank.revision,registrationId:student.id,assignment:tid,taskName:t.title};
  if(id==='ucat')return showUcatBefore(proposed.set,t.title+' · '+t.room,'งานในห้องเรียนนี้ส่งได้ครั้งเดียว');
  modal(html(t.title),'<p>'+html(t.room)+' · '+base.title+' · '+items.length+' ข้อ · '+minutes+' นาที</p><p class="hint">ส่งได้ 1 ครั้ง เริ่มจับเวลาเมื่อกดเริ่มสอบ</p><div class="actions"><button class="soft" data-a="close">กลับ</button><button class="btn" data-a="start" data-id="'+id+'">เริ่มสอบ</button></div>');
 }catch{if(proposed===marker){closeDialog();say('โหลดงานไม่ได้ กรุณารีเฟรชและตรวจว่างานยังเปิดอยู่');refreshTasks()}}
}
function assignedHome(){
 const tasks=desk.tasks,completed=tasks.filter(t=>t.score!=null||data[t.section]?.assignment===t.id&&data[t.section]?.receipt).length;
 const pending=Object.entries(data).filter(([id,a])=>!a.receipt&&!tasks.some(t=>t.id===a.assignment));
 const panel=t=>{
   const s=sets[t.section],attempt=data[t.section]?.assignment===t.id?data[t.section]:null;
   const score=attempt?.receipt?.score??t.score;
   const status=score!=null?'ส่งแล้ว · '+score+'/'+t.total:attempt?.done?'รอบันทึกคะแนน':attempt?'ทำค้างไว้':'พร้อมเริ่ม';
   const button=score!=null?'ดูผลสอบ':attempt?.done?'ตรวจการส่ง':attempt?'ทำต่อ':student?'เริ่มทำข้อสอบ':'เลือกวิชา';
   return `<button class="subjectTile jobTile icon-${s.type}" data-a="task" data-id="${html(t.id)}">
    <span class="tileTop"><span class="tileIcon"><svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${paths[s.type]}</svg></span>
    <span class="tileName"><small>${html(s.title)}</small><strong>${html(t.title)}</strong></span></span>
    <span class="jobInfo">${html(t.room)} · ${html(t.group||'ทั้งห้อง')}</span>
    <span class="tileMeta"><span>${t.total} ข้อ · ${minutesFor(t.section,t.total)} นาที</span><b>${score!=null?status:button} ›</b></span></button>`
 };
 const families=[...new Set(tasks.map(t=>sets[t.section].family))];
 if(filterFamily&&!families.includes(filterFamily))filterFamily='';
 const visible=tasks.filter(t=>!filterFamily||sets[t.section].family===filterFamily);
 return `<div class="wrap picker">${student?studentBar():''}
 <section class="pickHero"><div class="pickLead"><span class="kick">PLACEMENT TEST</span><h1>งานสอบของฉัน</h1>
 <p>${student?'เลือกงานเพื่อเริ่มสอบหรือกลับไปทำข้อที่ค้างไว้':'เลือกงานที่ทีมวิชาการมอบหมาย แล้วลงทะเบียนด้วยอีเมลที่แจ้งทีมวิชาการ'}</p>
 <div class="steps" aria-label="ขั้นตอนการสอบ">${(student?['เลือกวิชา','เริ่มสอบ']:['เลือกวิชา','ลงทะเบียน','เริ่มสอบ']).map((s,i)=>'<span><i>'+(i+1)+'</i>'+s+'</span>').join('<b aria-hidden="true">›</b>')}</div></div>
 <svg class="studyArt" viewBox="0 0 410 204" fill="none" aria-hidden="true">
<defs><pattern id="graphGrid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0v18" stroke="#89addd" stroke-opacity=".26"/></pattern></defs>
<rect x="42" y="0" width="352" height="204" fill="url(#graphGrid)"/>
<circle cx="251" cy="106" r="84" fill="#274e83"/><circle cx="320" cy="46" r="28" fill="#ffca62"/>
<g transform="rotate(12 270 110)"><rect x="179" y="51" width="139" height="122" rx="7" fill="#4ea59e" stroke="#0c253f" stroke-width="2"/>
<path d="M192 52v121" stroke="#173756" stroke-width="2"/><rect x="213" y="73" width="77" height="27" rx="2" fill="#f6f6eb"/></g>
<g transform="rotate(-10 193 106)"><rect x="111" y="39" width="134" height="143" rx="7" fill="#101f37"/><rect x="108" y="32" width="134" height="143" rx="7" fill="#f9f9f3"/>
<path d="M128 32v143M138 54h49" stroke="#c6d9e7" stroke-width="2"/><path d="M140 56h51" stroke="#2f5380" stroke-width="5" stroke-linecap="round"/>
<path d="M141 72h82M141 83h63M141 151h75" stroke="#acbfd3" stroke-width="3" stroke-linecap="round"/>
<path d="M143 95v42h78" stroke="#244463" stroke-width="2"/><path d="M145 128q32 2 42-15t34-15" stroke="#268985" stroke-width="3.5"/><circle cx="187" cy="113" r="4.5" fill="#e09a32"/>
<path d="M102 51h12m-12 18h12m-12 18h12m-12 18h12m-12 18h12m-12 18h12" stroke="#7595b5" stroke-width="5" stroke-linecap="round"/></g>
<g transform="rotate(37 255 117)"><path d="M245 50h20v113l-10 22-10-22z" fill="#ffd16a" stroke="#163352" stroke-width="2"/><path d="M259 56v106l-4 14V56" fill="#ed9d34"/><path d="M245 60h20v-9q0-5-5-5h-10q-5 0-5 5" fill="#f4967f"/><path d="M245 60h20" stroke="#b4d2ea" stroke-width="6"/><path d="m251 176 4 9 4-9" fill="#142b48"/></g>
<g stroke="#96cfde" stroke-width="2"><ellipse cx="69" cy="78" rx="34" ry="12" transform="rotate(-42 69 78)"/><ellipse cx="69" cy="78" rx="34" ry="12" transform="rotate(42 69 78)"/></g>
<circle cx="69" cy="78" r="5" fill="#ffca62"/><path d="M351 108v24m-12-12h24M74 153v14m-7-7h14" stroke="#ffca62" stroke-linecap="round" stroke-width="3"/>
</svg></section>
 <div class="familyFilters" role="group" aria-label="กรองตามประเภทการสอบ">${['',...families].map(f=>`<button data-a="family" aria-label="${f?'กรอง '+f:'ทั้งหมด'}" data-id="${f}" aria-pressed="${filterFamily===f}">${f||'ทั้งหมด'}</button>`).join('')}</div>
  <div class="sectionTitle"><h2>ส่งแล้ว ${completed} / ${tasks.length} งาน</h2><button class="soft" data-a="reloadTasks" ${taskLoading?'disabled':''}>${taskLoading?'กำลังโหลด…':'รีเฟรชงาน'}</button></div>
  ${taskProblem?'<p role="alert">ลิงก์อาจหมดอายุหรือถูกใช้ในแท็บอื่น ลองรีเฟรชหรือติดต่อทีมวิชาการ</p>':''}
  ${pending.map(([id,a])=>`<section class="surface taskWarn"><p>${html(a.taskName||sets[id].title)} · ยังไม่บันทึกผล หากทีมวิชาการปิดรับงานแล้ว ให้ขอให้ทีมวิชาการเปิดอีกครั้ง</p><div class="actions"><button class="soft" data-a="open" data-id="${id}">ดูรอบค้าง</button><button class="soft" data-a="dropAsk" data-id="${id}">ล้างรอบค้าง</button></div></section>`).join('')}
  ${tasks.length?'<div class="subjectGrid">'+visible.map(panel).join('')+'</div>':taskProblem||taskLoading?'':'<section class="surface taskWarn"><h2>ยังไม่มีงานที่เปิดรับ</h2><p>เมื่อทีมวิชาการมอบหมายข้อสอบแล้ว กดรีเฟรชงานเพื่อเริ่มสอบได้เลย</p></section>'}
  <p class="lessonNote">แต่ละงานส่งได้ครั้งเดียว ทำงานวิชาเดียวกันทีละชุด และอย่าปิดแท็บจนกว่าจะบันทึกคะแนนสำเร็จ</p></div>`;
}

const glyph8=(p,w=17)=>'<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+p+'"/></svg>';
const clock8=glyph8('M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2'),paper8=glyph8('M6 3h9l4 4v14H5V3h1M9 10h6M9 14h6M9 18h3'),arrow8=glyph8('M4 12h16m-6-6 6 6-6 6',19);
const art8=`<svg class="art8" viewBox="0 0 480 245" fill="none" aria-hidden="true">
<defs>
<linearGradient id="cover" x2=".9" y2=".85"><stop stop-color="#9885ff"/><stop offset="1" stop-color="#6346d7"/></linearGradient>
<linearGradient id="page" x2=".8" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#e9e8ff"/></linearGradient>
<linearGradient id="gold"><stop stop-color="#ffac28"/><stop offset=".45" stop-color="#ffe586"/><stop offset="1" stop-color="#ff972a"/></linearGradient>
<filter id="shade8" x="-50%" y="-50%" width="200%" height="220%"><feDropShadow dx="3" dy="10" stdDeviation="8" flood-color="#2c185d" flood-opacity=".21"/></filter>
<pattern id="mesh8" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M0 24V0H24" stroke="#c8bef8" stroke-width=".9"/></pattern>
</defs>
<circle cx="280" cy="135" r="154" fill="url(#mesh8)"/>
<path d="M45 186C-15 111 356-9 424 51S206 249 68 200" stroke="#ad96f0" stroke-dasharray="5 7" stroke-width="1.8"/>
<g filter="url(#shade8)"><g transform="rotate(13 275 140)"><rect x="206" y="36" width="154" height="199" rx="13" fill="#322375"/><rect x="206" y="32" width="154" height="196" rx="13" fill="url(#cover)"/><path d="M226 34v192" stroke="#563cbb" stroke-width="3"/><path d="M243 57h95v32h-95z" fill="#eeeaff"/></g>
<g transform="rotate(-12 218 145)"><rect x="151" y="41" width="146" height="190" rx="13" fill="#b3aeeb"/><rect x="151" y="35" width="146" height="190" rx="13" fill="url(#page)"/>
<rect x="191" y="27" width="67" height="20" rx="7" fill="#423379"/><rect x="191" y="23" width="67" height="20" rx="7" fill="#6754b7"/><rect x="205" y="30" width="39" height="5" rx="2" fill="#aca1ff"/>
<path d="M174 68h48" stroke="#3b316e" stroke-width="8" stroke-linecap="round"/>
<path d="M174 82h95M208 111h59m-59 35h44m-44 35h59" stroke="#c5c3e7" stroke-width="5" stroke-linecap="round"/>
<g fill="#c7f5e9" stroke="#35b99e" stroke-width="2"><rect x="173" y="99" width="22" height="22" rx="5"/><rect x="173" y="135" width="22" height="22" rx="5"/></g><rect x="173" y="170" width="22" height="22" rx="5" fill="#fff" stroke="#b5addf" stroke-width="2"/>
<path d="m178 109 6 6 13-15m-19 45 6 6 13-15" stroke="#128775" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>
<g transform="translate(359 29) rotate(35)"><rect width="28" height="157" rx="5" fill="url(#gold)"/><path d="M0 155h28l-14 37z" fill="#ffdaa6"/><path d="m9 179 5 13 5-13z" fill="#31235b"/><rect width="28" height="25" rx="7" fill="#ff878a"/><path d="M0 20h28v14H0z" fill="#fff"/><path d="M0 28h28v7H0z" fill="#cbc9ec"/></g>
<g transform="translate(73 76) rotate(-12)"><rect width="67" height="54" rx="14" fill="#422aa1"/><rect y="-4" width="67" height="54" rx="14" fill="url(#cover)"/><text x="12" y="33" font-family="Georgia" font-weight="bold" font-style="italic" font-size="30" fill="white">x²</text></g>
<g transform="translate(361 136) rotate(12)"><circle r="29" fill="#178f8b"/><circle cy="-4" r="29" fill="#2cc6ab"/><path d="m-12-5 9 9 16-18" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="6"/></g></g>
<path d="M114 154q3 17 18 19-15 2-18 19-2-17-18-19 16-2 18-19M406 66q2 13 14 15-12 1-14 15-1-14-14-15 13-2 14-15" fill="#ffac18"/><circle cx="69" cy="148" r="5" fill="#8c70ef"/><circle cx="389" cy="192" r="6" fill="#afa3ff"/></svg>`;
function home(){
 if(!signed.practice)return assignedHome();
 const families=['SAT','CU-ATS','CU-AAT','TBAT','ACT','UCAT','AKAT','IELTS'];
 const ids=families.flatMap(f=>Object.keys(sets).filter(id=>sets[id].family===f&&(!filterFamily||filterFamily===f)));
 const total=selections.reduce((n,k)=>n+(counts[k]?minutesFor(k,counts[k]):0),0);
 const pending=Object.keys(data).filter(k=>sets[k]&&!data[k].receipt);
 return `<div class="wrap landing8">${student?studentBar():''}
 <section class="banner8"><div><b class="over8">IGNITE &nbsp; / &nbsp; PLACEMENT TEST</b>
 <h1>เลือกวิชาที่ต้องการสอบ</h1><p>${student?'ดูผลสอบ ทำข้อที่ค้างไว้ หรือเลือกวิชาใหม่เพื่อเริ่มสอบ':'เลือกได้หลายวิชา ลงทะเบียนครั้งเดียว แล้วเริ่มสอบทีละวิชา'}</p>
 <div class="flow8"><b>1</b> เลือกวิชา <i></i><b>2</b> ${student?'เตรียมสอบ':'ลงทะเบียน'} <i></i><b>3</b> ทำข้อสอบ</div></div>${art8}</section>
 ${pending.length?'<div class="pending8">'+pending.map(k=>'<button class="soft" data-a="open" data-id="'+k+'">'+sets[k].title+' · '+(data[k].done?'ตรวจการส่ง':'ทำต่อข้อ '+(data[k].at+1))+' →</button>').join('')+'</div>':''}
 <div class="tabs8" aria-label="ประเภทการสอบ" role="group">${['',...families].map(f=>'<button data-a="family" aria-pressed="'+(filterFamily===f)+'" data-id="'+f+'">'+(f||'ทั้งหมด')+'</button>').join('')}</div>
 <div class="heading8"><h2>${filterFamily||'วิชาทั้งหมด'} ${ids.length?'<span>'+ids.length+' วิชา</span>':''}</h2><small>ข้อสอบตัวอย่าง · คะแนนดิบ</small></div>
 ${bankStatus==='error'?'<div class="bankNotice" role="alert">โหลดวิชาไม่สำเร็จ <button class="soft" data-a="refresh">ลองอีกครั้ง</button></div>':''}
 <div class="subjectGrid grid8">${ids.map(subjectButton).join('')}${!filterFamily||filterFamily==='IELTS'?'<div class="tile8 soon8"><b>IELTS</b><span>เร็ว ๆ นี้</span><small>ยังไม่เปิดสอบ</small></div>':''}</div>
 <p class="lessonNote">ใช้ผลเพื่อวางแผนการเรียนเบื้องต้นเท่านั้น คะแนนนี้ไม่ใช่คะแนนมาตรฐานของสนามสอบ</p>
 ${student?'':'<aside class="tray8"><div><strong aria-live="polite">เลือกแล้ว '+selections.length+' วิชา</strong><small>'+(total?'เวลารวม '+total+' นาที':'เลือกอย่างน้อย 1 วิชา')+'</small></div>'+(selections.length?'<button class="clear8" data-a="reset8">ล้าง</button>':'')+'<button class="btn" data-a="proceed" '+(selections.length?'':'disabled')+'>ลงทะเบียนต่อ '+arrow8+'</button></aside>'}</div>`;
}
function subjectButton(id){
 const s=sets[id],a=data[id],n=a?.edition?.items?.length||counts[id],ready=n||a,sel=selections.includes(id)&&!student;
 const status=a?.receipt?'ดูผล '+a.receipt.score+'/'+a.receipt.total_questions:a?.done?'ตรวจการส่ง':a?'ทำต่อ':!ready?(bankStatus==='loading'?'กำลังโหลด…':'ยังไม่เปิดสอบ'):'';
 return `<button class="tile8 t-${s.type}" data-a="pick" ${student?'':'aria-pressed="'+sel+'"'} data-id="${id}" aria-label="${s.title} ${status||n+' ข้อ '+minutesFor(id,n)+' นาที'}" ${ready?'':'disabled'}>
 <span class="symbol8"><svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${paths[s.type]}</svg></span>
 <span class="check8">${student?arrow8:sel?glyph8('M5 12l5 5L19 7'):''}</span>
 <strong>${s.title.replace('Reading and Writing','Reading &amp; Writing')}</strong>
 <span class="info8">${status||paper8+' '+n+' ข้อ <i></i>'+clock8+' '+minutesFor(id,n)+' นาที'}</span></button>`
}
function minutesFor(id,n){return Math.max(1,Math.ceil(sets[id].minutes*n/5))}
function choose(id){
 if(!readyToPick||!Object.hasOwn(sets,id)||registering)return;
 chosen=id;
 if(data[id]){go(data[id].done?'result':'exam',id);return}
 if(student){offerStart(id);return}
 go('register',id);
 const form=el('registration');
 for(const [k,v] of Object.entries(draft))if(form.elements[k])form.elements[k].value=v;
}
function changeSubject(){
 if(registering)return;
 const form=el('registration');
 if(form)draft=Object.fromEntries(new FormData(form).entries());
 chosen='';selectedJob=null;go('home');
}

function artGraph(){const c=el('artgraph')?.getContext('2d');if(!c)return;c.strokeStyle='#bfa367';c.lineWidth=1;for(let n=0;n<210;n+=22){c.beginPath();c.moveTo(n,0);c.lineTo(n,152);c.stroke()}for(let n=0;n<152;n+=22){c.beginPath();c.moveTo(0,n);c.lineTo(210,n);c.stroke()}c.strokeStyle='#614c31';c.lineWidth=2;c.beginPath();c.moveTo(2,125);c.lineTo(204,125);c.moveTo(48,150);c.lineTo(48,0);c.stroke();c.lineWidth=4;c.beginPath();for(let x=6;x<201;x++){const y=115-(x-99)*(x-99)/75;if(x===6)c.moveTo(x,y);else c.lineTo(x,y)}c.stroke()}
function dataTable(t){if(!t)return '';return '<table class="datas" lang="en"><caption>'+ExamText.render(t.caption)+'</caption><thead><tr>'+t.head.map(v=>'<th scope="col">'+ExamText.render(v)+'</th>').join('')+'</tr></thead><tbody>'+t.rows.map(r=>'<tr><th scope="row">'+ExamText.render(r[0])+'</th>'+r.slice(1).map(v=>'<td>'+ExamText.render(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>'}
function marked(s){return ExamText.render(s)}
function passagePanel(q,s){const h=s.hl[s.at]||{};return '<section class="panel"><div class="smallTitle">บทอ่าน</div><div class="passage" lang="en"><p data-seg="0">'+marked(q.passage,h[0])+'</p>'+(q.notes?'<ul>'+q.notes.map((v,i)=>'<li data-seg="'+(i+1)+'">'+marked(v,h[i+1])+'</li>').join('')+'</ul>':'')+'</div><div class="hltools"><button class="soft" data-a="highlight">ไฮไลต์ข้อความ</button>'+(Object.keys(h).length?'<button class="plain" data-a="clearhl">ล้างไฮไลต์ข้อนี้</button>':'')+'</div></section>'}
function options(q,s){return '<div class="choices" role="group" aria-label="ตัวเลือกคำตอบ">'+q.options.map((o,i)=>{const l=letters[i],cut=s.cuts[s.at].includes(l);return '<div class="choiceRow"><button class="choice '+(cut?'eliminated':'')+'" data-a="answer" data-id="'+l+'" aria-pressed="'+(s.answers[s.at]===l)+'"><span class="letter">'+l+'</span><span class="optText" lang="en">'+ExamText.render(o)+'</span></button>'+(eliminator?'<button class="cut" data-a="cut" data-id="'+l+'" aria-label="ขีดฆ่าตัวเลือก '+l+'" aria-pressed="'+cut+'">⊘</button>':'')+'</div>'}).join('')+'</div>'}
function exam(){const s=state(),q=question(),isMath=sets[subject].type==='math',single=!q.passage||isMath;return '<div class="wrap exam8"><div class="bar"><div><div class="smallTitle">กำลังทำข้อสอบ'+studentLabel()+'</div><h1 lang="en">'+section().title+'</h1></div><div class="clock" id="clock"><time id="time"></time><button class="plain" data-a="timer">'+(s.hidden?'แสดงเวลา':'ซ่อนเวลา')+'</button></div></div><progress class="meter8" id="meter8" aria-label="จำนวนข้อที่ตอบแล้ว" max="'+s.answers.length+'" value="'+answered(s)+'"></progress><div class="tools">'+(q.options?'<button class="soft eliminate" data-a="eliminate" aria-pressed="'+eliminator+'">ขีดฆ่าตัวเลือก</button>':'')+'<button class="soft" data-a="desmos" aria-controls="mathDock" aria-expanded="'+(!dock.hidden)+'">Desmos</button><button class="soft" data-a="calc">เครื่องคิดเลข</button>'+(isMath?'<button class="soft" data-a="ref">แผ่นสูตร</button>':'')+'</div><div class="workarea '+(single?'math':'rw')+'">'+(single?'':passagePanel(q,s))+'<section class="panel"><div class="qmeta"><span class="qnum">ข้อ '+(s.at+1)+' / '+s.answers.length+'</span><button class="plain flag" data-a="flag" aria-pressed="'+s.flags[s.at]+'">'+(s.flags[s.at]?'★ ปักไว้แล้ว':'☆ ปักข้อทบทวน')+'</button></div>'+(isMath&&q.passage?'<p lang="en">'+ExamText.render(q.passage)+'</p>':'')+(single&&q.notes?'<ul>'+q.notes.map(v=>'<li>'+ExamText.render(v)+'</li>').join('')+'</ul>':'')+dataTable(q.table)+'<h2 class="stem" style="font-weight:400" lang="en" >'+ExamText.render(q.stem)+'</h2>'+(q.options?options(q,s):'<div class="numform"><label for="answer">คำตอบของคุณ</label><input class="answer" id="answer" inputmode="text" autocomplete="off" maxlength="32" placeholder="เช่น 5 หรือ 1/2" value="'+html(s.answers[s.at])+'"><p class="hint">พิมพ์เป็นจำนวนเต็ม ทศนิยม หรือเศษส่วน</p></div>')+'</section></div><div class="foot"><button class="soft" data-a="map">รายการข้อ <span aria-hidden="true">▦</span></button><span class="meta" id="saved">'+saveLabel()+'</span><div class="row"><button class="soft" data-a="prev" '+(s.at===0?'disabled':'')+'>ก่อนหน้า</button><button class="btn" data-a="'+(s.at===s.answers.length-1?'review':'next')+'">'+(s.at===s.answers.length-1?'ทบทวนก่อนส่ง':'ถัดไป')+'</button></div></div></div>'}
function saveLabel(){return needsSave?'บันทึกได้เฉพาะหน้านี้':'ตอบแล้ว '+answered(state())+'/'+state().answers.length+(student?' · บันทึกในแท็บนี้':' · บันทึกในเครื่อง')}
function clockText(s){const t=Math.max(0,Math.ceil((s.deadline-Date.now())/1000));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
function tick(){if(view!=='exam')return;checkTime();if(state().done){go('result');return}if(subject==='ucat'){IgnitePlacement.tick();return}el('time').textContent=state().hidden?'':clockText(state());el('clock').classList.toggle('urgent',state().deadline-Date.now()<=60000)}
function mapGrid(){const s=state();return '<div class="map">'+s.answers.map((a,i)=>'<button class="num '+(a.trim()?'answered ':'')+(s.flags[i]?'flagged':'')+'" data-a="jump" data-id="'+i+'" aria-current="'+(s.at===i)+'" aria-label="ข้อ '+(i+1)+' '+(a.trim()?'ตอบแล้ว':'ยังว่าง')+(s.flags[i]?' ปักไว้':'')+'">'+(i+1)+'</button>').join('')+'</div><p class="hint">สีฟ้า = ตอบแล้ว · สีขาว = ยังว่าง · ธงสีทอง = ปักไว้</p>'}
function review(submit){const s=state();modal(submit?'ทบทวนก่อนส่ง':'รายการข้อสอบ','<p>ตอบแล้ว <b>'+answered(s)+'</b> จาก '+s.answers.length+' ข้อ · ปักไว้ '+s.flags.filter(Boolean).length+' ข้อ</p>'+mapGrid()+(submit?'<p style="margin-top:12px">เมื่อส่งแล้วระบบจะตรวจคำตอบและบันทึกคะแนนรอบนี้</p>':'')+'<div class="actions"><button class="soft" data-a="close">ทำข้อต่อ</button><button class="btn" data-a="'+(submit?'submit':'review')+'">'+(submit?'ยืนยันส่งคำตอบ':'ทบทวนก่อนส่ง')+'</button></div>')}
function answerText(q,a){if(!a)return 'เว้นว่าง';return q.options?a+' · '+q.options[letters.indexOf(a)]:a}
function jump(i){if(i<0||i>=state().answers.length)return;state().at=i;save();go('exam')}
function start(id){if(!student||proposed?.registrationId!==student.id||proposed.id!==id||!proposed.revision)return;data[id]=makeSession(id);save();go('exam',id)}
function rememberSelection(){if(view!=='exam'||!question()?.passage)return;const s=getSelection();if(!s||!s.rangeCount||s.isCollapsed)return;const r=s.getRangeAt(0),node=n=>n.nodeType===1?n:n.parentElement;const seg=node(r.startContainer).closest('[data-seg]');if(!seg||seg!==node(r.endContainer).closest('[data-seg]')){selection=null;return}const before=r.cloneRange();before.selectNodeContents(seg);before.setEnd(r.startContainer,r.startOffset);selection={seg:seg.dataset.seg,a:before.toString().length,b:before.toString().length+r.toString().length}}
function highlight(){rememberSelection();if(!selection){say('เลือกข้อความในย่อหน้าหรือบรรทัดที่ต้องการก่อน');return}const s=state(),{seg,a,b}=selection;const h=s.hl[s.at]??={};const ranges=[...(h[seg]||[]),[a,b]].sort((x,y)=>x[0]-y[0]),merged=[];for(const pair of ranges){const last=merged.at(-1);if(last&&last[1]>=pair[0])last[1]=Math.max(last[1],pair[1]);else merged.push([...pair])}h[seg]=merged;selection=null;save();paint()}
let calc={display:'0',base:null,op:null,fresh:true};
const dock=document.createElement('aside');
dock.id='mathDock';dock.hidden=true;dock.setAttribute('aria-label','Desmos');
document.body.append(dock);
let dockSession=null;
function clearDock(){
 dock.hidden=true;dock.replaceChildren();dockSession=null;dock.className='';document.body.classList.remove('withDock');
 calc={display:'0',base:null,op:null,fresh:true};
}
function switchDock(open){
 if(open&&(!state()||subject==='ucat'||view!=='exam'||state().done))return;
 if(open&&!dockSession){
  dockSession=state();
  const sat=subject==='math';
  const url=sat?'https://www.desmos.com/testing/collegeboard/graphing':'https://www.desmos.com/calculator';
  dock.innerHTML='<div class="dockBar"><strong>Desmos'+(sat?' · SAT':'')+'</strong><button type="button" id="sizeDock">ขยาย</button><button type="button" id="hideDock" aria-label="ปิด Desmos">ปิด ×</button></div><iframe title="Desmos Graphing Calculator" referrerpolicy="no-referrer" src="'+url+'"></iframe><div class="dockBar"><a href="'+url+'" rel="noopener noreferrer" target="_blank">เปิด Desmos ในแท็บใหม่ ↗</a><button type="button" id="baseDock">เครื่องคิดเลขพื้นฐาน</button></div>';
  el('hideDock').onclick=()=>switchDock(false);
  el('sizeDock').onclick=()=>{el('sizeDock').textContent=dock.classList.toggle('large')?'ย่อ':'ขยาย'};
  el('baseDock').onclick=()=>{switchDock(false);calculator()};
 }
 dock.hidden=!open;
 document.body.classList.toggle('withDock',open);
 const b=app.querySelector('[data-a="desmos"]');
 b?.setAttribute('aria-expanded',String(open));
 if(open)el('hideDock').focus({preventScroll:true});else b?.focus({preventScroll:true});
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open&&!dock.hidden)switchDock(false)});
function calculator(){modal('เครื่องคิดเลขพื้นฐาน','<div class="calcdisplay" id="calcvalue" aria-live="polite">'+html(calc.display)+'</div><div class="keypad">'+['AC','⌫','±','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','='].map(c=>'<button class="'+(c==='='?'btn':'soft')+'" data-a="key" data-id="'+c+'">'+c+'</button>').join('')+'</div>')}
function key(k){const c=calc;if(k==='AC'){calc={display:'0',base:null,op:null,fresh:true}}else if(/^[0-9.]$/.test(k)){if(c.fresh){c.display=k==='.'?'0.':k;c.fresh=false}else if(c.display.length<15&&!(k==='.'&&c.display.includes('.')))c.display=c.display==='0'&&k!=='.'?k:c.display+k}else if(k==='⌫'){c.display=c.fresh?'0':(c.display.slice(0,-1)||'0');if(c.display==='-')c.display='0';c.fresh=false}else if(k==='±'){c.display=String(-Number(c.display));c.fresh=false}else {const val=Number(c.display);if(c.op&&(!c.fresh||k==='=')){const v={'+':()=>c.base+val,'−':()=>c.base-val,'×':()=>c.base*val,'÷':()=>c.base/val}[c.op]();if(!Number.isFinite(v)){calc={display:'Error',base:null,op:null,fresh:true};el('calcvalue').textContent=calc.display;return}c.display=String(Number(v.toPrecision(12)))}c.base=Number(c.display);c.op=k==='='?null:k;c.fresh=true}el('calcvalue').textContent=calc.display}
function goHome(){if(view==='register'){changeSubject();return}if(view==='exam'){modal('กลับหน้าเลือกวิชา?','<p>ระบบจะเก็บคำตอบไว้ เวลาของวิชานี้จะเดินต่อจนหมด</p><div class="actions"><button class="soft" data-a="close">ทำข้อต่อ</button><button class="btn" data-a="home">กลับหน้าหลัก</button></div>')}else go('home')}
el('brand').onclick=goHome;
document.addEventListener('selectionchange',rememberSelection);
document.addEventListener('input',e=>{if(e.target.id==='answer'&&view==='exam'){if(checkTime()&&state().done){go('result');return}state().answers[state().at]=e.target.value.trim();save();el('saved').textContent=saveLabel();el('meter8').value=answered(state())}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,id=b.dataset.id;if(checkTime()&&view==='exam'&&state().done){go('result');return}const s=state();
 switch(a){
 case 'pick':if(student){choose(id)}else{selections=selections.includes(id)?selections.filter(x=>x!==id):[...selections,id];paint();document.querySelector('[data-id="'+id+'"][data-a="pick"]')?.focus({preventScroll:true})}break;
 case 'proceed':if(selections.length)choose(selections[0]);break;
 case 'family':filterFamily=id;paint();document.querySelector('[data-a="family"][aria-pressed="true"]')?.focus({preventScroll:true});break;
 case 'reset8':if(!student){selections=[];paint()}break;
 case 'help8':modal('วิธีทำ Placement Test','<p>1. เลือกวิชาที่สนใจ แล้วกดลงทะเบียนต่อ หากได้รับลิงก์เฉพาะกลุ่ม ให้เลือกงานที่ได้รับมอบหมาย</p><p>2. กรอกข้อมูลและตรวจอีเมลที่จะใช้รับคะแนน กดเริ่มสอบเมื่อพร้อมเท่านั้น</p><p>3. จับเวลาแยกแต่ละวิชา ปักข้อที่ต้องการทบทวน แล้วตรวจคำตอบก่อนส่ง เมื่อหมดเวลาระบบจะส่งอัตโนมัติ</p><p>คำตอบเก็บในแท็บนี้ระหว่างสอบ เวลาเดินต่อแม้รีเฟรช โปรดอย่าปิดแท็บ และกดจบการใช้งานเมื่อเสร็จหากใช้เครื่องร่วมกัน</p><button class="btn" data-a="close">เข้าใจแล้ว</button>');break;
 case 'pdf8':if(s?.receipt)try{pdf8(s.receipt)}catch{say('สร้าง PDF ไม่สำเร็จ กรุณาลองใหม่')}break;
 case 'change':changeSubject();break;
 case 'refresh':refreshBank();break;
 case 'history':showHistory();break;
 case 'task':startTask(id);break;
 case 'reloadTasks':refreshTasks();break;
 case 'dropAsk':if(data[id]&&!data[id].receipt&&!pendingRequests.has(data[id].submissionId))
   modal('ล้างคำตอบที่ยังไม่ส่ง?','<p>เมื่อล้างแล้วจะกู้คำตอบในแท็บนี้ไม่ได้ คะแนนที่ส่งสำเร็จยังอยู่ในระบบ</p><div class="actions"><button class="soft" data-a="close">ยกเลิก</button><button class="btn" data-a="drop" data-id="'+id+'">ยืนยันล้างรอบค้าง</button></div>');break;
 case 'drop':if(data[id]&&!data[id].receipt&&!pendingRequests.has(data[id].submissionId)){delete data[id];save();go('home')}break;
 case 'open':if(data[id])go(data[id].done?'result':'exam',id);else offerStart(id);break;
 case 'start':start(id);break;case 'close':closeDialog();break;case 'home':go('home');break;
 case 'flag':s.flags[s.at]=!s.flags[s.at];save();paint();break;
 case 'timer':s.hidden=!s.hidden;save();paint();break;
 case 'eliminate':eliminator=!eliminator;paint();break;
 case 'cut':{const cuts=s.cuts[s.at];if(cuts.includes(id))s.cuts[s.at]=cuts.filter(l=>l!==id);else{cuts.push(id);if(s.answers[s.at]===id)s.answers[s.at]=''}save();paint();break}
 case 'answer':s.answers[s.at]=id;s.cuts[s.at]=s.cuts[s.at].filter(l=>l!==id);save();paint();break;
 case 'prev':jump(s.at-1);break;case 'next':jump(s.at+1);break;case 'jump':jump(Number(id));break;
 case 'map':review(false);break;case 'review':review(true);break;
 case 'submit':freezeAttempt(subject, false);go('result');break;
 case 'sync':sendAttempt(subject);break;
 case 'retry':offerStart(subject,true);break;
 case 'desmos':switchDock(dock.hidden);break;
 case 'calc':calculator();break;case 'key':key(id);break;
 case 'ref':modal('แผ่นสูตร Math','<ul class="ref"><li>เส้นรอบวงกลม &nbsp; C = 2πr</li><li>พื้นที่วงกลม &nbsp; A = πr²</li><li>ความยาวส่วนโค้ง &nbsp; s = (θ / 360°) × 2πr</li><li>พื้นที่สามเหลี่ยม &nbsp; A = ½bh</li><li>ทฤษฎีบทพีทาโกรัส &nbsp; a² + b² = c²</li></ul>');break;
 case 'highlight':highlight();break;case 'clearhl':delete s.hl[s.at];selection=null;save();paint();break}
});
document.addEventListener('keydown',e=>{if(!dialog.open||!el('calcvalue'))return;const k=({'Enter':'=','=':'=','Backspace':'⌫','Delete':'AC','*':'×','/':'÷','-':'−','+':'+'})[e.key]||(/^[0-9.]$/.test(e.key)?e.key:null);if(k){e.preventDefault();key(k)}});

setInterval(()=>{if(view==='exam')tick();else if(view==='home'&&checkTime())paint()},500);
window.addEventListener('online', resumeSubmissions);
async function init(){
 app.innerHTML='<div class="wrap">กำลังโหลดวิชาสอบ…</div>';
 try{
  const res=await accountFetch('/api/session');
  if(!res.ok)throw Error();
  identify(await res.json());restore();readyToPick=true;paint();
  if(signed.practice)await refreshBank();else await refreshTasks();
  resumeSubmissions();
 }catch{app.innerHTML='<div class="wrap surface result"><h1>เปิดรอบสอบไม่ได้</h1><p>ตรวจอินเทอร์เน็ตแล้วลองใหม่ หากลิงก์งานหมดอายุหรือถูกใช้แล้ว กรุณาขอลิงก์ใหม่จากทีมวิชาการ</p><button class="btn" id="reloadPortal">ลองใหม่</button> <button class="soft" id="resetPortal">เปิดหน้าวิชาทั่วไป</button></div>';el('reloadPortal').onclick=()=>location.reload();el('resetPortal').onclick=logout;}
}
init();
