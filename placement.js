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
 if(signed.practice&&student){
   filterFamily=sets[selections[0]||chosen]?.family||'';
   selections=selections.filter(k=>sets[k].family===filterFamily);
 }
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
    '<div class="heroContent"><span class="eyebrow" lang="en">STEP 02 &nbsp; / &nbsp; REGISTRATION</span><h1>วิชาที่เลือก</h1>'+
    (selectedJob?'<p>'+html(selectedJob.room+' · '+selectedJob.title)+'</p>':'')+
    '<ul>'+(selectedJob?[chosen]:selections).map(k=>'<li>'+html(sets[k].title)+' <small>'+(selectedJob?selectedJob.total:counts[k])+' ข้อ · '+minutesFor(k,selectedJob?selectedJob.total:counts[k])+' นาที</small></li>').join('')+'</ul>'+art8+'</div></section>'+
    '<form id="registration" autocomplete="off"><h2>ลงทะเบียนผู้สอบ</h2>'+
    '<p class="muted">ลงทะเบียนครั้งเดียว ใช้ข้อมูลนี้ได้ทุกวิชา ระบบจะเริ่มจับเวลาเมื่อคุณกดเริ่มสอบ</p>'+
    '<fieldset class="regFields"><legend class="srOnly">ข้อมูลผู้สอบ</legend>'+
    '<div class="wide sub96">ข้อมูลผู้สอบ</div><label>ชื่อ<input name="first_name" autocomplete="given-name" required maxlength="80" placeholder="ชื่อจริง"></label>'+
    '<label>นามสกุล<input name="last_name" autocomplete="family-name" required maxlength="80" placeholder="นามสกุล"></label>'+
    '<label class="wide">โรงเรียน<input name="school" required maxlength="160" placeholder="ชื่อโรงเรียนหรือสถาบัน"></label>'+
    '<label>ระดับชั้น<select name="grade_level" required><option value="" disabled selected>เลือกระดับชั้น</option>'+
    levels.map(v=>'<option>'+v+'</option>').join('')+'</select></label>'+
    '<label>ชื่อเล่น<input name="nickname" required maxlength="80"></label>'+
    '<div class="wide"><label for="regPhone">เบอร์โทรศัพท์</label><input id="regPhone" name="phone" type="tel" required autocomplete="tel" maxlength="30" pattern=".*[0-9๐-๙].*" aria-describedby="phoneError"><small id="phoneError" role="alert"></small></div>'+
    '<label class="wide">เป้าหมายการเรียน <span>(ไม่บังคับ)</span><input name="goal" maxlength="180" placeholder="เช่น เตรียมสมัครคณะวิศวกรรมศาสตร์"></label>'+
    '<div class="wide sub96">ช่องทางรับผลสอบ</div><label>อีเมลรับคะแนน<input name="email" autocomplete="email" required type="email" maxlength="254" placeholder="name@example.com" autocapitalize="none" spellcheck="false"></label>'+
    '<label>กรอกอีเมลซ้ำ<input name="email_again" required type="email" maxlength="254" autocapitalize="none" spellcheck="false"></label>'+
    '</fieldset><p class="regHelp">'+(selectedJob?'ใช้อีเมลที่ทีมวิชาการระบุในงานนี้เท่านั้น ':'')+'ใช้เฉพาะอีเมลของคุณ ระบบส่งคะแนนและคอร์สแนะนำไปยังที่อยู่ที่กรอกโดยไม่ใช้ OTP เมื่อใช้เครื่องร่วมกัน โปรดกดจบการใช้งานหลังสอบ</p><details class="privacy95"><summary>ข้อมูลส่วนบุคคลและการขอแก้ไขหรือลบข้อมูล</summary><p>ทีมวิชาการ Ignite ใช้ชื่อ โรงเรียน ระดับชั้น อีเมล คำตอบ และคะแนนเพื่อลงทะเบียน ตรวจข้อสอบ วางแผนการเรียน แนะนำคอร์ส และจัดทำสถิติ การลงทะเบียนต้องระบุเบอร์โทรศัพท์ ส่วนเป้าหมายการเรียนเลือกกรอกได้</p><p>ข้อมูลบันทึกใน Supabase และส่งสำเนาคะแนนให้ทีมวิชาการผ่าน Google Sheets มีการสำรองข้อมูลเพื่อกู้คืนระบบ ผู้ดูแลและทีมวิชาการที่ได้รับสิทธิ์สามารถดูรายงานและส่งออก Excel ได้ อีเมลส่งผ่าน Gmail หากระบุอีเมลผิด ผู้อื่นอาจได้รับผลของคุณ</p><p>หากต้องการสอบถามระยะเวลาเก็บข้อมูล ขอเข้าถึง แก้ไข หรือลบข้อมูล โปรดติดต่อ placementtestsat@gmail.com พร้อมรหัสผู้สอบ โดยไม่ส่งรหัสผ่าน หากยังไม่บรรลุนิติภาวะ โปรดอ่านร่วมกับผู้ปกครองก่อนลงทะเบียน</p></details><label class="accept95"><input type="checkbox" name="ack95" required> ฉันได้อ่านข้อมูลข้างต้นและตรวจสอบอีเมลรับผลแล้ว</label>'+
    '<p id="regError" role="alert"></p><button type="submit" class="btn">ลงทะเบียนและไปหน้าก่อนสอบ</button></form></div></div>';
}
function studentBar(){
  return '<div class="studentBar"><div><strong>'+html(student.name)+'</strong> <span>รหัสนักเรียน '+html(student.code)+'</span></div>'+
    '<button class="soft" data-a="history">ประวัติผลสอบของฉัน</button></div>';
}

function studentLabel(){
  return student?' · '+html(student.code):' · รอบสอบเดิม';
}
function phoneHint(value){
 return value.trim()?'กรุณาระบุเบอร์โทรศัพท์เป็นตัวเลข':'กรุณากรอกเบอร์โทรศัพท์';
}
function setupPhoneValidation(form){
 const field=form.elements.phone,feedback=el('phoneError');
 function showProblem(){
   feedback.textContent=phoneHint(field.value);
   field.setAttribute('aria-invalid','true');
 }
 field.addEventListener('invalid',showProblem);
 field.addEventListener('input',()=>{
   if(!feedback.textContent)return;
   if(field.validity.valid){feedback.textContent='';field.removeAttribute('aria-invalid')}
   else showProblem();
 });
}
async function registerStudent(form){
  if(registering||student||view!=='register')return;
  const error=el('regError'),submit=form.querySelector('button'),fields=form.querySelector('fieldset');
  error.textContent='';
  if(!form.elements.ack95.checked){error.textContent='โปรดตรวจสอบอีเมลและอ่านข้อมูลก่อนลงทะเบียน';return}
  const body={p_student_code:''}; // The server assigns a student code.
  for(const name of ['first_name','last_name','school','grade_level','email','email_again','nickname','phone','goal']){
    const field=form.elements[name],value=field.value.trim();
    if(name==='phone'&&!/[0-9๐-๙]/.test(value)){error.textContent=phoneHint(value);field.focus();return}
    if((name!=='goal'&&!value)||(name==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))){
      error.textContent=name==='email'?'กรุณากรอกอีเมลให้ครบ เช่น name@example.com':'กรุณากรอกข้อมูลให้ครบ';
      field.focus();return;
    }
    body['p_'+name]=value;
  }
  if(body.p_email.toLowerCase()!==body.p_email_again.toLowerCase()){error.textContent='อีเมลทั้งสองช่องไม่ตรงกัน';form.elements.email_again.focus();return}
  if(signed.practice&&(!selections.includes(chosen)||!filterFamily||selections.some(k=>sets[k]?.family!==filterFamily))){error.textContent='กรุณากลับไปเลือกวิชาในประเภทเดียวกัน';return}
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
function satReference(){
 modal('แผ่นสูตร SAT Math','<div id="satZoom"><button class="soft" aria-label="ย่อ" id="refMinus">−</button><output id="refScale" aria-live="polite">100%</output><button class="soft" aria-label="ขยาย" id="refPlus">＋</button><button class="soft" id="refFit">พอดีจอ</button></div><div id="satSheet" tabindex="0" role="region" aria-label="แผ่นสูตร เลื่อนเพื่อดูส่วนที่ขยาย"><img id="satImage" src="sat-math-reference.png" alt="SAT Math Reference Sheet — พื้นที่และเส้นรอบวง สามเหลี่ยมมุมฉากและมุมพิเศษ ปริมาตรรูปทรงสามมิติ เรเดียนและผลรวมมุม"></div>');
 const pane=el('satSheet'),img=el('satImage');
 let zoom=100;
 function scale(next){
  const factor=next/zoom,x=pane.scrollLeft+pane.clientWidth/2,y=pane.scrollTop+pane.clientHeight/2;
  zoom=next;img.style.width=zoom+'%';el('refScale').textContent=zoom+'%';
  el('refMinus').disabled=zoom===100;el('refPlus').disabled=zoom===300;
  pane.scrollLeft=zoom===100?0:x*factor-pane.clientWidth/2;
  pane.scrollTop=zoom===100?0:y*factor-pane.clientHeight/2;
 }
 el('refMinus').onclick=()=>scale(zoom-50);el('refPlus').onclick=()=>scale(zoom+50);el('refFit').onclick=()=>scale(100);
 scale(100);
}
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
 if(signed.practice&&filterFamily&&sets[id]?.family!==filterFamily){say('เลือกวิชาในประเภทที่ลงทะเบียนไว้เท่านั้น');return}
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
  modal(set.title,'<div class="pre96"><div>'+paper8+' <b>'+set.items.length+'</b> ข้อ</div><div>'+clock8+' <b>'+set.minutes+'</b> นาที</div></div><p class="email96">รับผลสอบที่ <strong>'+html(signed.email)+'</strong></p><p class="hint">'+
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
 return ({sent:'ส่งรายงานทางอีเมลแล้ว',queued:'รอคิวส่งอีเมล อาจใช้เวลาหลายนาทีหรือถึงรอบโควตาถัดไป ดาวน์โหลด PDF ได้ทันที',processing:'กำลังส่งรายงาน',failed:'ส่งอีเมลไม่สำเร็จ โปรดติดต่อผู้ดูแล',limited:'ถึงขีดจำกัดการส่งรายงานทางอีเมลแล้ว'})[r.delivery]||'บันทึกแล้ว';
}
const checks95=new WeakMap();
setInterval(async()=>{
 if(document.hidden||view!=='result')return;
 const r=state()?.receipt;
 if(!r||!['processing','queued'].includes(r.delivery))return;
 const v=checks95.get(r)||{i:0,next:Date.now()+30000};checks95.set(r,v);
 if(v.i>=6||Date.now()<v.next)return;
 v.next=Date.now()+[60000,120000,180000,300000,300000,300000][v.i++];
 try{const res=await accountFetch('/api/delivery?id='+encodeURIComponent(r.id));if(!res.ok)return;
 const p=await res.json();if(p.delivery&&view==='result'&&r===state()?.receipt){r.delivery=p.delivery;save();el('delivery').textContent=deliveryText(r)}}catch{}
},20000);
function results(){
 const a=state(),r=a.receipt,sending=pendingRequests.has(a.submissionId),next=selections.find(id=>id!==subject&&!data[id]?.receipt);
 const homeBtn='<button class="soft" data-a="home">'+(signed.practice?'เลือกวิชาอื่น':'กลับหน้างานสอบ')+'</button>';
 if(!r)return '<div class="wrap"><section class="surface result"><h1>'+html(section().title)+'</h1><p role="status">'+html(sending?'กำลังตรวจและบันทึกคะแนน…':submissionErrors.get(a.submissionId)||'รอส่งคำตอบ')+'</p><div class="actions">'+homeBtn+(sending?'':'<button class="btn" data-a="sync">ลองส่งอีกครั้ง</button>')+'</div></section></div>';
 return report8(r,a);
}
function insights91(r,a){
 const levels=Array.isArray(r.scale90)&&r.scale90.length?r.scale90:[{"min":0,"label":"ควรทบทวนพื้นฐาน"},{"min":40,"label":"กำลังพัฒนา"},{"min":70,"label":"พื้นฐานดี"},{"min":85,"label":"พร้อมต่อยอด"}];
 const total=r.total_questions,score=r.score,blank=a.answers.length-answered(a);
 const ix=levels.reduce((i,l,k)=>score*100>=l.min*total?k:i,0);
 const level=r.level90||levels[ix].label;
 const rows=r.skills.filter(s=>s.total>0).map(s=>({...s,good:s.correct*10>=7*s.total,pct:percent91(s.correct,s.total)})).sort((a,b)=>b.correct*a.total-a.correct*b.total||b.total-a.total);
 const time=Date.parse(r.submitted_at);
 const date=Number.isFinite(time)?new Intl.DateTimeFormat('th-TH',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Bangkok'}).format(time)+' น. (ไทย)':'';
 return {total,score,blank,wrong:total-score-blank,ix,levels,level,rows,date,pct:percent91(score,total),version:r.version90?'เกณฑ์รุ่น '+r.version90:'เกณฑ์เดิม'};
}
function percent91(n,t){return Math.round(n*1000/t)/10+'%'}
function report8(r,a){
 const m=insights91(r,a),next=selections.find(id=>id!==subject&&!data[id]?.receipt);
 return `<div class="wrap report8 report91">
 <div class="heading8"><div><small class="kicker96">IGNITE &nbsp; / &nbsp; STUDENT REPORT</small><h1>รายงานผลสอบ</h1><p>${html(student.name)}${student.code?' · '+html(student.code):''}${m.date?' · '+html(m.date):''}</p></div>
 <button class="btn download91" data-a="pdf8">${glyph8('M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5')} ดาวน์โหลด PDF</button></div>
 <section class="hero91"><div class="circle91" style="--score:${100*m.score/m.total}%"><div><b>${m.pct}</b><small>คะแนนรวม</small></div></div>
 <div class="title91"><small>PLACEMENT TEST${a.expired?' · หมดเวลา':''}</small><h2>${html(r.title)}</h2><span>ระดับความสามารถ</span> <b>${html(m.level)}</b></div>
 <div class="stats91"><strong>${m.score} <span>/ ${m.total} ข้อ</span></strong><div>ตอบถูก ${m.score} · ผิด ${m.wrong} · เว้น ${m.blank}</div></div></section>
 <section class="course92"><div><small>RECOMMENDED COURSE</small><h2>คอร์สแนะนำ</h2></div><div><strong>${html(r.course||'สอบถามทีม Academic')}</strong><p>${html(r.courseNote||('ทีมวิชาการแนะนำคอร์สนี้จากผลสอบ '+r.title+' ของคุณ'))}</p></div></section>
 <div class="layout91"><section class="surface chart91"><h2>ผลรายทักษะ</h2>
 ${m.rows.map(s=>`<div class="row91"><div><strong>${html(s.name)}</strong><small>${s.correct} / ${s.total} ข้อ</small><b>${s.pct}</b></div><div class="bar91"><i style="width:${100*s.correct/s.total}%"></i></div><small>${s.good?'★ จุดแข็ง ':''}${s.blank?' เว้น '+s.blank+' ข้อ':''}</small></div>`).join('')||'<p>ไม่มีข้อมูลทักษะในรอบนี้</p>'}
 <p class="note91">คิดจากจำนวนข้อที่ตอบถูก รวมข้อที่เว้นไว้ในจำนวนข้อทั้งหมด ทักษะที่มีข้อสอบน้อยควรใช้เป็นแนวทางเบื้องต้น</p></section>
</div>
 <section class="surface scale91"><div><h2>เกณฑ์ระดับความสามารถ</h2><small>${html(m.version)} · ใช้คะแนนก่อนปัดเศษ</small></div>
 <div class="ladder91">${m.levels.map((l,i)=>`<span class="${i===m.ix?'here91':''}"><small>${l.min}% ขึ้นไป</small><strong>${i===m.ix?'✓ ':''}${html(l.label)}</strong></span>`).join('')}</div>
</section>
 <p class="note91">ผลนี้ใช้วางแผนการเรียนเบื้องต้น ระดับรวมใช้เกณฑ์รายวิชาของทีม Academic ส่วนจุดแข็งรายทักษะใช้เกณฑ์ 70% ผลสอบนี้ไม่ใช่คะแนนมาตรฐานของสนามสอบ</p>
 <p class="mail8">${glyph8('M2 4h20v16H2zM2 5l10 8L22 5')} <span id="delivery" role="status">${deliveryText(r)}</span> · ${html(signed.email)}</p>
 <div class="actions">${signed.practice&&next?'<button class="btn" data-a="pick" data-id="'+next+'">ทำวิชาถัดไป · '+html(sets[next].title)+'</button>':''}
 <button class="soft" data-a="home">${signed.practice?'เลือกวิชาอื่น':'กลับหน้างานสอบ'}</button>
 ${signed.practice?'<button class="soft" data-a="retry">ลองทำวิชานี้อีกครั้ง</button>':''}</div></div>`
}
// Rasterize each page locally so the PDF includes Thai glyphs without remote fonts.
const logo96=new Image();
const mark96=document.querySelector('#brand svg');
if(mark96){const icon=mark96.cloneNode(true);icon.setAttribute('width','360');icon.setAttribute('height','175');logo96.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(icon))}
function pdf8(r){
 const m=insights91(r,state()),pages=[],canvas=document.createElement('canvas');canvas.width=1240;canvas.height=1754;
 const c=canvas.getContext('2d'),ink='#262930',muted='#555962',purple='#861819',mint='#18639c',orange='#a55013';
 const bytes=str=>Uint8Array.from(atob(str),x=>x.charCodeAt(0));
 const font=(s,b)=>{c.font=(b?'bold ':'')+s+'px "Segoe UI",Tahoma,Arial,sans-serif'};
 function label(str,x,y,s=26,color=ink,b=false,w=1090,align='left'){
  font(s,b);c.fillStyle=color;c.textAlign=align;c.fillText(String(str),x,y,w);c.textAlign='left';
 }
 function box(x,y,w,h,bg,radius=12){
  if(w<=0)return;c.fillStyle=bg;c.beginPath();
  if(c.roundRect)c.roundRect(x,y,w,h,Math.min(w/2,h/2,radius));else c.rect(x,y,w,h);c.fill();
 }
 function wrap(str,w,size,b=false){
  font(size,b);let line='',lines=[];
  const words=typeof Intl.Segmenter==='function'?Array.from(new Intl.Segmenter('th',{granularity:'word'}).segment(str),x=>x.segment):[...str];
  for(const word of words){
   if(c.measureText(line+word).width>w&&line){lines.push(line.trimEnd());line=''}
   if(!line&&!word.trim())continue;
   if(c.measureText(word).width<=w){line+=word;continue}
   for(const ch of word){if(c.measureText(line+ch).width>w){lines.push(line);line=''}line+=ch}
  }
  return [...lines,line.trimEnd()];
 }
 function short(s,w,size){
  font(size,true);if(c.measureText(s).width<=w)return s;
  let line='';for(const ch of s){if(c.measureText(line+ch+'…').width>w)break;line+=ch}return line+'…';
 }
 let y;
 function head(){
  box(0,0,1240,1754,'white',0);
  if(logo96.naturalWidth)c.drawImage(logo96,68,30,142,69);else label('ignite',68,83,50,ink,true);label('PLACEMENT TEST    /    รายงานผลสอบ',246,79,23,purple,true);
  label(m.date||'ผลรายบุคคล',1170,78,22,muted,false,422,'right');
  if(pages.length){
   label(r.title+'  ·  '+student.name,70,151,34,ink,true,735);
   label(m.pct+'   /   '+m.level,1170,151,26,purple,true,342,'right');y=205;return;
  }
  const g=c.createLinearGradient(65,130,1170,370);g.addColorStop(0,'#5c050d');g.addColorStop(1,'#861819');box(65,120,1110,290,g,32);
  function ring(n,color){c.lineWidth=19;c.beginPath();c.arc(213,264,101,-Math.PI/2,2*Math.PI*n-Math.PI/2);c.strokeStyle=color;c.stroke()}
  ring(1,'#645599');if(m.score)ring(m.score/m.total,'#99d6ff');
  label(m.pct,213,266,47,'white',true,164,'center');label('คะแนนรวม',213,306,22,'#ffe7e6',false,170,'center');
  label(r.title,365,202,51,'white',true,740);
  label(student.name+(student.code?'  ·  '+student.code:''),365,255,27,'#f8e8e9',false,755);
  label('ระดับ  '+m.level,365,316,34,'#ffffff',true,750);
  label('ถูก '+m.score+' / '+m.total+' ข้อ      ผิด '+m.wrong+' ข้อ      เว้น '+m.blank+' ข้อ',365,369,26,'white');
  y=437;
 }
 function finish(){
  box(68,1633,1104,2,'#dedee1',0);
  label('ระดับรวมตามเกณฑ์วิชา · จุดแข็งตั้งแต่ 70% ต่อทักษะ · ใช้เพื่อวางแผนการเรียน',68,1686,21,muted,false,960);
  label('หน้า '+(pages.length+1),1172,1686,22,purple,true,145,'right');
  pages.push(bytes(canvas.toDataURL('image/jpeg',.94).split(',')[1]));
 }
 function chartHead(){
  label('ผลรายทักษะ',68,y,33,ink,true);label('จำนวนข้อที่ถูก / ทั้งหมด',1170,y,23,muted,false,620,'right');y+=53;
 }
 head();
 block('คอร์สแนะนำ  ·  '+(r.course||'สอบถามทีม Academic'),r.courseNote||('แนะนำจากผลสอบ '+r.title+' รอบนี้ตามเกณฑ์ของทีม Academic'),'#e7f2fa',mint);
 y+=42;chartHead();
 for(const s of m.rows){
  const lines=wrap(s.name,675,25,true);
  if(y+(lines.length-1)*35+65>1605){finish();head();chartHead()}
  for(const [i,line] of lines.entries())label(line,70,y+i*35,25,ink,true,710);
  label(s.correct+' / '+s.total,848,y,24,muted,false,104,'right');
  label(s.good?'จุดแข็ง':'',1004,y,23,s.good?mint:purple,true,141,'right');
  label(s.pct,1168,y,26,s.good?mint:purple,true,145,'right');
  y+=(lines.length-1)*35;
  box(70,y+17,1100,15,'#eeeef0');box(70,y+17,1100*s.correct/s.total,15,'#18639c');
  y+=81;
 }
 function block(title,body,bg,color){
  const lines=wrap(body,1032,25);
  const h=75+lines.length*37;
  if(y+h>1610){finish();head()}
  box(65,y,1110,h,bg,18);label(title,96,y+43,28,color,true,1036);
  lines.forEach((l,i)=>label(l,96,y+84+i*37,25,ink,false,1040));y+=h+19;
 }
 block('เกณฑ์ขั้นต่ำรายระดับ · '+m.version+' · ใช้คะแนนก่อนปัดเศษ',m.levels.map(l=>l.min+'% '+l.label).join('    /    '),'#f4f6fa',ink);
 finish();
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
  if(view==='register'){app.innerHTML=registrationPage();setupPhoneValidation(el('registration'));artGraph();return;}
  checkTime();
  if(view==='exam' && state().done) view='result';
  const scroll96=app.querySelector('.tabs8')?.scrollLeft||0;
  const reading96=app.querySelector('.workarea.rw .panel')?.scrollTop||0;
  app.innerHTML=view==='home'?home():view==='exam'?exam():results();
  document.body.dataset.stage=view;
  if(view==='exam') {
    const st=state(),hl=st.hl[st.at]||{};
    for(const segment of app.querySelectorAll('[data-seg]'))ExamText.highlight(segment,hl[segment.dataset.seg]);
    const reading=app.querySelector('.workarea.rw .panel');if(reading)reading.scrollTop=reading96;
    tick();
  }
  if(view==='home'){
    artGraph();const tabs=app.querySelector(".tabs8");if(tabs)tabs.scrollLeft=scroll96;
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
const art8=`<svg class="art8" viewBox="0 0 480 250" fill="none" aria-hidden="true">
<defs>
<linearGradient id="wing96" x2=".7" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#aed2ed"/></linearGradient>
<linearGradient id="tail96"><stop stop-color="#423177" stop-opacity="0"/><stop offset="1" stop-color="#f2a7a6"/></linearGradient>
<linearGradient id="blue96"><stop stop-color="#4686bc" stop-opacity="0"/><stop offset="1" stop-color="#99d6ff"/></linearGradient>
<pattern id="grid96" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#ffffff" opacity=".22"/></pattern>
<path id="spark96" d="M0-14Q1-1 13 0 1 1 0 14-1 1-13 0-1-1 0-14Z"/>
</defs>
<path fill="url(#grid96)" d="M45 9h423v236H45z"/>
<circle cx="300" cy="126" r="113" fill="#f5c9cc" opacity=".12"/><circle cx="300" cy="126" r="139" stroke="#fff" opacity=".16"/>
<ellipse cx="268" cy="135" rx="208" ry="71" transform="rotate(-22 268 135)" stroke="#f5c9cc" stroke-width="1.4" stroke-dasharray="4 6" opacity=".66"/>
<path d="M-40 233Q74 280 236 132Q109 298-40 270Z" fill="url(#blue96)"/><path d="M0 218Q104 237 236 132Q113 263 0 245Z" fill="url(#tail96)"/>
<path d="M108 228Q159 209 229 151" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
<g transform="translate(6 -7)">
<path d="M139 118 404 43 291 214 246 174 210 194 203 143Z" fill="#47050b" opacity=".22" transform="translate(4 8)"/>
<path d="M139 118 404 43 206 146Z" fill="url(#wing96)"/><path d="M206 146 404 43 231 160 210 194Z" fill="#4686bc"/><path d="M210 194 231 160 265 170Z" fill="#18639c"/>
<path d="M227 150 404 43 291 214Z" fill="url(#wing96)"/><path d="M227 150 404 43 283 134Z" fill="white" opacity=".75"/>
<path d="m291 214 4-10 109-161" stroke="#aed2ed" stroke-width="2"/><path d="m304 170 25-34-39 20Z" fill="#ad2931"/>
</g>
<g fill="#ffffff"><use href="#spark96" x="134" y="62"/><use href="#spark96" x="387" y="170"/></g>
<g fill="white"><use href="#spark96" transform="translate(217 28) scale(.58)"/><use href="#spark96" transform="translate(65 153) scale(.67)"/><use href="#spark96" transform="translate(344 212) scale(.65)"/></g>
<circle cx="105" cy="213" r="5" fill="#f2a7a6"/><circle cx="432" cy="121" r="8" fill="#99d6ff"/><circle cx="162" cy="41" r="4" fill="#f2a7a6"/>
</svg>`;
const familyArt100={
 SAT:'<g transform="rotate(-9 40 40)"><rect x="20" y="13" width="39" height="53" rx="5" fill="white"/><path d="M28 24h22M28 32h12M28 43h6m-3-3v6m9-4h8m-8 4h8M28 55h15"/><path d="m43 58 2-10 19-23 7 6-19 23Z" fill="#a5d4f2" stroke="#18639c"/><path d="m61 29 7 6m-23 13 7 6" stroke="#18639c"/></g>',
 'CU-ATS':'<g transform="rotate(-12 40 40)"><path d="M31 15h18M34 16v18L16 59q-3 7 5 7h38q8 0 5-7L46 34V16" fill="white"/><path d="M27 48q7-5 14 0t12 0l9 13q1 3-4 3H22q-4 0-3-3Z" fill="#98cdea" stroke="none"/><path d="M28 47q6-4 13 0t11 0M36 27h5" stroke="#18639c"/><circle cx="37" cy="56" r="2" fill="#18639c" stroke="none"/><circle cx="47" cy="59" r="2" fill="white" stroke="none"/></g><circle cx="56" cy="23" r="5" fill="white"/><circle cx="63" cy="36" r="3"/>',
 'CU-AAT':'<path d="M10 23q15-6 30 4 15-10 30-4v38q-15-5-30 3-15-8-30-3Z" fill="#a5d4f2" stroke="#18639c"/><path d="M15 17q14-3 25 6 11-9 25-6v37q-13-2-25 6-12-8-25-6Z" fill="white"/><path d="M40 23v37M22 29l11 3m-11 6 9 2m-9 7 11 2"/><path d="m46 44 12-16v16Zm8-5h4" stroke="#18639c"/>',
 TBAT:'<g transform="rotate(32 40 40)"><path d="M22 12c0 34 36 22 36 56M58 12c0 34-36 22-36 56" stroke-width="5" stroke="white"/><path d="M24 17h32M28 25h24M35 33h10M24 63h32M28 55h24M35 47h10" stroke="#649fc8"/><path d="M22 12c0 34 36 22 36 56" stroke-width="4"/><path d="M58 12c0 34-36 22-36 56" stroke-width="4" stroke="#18639c"/></g>',
 ACT:'<g transform="rotate(-6 40 40)"><rect x="12" y="17" width="56" height="46" rx="6" fill="white"/><path d="M21 54H59" stroke="#18639c"/><path d="M27 47v-6m13 6V34m13 13V30" stroke="#81bcdc" stroke-width="7"/><path d="m21 35 13-11 11 3 16-14m-10 0h10v10"/></g>',
 UCAT:'<path d="M40 66 16 42C-1 23 23 4 40 23 57 4 81 23 64 42Z" fill="white"/><path d="M10 39h18l5-9 8 21 7-16 4 4h18" stroke="#18639c" stroke-width="3.5"/>',
 AKAT:'<g transform="rotate(-10 40 40)"><path d="M39 12 67 27 39 43 11 27Z" fill="white"/><path d="M11 27 39 43V69L11 53Z" fill="#d8ecfa"/><path d="M67 27 39 43V69L67 53Z" fill="#91c7e8" stroke="#18639c"/><path d="m25 20 28 15v26M53 20 25 35v26M11 40l28 16 28-16"/></g>',
 IELTS:'<circle cx="36" cy="37" r="24" fill="white" stroke="#18639c"/><path d="M12 37h48M17 24q19 7 38 0M17 50q19-7 38 0M36 13c-15 9-15 39 0 48 15-9 15-39 0-48Z" stroke="#18639c" stroke-width="2"/><path d="M42 38h21q7 0 7 7v9q0 7-7 7h-4l-10 7v-7h-7q-6 0-6-7v-9q0-7 6-7Z" fill="white"/><path d="M45 50h.5m7 0h.5m7 0h.5" stroke-width="4"/>'
};
function familyCard100(f,i){
 const soon=f==='IELTS',locked=student&&filterFamily&&filterFamily!==f;
 const n=Object.values(sets).filter(s=>s.family===f).length;
 const label=soon?'เร็ว ๆ นี้':n+' วิชา';
 return `<button class="family100" aria-controls="subjectPanel" data-a="family" aria-label="${f}" aria-describedby="count100-${i}" aria-pressed="${filterFamily===f}" data-id="${f}" ${soon||locked?'disabled':''}>
 <svg aria-hidden="true" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">
 <circle class="halo100" cx="40" cy="40" r="37" stroke="none"/>${familyArt100[f]}
 </svg><span>${f}<small id="count100-${i}">${label}</small></span>
 ${filterFamily===f?'<span class="corner102" aria-hidden="true">'+glyph8('M5 12l5 5L19 7',16)+'</span>':''}</button>`;
}
let subjectPage=false;
function validFamily(f){
 return !!f&&Object.values(sets).some(s=>s.family===f);
}
function pickerFromURL(){
 const f=new URL(location.href).searchParams.get('exam');
 return validFamily(f)?f:'';
}
function pickerURL(f){
 const url=new URL(location.href);
 if(f)url.searchParams.set('exam',f);else url.searchParams.delete('exam');
 return url;
}
function renderPicker(f){
 subjectPage=!!f;
 if(f)filterFamily=f;
 else if(!student&&!selections.length)filterFamily='';
 closeDialog();
 paint();
 const active=app.querySelector('.types97 [aria-pressed=true]');
 if(active)active.focus({preventScroll:true});
 if(!f)window.scrollTo(0,0);
}
function openSubjects(f){
 if(!validFamily(f)||!signed.practice||view!=='home'||(subjectPage&&filterFamily===f))return;
 if((student||selections.length)&&filterFamily&&filterFamily!==f)return;
 if(subjectPage){
   history.replaceState(history.state?.igniteSubjects?{igniteSubjects:f}:null,'',pickerURL(f));
 }else history.pushState({igniteSubjects:f},'',pickerURL(f));
 renderPicker(f);
}
function backToTypes(){
 if(!signed.practice||view!=='home'||!subjectPage)return;
 if(history.state?.igniteSubjects===filterFamily&&history.length>1){history.back();return}
 history.replaceState(null,'',pickerURL(''));
 renderPicker('');
}
function restorePicker(){
 if(!signed.practice)return;
 const requested=pickerFromURL();
 if(requested&&(!student||!filterFamily||requested===filterFamily))filterFamily=requested;
 subjectPage=!!filterFamily;
 if(subjectPage&&requested!==filterFamily)history.replaceState(null,'',pickerURL(filterFamily));
}
window.addEventListener('popstate',()=>{
 if(!signed.practice||!readyToPick||registering)return;
 if(view==='register')changeSubject();
 if(view!=='home')return;
 const requested=pickerFromURL();
 if(requested&&(student||selections.length)&&filterFamily&&requested!==filterFamily){
   history.replaceState(null,'',pickerURL(''));
   renderPicker('');
 }else renderPicker(requested);
});
function pickerActions(total){
 const count=selections.length;
 const summary=count
   ? `<button type="button" class="pickSummary" data-a="list96" aria-label="ดูรายการ" title="ดูรายการวิชาที่เลือก" aria-describedby="pickTotal" aria-haspopup="dialog">
      <span id="pickTotal">เลือกแล้ว ${count} วิชา<small>รวม ${total} นาที</small></span>${glyph8('M6 9l6 6 6-6',17)}
     </button>`
   : '<span class="emptySelection">ยังไม่ได้เลือกวิชา</span>';
 return `<aside class="pickActions" aria-label="สรุปการเลือกวิชา">
   <div aria-live="polite" aria-atomic="true">${summary}</div>
   <button class="btn" data-a="proceed" ${count?'':'disabled'}>ลงทะเบียนต่อ ${arrow8}</button>
 </aside>`;
}
const rocket107=`<svg class="launchArt" viewBox="0 0 360 176" aria-hidden="true" fill="none">
<defs>
 <linearGradient id="shell107" x1=".2" y1="0" x2=".9" y2="1"><stop stop-color="#fff"/><stop offset=".54" stop-color="#f7fbff"/><stop offset="1" stop-color="#8dc3eb"/></linearGradient>
 <linearGradient id="trail107"><stop stop-color="#fb7584" stop-opacity="0"/><stop offset=".88" stop-color="#ff9573"/><stop offset="1" stop-color="#fff0bd"/></linearGradient>
 <linearGradient id="fin107" x2="1" y2="1"><stop stop-color="#45a5db"/><stop offset="1" stop-color="#0b437c"/></linearGradient>
 <path id="spark107" d="M0-8Q1-1 7 0Q1 1 0 8Q-1 1-7 0Q-1-1 0-8" fill="white"/>
</defs>
<circle cx="240" cy="83" r="123" fill="white" fill-opacity=".045"/><circle cx="240" cy="83" r="92" stroke="white" stroke-opacity=".13"/>
<ellipse cx="218" cy="96" rx="174" ry="51" transform="rotate(-20 218 96)" stroke="#fff" stroke-opacity=".4" stroke-dasharray="3 6"/>
<path d="M2 174Q109 172 191 106" stroke="url(#trail107)" stroke-width="10" stroke-linecap="round"/>
<path d="M59 182Q136 162 193 108" stroke="#ffad92" stroke-width="2" opacity=".65"/>
<path d="M52 150Q115 144 178 107" stroke="#ffd6c9" stroke-width="1.5" opacity=".65"/>
<g transform="translate(232 80) rotate(57)">
 <path d="M-9 49Q-14 68 0 91Q14 68 9 49Z" fill="#ff9763"/><path d="M-5 49Q-8 65 0 77Q8 65 5 49Z" fill="#fff3c5"/>
 <path d="M-13 35-16 53H16L13 35Z" fill="#113b62"/><path d="M-19 39h38v6h-38z" fill="#da4755"/>
 <path d="M-19 3Q-43 15-42 52L-18 34ZM19 3Q43 15 42 52L18 34Z" fill="url(#fin107)" stroke="#94d6fa" stroke-width="1"/>
 <path d="M0-68C-26-39-32 7-19 39H19C32 7 26-39 0-68Z" fill="url(#shell107)"/>
 <path d="M0-68Q-12-54-18-34Q0-39 18-34Q12-54 0-68Z" fill="#ef5964"/>
 <circle cy="-8" r="16" fill="#fff"/><circle cy="-8" r="13.5" fill="#113b62"/><circle cy="-8" r="10" fill="#3198d1"/><path d="M-6-9Q-5-14 0-14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
 <path d="M0 14Q-8 29 0 52Q8 29 0 14Z" fill="#18639c"/>
</g>
<use href="#spark107" x="130" y="57"/><use href="#spark107" x="305" y="118"/><use href="#spark107" x="195" y="22"/>
<g fill="#ffd8cb"><circle cx="100" cy="102" r="2"/><circle cx="327" cy="47" r="2.5"/><circle cx="175" cy="73" r="2"/><circle cx="235" cy="146" r="3"/><circle cx="66" cy="75" r="1.5"/></g>
</svg>`;
function steps107(){
 const steps=['เลือกวิชา',student?'เตรียมสอบ':'ลงทะเบียน','ทำข้อสอบ','รับผล'];
 return `<header class="launch107">
   <h1 tabindex="-1">เลือกประเภทการสอบ</h1>
   <ol aria-label="ขั้นตอนการสอบ">${steps.map((s,i)=>'<li'+(i?'':' aria-current="step"')+'><b>'+(i+1)+'</b>'+s+'</li>').join('')}</ol>
   ${rocket107}
 </header>`;
}
function home(){
 if(!signed.practice)return assignedHome();
 const families=['SAT','CU-ATS','CU-AAT','TBAT','ACT','UCAT','AKAT','IELTS'];
 const ids=Object.keys(sets).filter(id=>sets[id].family===filterFamily);
 const total=selections.reduce((n,k)=>n+(counts[k]?minutesFor(k,counts[k]):0),0);
 const pending=Object.keys(data).filter(k=>sets[k]&&!data[k].receipt);
 const visible=subjectPage&&ids.length;
 return `<div class="wrap landing8 pickerClean" data-count="${ids.length}">
 ${student?studentBar():''}
 ${steps107()}
 <nav class="rail107" aria-label="เลือกประเภทการสอบ">
   <div class="types97" aria-label="ประเภทการสอบ" role="group">${families.map(familyCard100).join('')}</div>
 </nav>
 ${student?'<p class="locked107">หากต้องการเปลี่ยนประเภทสอบ ให้จบการใช้งานแล้วลงทะเบียนใหม่</p>':''}
 ${pending.length?'<div class="pending8">'+pending.map(k=>'<button class="soft" data-a="open" data-id="'+k+'">'+sets[k].title+' · '+(data[k].done?'ตรวจการส่ง':'ทำต่อข้อ '+(data[k].at+1))+' →</button>').join('')+'</div>':''}
 <section class="detail107" id="subjectPanel" aria-label="เลือกวิชาย่อย">
 ${!visible?`<div class="empty107" role="status">${glyph8('M12 20V4m-6 6 6-6 6 6',20)}${selections.length?'เลือก '+html(filterFamily)+' เพื่อดู '+selections.length+' วิชาที่เลือกไว้':'เลือกประเภทการสอบด้านบนเพื่อดูวิชาย่อย'}</div>`:`
 <div class="subjectTitle107"><h2 aria-live="polite">เลือกวิชา <span>${html(filterFamily)}</span></h2>${!student&&ids.length>1?'<small>เลือกได้หลายวิชา</small>':''}</div>
 ${bankStatus==='error'?'<div class="bankNotice" role="alert">โหลดวิชาไม่สำเร็จ <button class="soft" data-a="refresh">ลองอีกครั้ง</button></div>':''}
 <div class="subjects102" role="group" aria-label="วิชา ${html(filterFamily)}">${ids.map(subjectButton).join('')}</div>
 ${student?'':pickerActions(total)}
 <p class="pickerNote"><span>ข้อสอบตัวอย่างสำหรับแนะนำคอร์สเรียน</span> <span>คะแนนนี้ไม่ใช่ผลสอบทางการ</span></p>`}
 </section></div>`;
}
function list96(){
 modal('วิชาที่เลือก · '+selections.length,selections.map(k=>'<div class="pick96"><div><strong>'+html(sets[k].title)+'</strong><small>'+counts[k]+' ข้อ · '+minutesFor(k,counts[k])+' นาที</small></div><button data-a="remove96" data-id="'+k+'" aria-label="นำ '+html(sets[k].title)+' ออก">นำออก</button></div>').join('')+'<div class="actions"><button class="soft" data-a="reset8">ล้างทั้งหมด</button><button class="btn" data-a="proceed">ลงทะเบียนต่อ</button></div>');
}
const subjectArt102={
 math:'<g transform="rotate(-8 40 40)"><rect x="19" y="12" width="42" height="56" rx="6" fill="white"/><rect x="25" y="18" width="30" height="12" rx="2" fill="#a5d4f2" stroke="#18639c"/><path d="M26 40h9m-4.5-4.5v9M45 40h9M27 52l7 7m0-7-7 7"/><path d="M45 53h9m-9 6h9" stroke="#18639c"/></g>',
 verbal:'<path d="M10 23q15-6 30 4 15-10 30-4v38q-15-5-30 3-15-8-30-3Z" fill="#a5d4f2" stroke="#18639c"/><path d="M15 17q14-3 25 6 11-9 25-6v37q-13-2-25 6-12-8-25-6Z" fill="white"/><path d="M40 23v37M22 29l11 3m-11 6 9 2m-9 7 11 2" stroke="#18639c"/><path d="m47 46 2-9 17-23 7 5-18 23Z" fill="#a5d4f2"/><path d="m49 37 6 5m8-24 7 5"/>',
 physics:'<circle cx="40" cy="40" r="7" fill="#861819" stroke="white"/><ellipse cx="40" cy="40" rx="32" ry="12" transform="rotate(-44 40 40)" stroke="#18639c"/><ellipse cx="40" cy="40" rx="32" ry="12" transform="rotate(44 40 40)"/><circle cx="19" cy="62" r="4.5" fill="#18639c" stroke="white" stroke-width="2"/><circle cx="62" cy="62" r="4.5" fill="#861819" stroke="white" stroke-width="2"/>',
 chemistry:familyArt100['CU-ATS'],
 biology:familyArt100.TBAT,
 science:'<path d="M45 24a20 20 0 1 1-10 35l6-7a11 11 0 1 0 4-20Z" fill="#a5d4f2" stroke="#18639c"/><path d="M22 65h41M44 62v3M15 47h27" stroke-width="4"/><g transform="rotate(32 36 27)"><path d="M32 16V9h8v7M30 9h12M33 37v6h6v-6" stroke="#18639c"/><rect x="29" y="16" width="14" height="21" rx="2" fill="white"/></g><circle cx="45" cy="27" r="5" fill="white" stroke="#18639c"/>'
};
function subjectButton(id){
 const s=sets[id],a=data[id],n=a?.edition?.items?.length||counts[id],ready=n||a,sel=selections.includes(id)&&!student;
 const status=a?.receipt?'ดูผล '+a.receipt.score+'/'+a.receipt.total_questions:a?.done?'ตรวจการส่ง':a?'ทำต่อ':!ready?(bankStatus==='loading'?'กำลังโหลด…':'ยังไม่เปิดสอบ'):'';
 const time=n?minutesFor(id,n):0;
 const art=subjectArt102[s.type]||familyArt100[s.family];
 const detail=n?`<small class="meta102"><span>${n} ข้อ</span><span>${time} นาที</span></small>`:'';
 return `<button class="subject102 t-${s.type}" data-a="pick" ${student?'':'aria-pressed="'+sel+'"'} data-id="${id}" aria-label="${s.title} ${status||n+' ข้อ '+time+' นาที'}" ${ready?'':'disabled'}>
 <svg class="art102" aria-hidden="true" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">
 <circle cx="40" cy="40" r="37" fill="var(--tint)" stroke="none"/>${art}
 </svg>
 <strong>${(s.part||s.title).replace('Reading and Writing','Reading &amp; Writing')}</strong>
 ${detail}${status?'<small class="status102">'+status+'</small>':''}
 <span class="corner102" aria-hidden="true">${student?arrow8:sel?glyph8('M5 12l5 5L19 7'):''}</span></button>`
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
function passagePanel(q,s){const h=s.hl[s.at]||{};return '<section class="panel"><div class="smallTitle readHead96">บทอ่าน<button class="link96" data-a="toQuestion96">ไปที่คำถาม ↓</button></div><div class="passage" lang="en"><p data-seg="0">'+marked(q.passage,h[0])+'</p>'+(q.notes?'<ul>'+q.notes.map((v,i)=>'<li data-seg="'+(i+1)+'">'+marked(v,h[i+1])+'</li>').join('')+'</ul>':'')+'</div><div class="hltools"><button class="soft" data-a="highlight">ไฮไลต์ข้อความ</button>'+(Object.keys(h).length?'<button class="plain" data-a="clearhl">ล้างไฮไลต์ข้อนี้</button>':'')+'</div></section>'}
function options(q,s){return '<div class="choices" role="group" aria-label="ตัวเลือกคำตอบ">'+q.options.map((o,i)=>{const l=letters[i],cut=s.cuts[s.at].includes(l);return '<div class="choiceRow"><button class="choice '+(cut?'eliminated':'')+'" data-a="answer" data-id="'+l+'" aria-pressed="'+(s.answers[s.at]===l)+'"><span class="letter">'+l+'</span><span class="optText" lang="en">'+ExamText.render(o)+'</span></button>'+(eliminator?'<button class="cut" data-a="cut" data-id="'+l+'" aria-label="ขีดฆ่าตัวเลือก '+l+'" aria-pressed="'+cut+'">⊘</button>':'')+'</div>'}).join('')+'</div>'}
function exam(){const s=state(),q=question(),isMath=sets[subject].type==='math',single=!q.passage||isMath;return '<div class="wrap exam8"><div class="bar"><div><div class="smallTitle">กำลังทำข้อสอบ'+studentLabel()+'</div><h1 lang="en">'+section().title+'</h1></div><div class="clock" id="clock"><time id="time"></time><button class="plain" data-a="timer">'+(s.hidden?'แสดงเวลา':'ซ่อนเวลา')+'</button></div></div><progress class="meter8" id="meter8" aria-label="จำนวนข้อที่ตอบแล้ว" max="'+s.answers.length+'" value="'+answered(s)+'"></progress><div class="tools">'+(q.options?'<button class="soft eliminate" data-a="eliminate" aria-pressed="'+eliminator+'">ขีดฆ่าตัวเลือก</button>':'')+'<button class="soft" data-a="desmos" aria-controls="mathDock" aria-expanded="'+(!dock.hidden)+'">Desmos</button><button class="soft" data-a="calc">เครื่องคิดเลข</button>'+(isMath?'<button class="soft" data-a="ref">แผ่นสูตร</button>':'')+'</div><div class="workarea '+(single?'math':'rw')+'">'+(single?'':passagePanel(q,s))+'<section class="panel">'+(single?'':'<button class="link96" data-a="toPassage96">↑ กลับไปบทอ่าน</button>')+'<div class="qmeta"><span class="qnum">ข้อ '+(s.at+1)+' / '+s.answers.length+'</span><button class="plain flag" data-a="flag" aria-pressed="'+s.flags[s.at]+'">'+(s.flags[s.at]?'★ ปักไว้แล้ว':'☆ ปักข้อทบทวน')+'</button></div>'+(isMath&&q.passage?'<p lang="en">'+ExamText.render(q.passage)+'</p>':'')+(single&&q.notes?'<ul>'+q.notes.map(v=>'<li>'+ExamText.render(v)+'</li>').join('')+'</ul>':'')+dataTable(q.table)+'<h2 class="stem" style="font-weight:400" lang="en" >'+ExamText.render(q.stem)+'</h2>'+(q.options?options(q,s):'<div class="numform"><label for="answer">คำตอบของคุณ</label><input class="answer" id="answer" inputmode="text" autocomplete="off" maxlength="32" placeholder="เช่น 5 หรือ 1/2" value="'+html(s.answers[s.at])+'"><p class="hint">พิมพ์เป็นจำนวนเต็ม ทศนิยม หรือเศษส่วน</p></div>')+'</section></div><div class="foot"><button class="soft" data-a="map">รายการข้อ <span aria-hidden="true">▦</span></button><span class="meta" id="saved">'+saveLabel()+'</span><div class="row"><button class="soft" data-a="prev" '+(s.at===0?'disabled':'')+'>ก่อนหน้า</button><button class="btn" data-a="'+(s.at===s.answers.length-1?'review':'next')+'">'+(s.at===s.answers.length-1?'ทบทวนก่อนส่ง':'ถัดไป')+'</button></div></div></div>'}
function saveLabel(){return needsSave?'บันทึกได้เฉพาะหน้านี้':'ตอบแล้ว '+answered(state())+'/'+state().answers.length+(student?' · บันทึกในแท็บนี้':' · บันทึกในเครื่อง')}
function clockText(s){const t=Math.max(0,Math.ceil((s.deadline-Date.now())/1000));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
function tick(){if(view!=='exam')return;checkTime();if(state().done){go('result');return}if(subject==='ucat'){IgnitePlacement.tick();return}el('time').textContent=state().hidden?'':clockText(state());el('clock').classList.toggle('urgent',state().deadline-Date.now()<=60000)}
function mapGrid(){const s=state();return '<div class="map">'+s.answers.map((a,i)=>'<button class="num '+(a.trim()?'answered ':'')+(s.flags[i]?'flagged':'')+'" data-a="jump" data-id="'+i+'" aria-current="'+(s.at===i)+'" aria-label="ข้อ '+(i+1)+' '+(a.trim()?'ตอบแล้ว':'ยังว่าง')+(s.flags[i]?' ปักไว้':'')+'">'+(i+1)+'</button>').join('')+'</div><p class="hint">สีฟ้า = ตอบแล้ว · สีขาว = ยังว่าง · ธงสีทอง = ปักไว้</p>'}
function review(submit){const s=state();modal(submit?'ทบทวนก่อนส่ง':'รายการข้อสอบ','<p>ตอบแล้ว <b>'+answered(s)+'</b> จาก '+s.answers.length+' ข้อ · ปักไว้ '+s.flags.filter(Boolean).length+' ข้อ</p>'+mapGrid()+(submit?'<p style="margin-top:12px">เมื่อส่งแล้วระบบจะตรวจคำตอบและบันทึกคะแนนรอบนี้</p>':'')+'<div class="actions"><button class="soft" data-a="close">ทำข้อต่อ</button><button class="btn" data-a="'+(submit?'submit':'review')+'">'+(submit?'ยืนยันส่งคำตอบ':'ทบทวนก่อนส่ง')+'</button></div>')}
function answerText(q,a){if(!a)return 'เว้นว่าง';return q.options?a+' · '+q.options[letters.indexOf(a)]:a}
function jump(i){const a=app.querySelector(".workarea.rw .panel");if(a)a.scrollTop=0;if(i<0||i>=state().answers.length)return;state().at=i;save();go('exam')}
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
function goHome(){if(view==='home'&&signed.practice&&subjectPage){backToTypes();return}if(view==='register'){changeSubject();return}if(view==='exam'){modal('กลับหน้าเลือกวิชา?','<p>ระบบจะเก็บคำตอบไว้ เวลาของวิชานี้จะเดินต่อจนหมด</p><div class="actions"><button class="soft" data-a="close">ทำข้อต่อ</button><button class="btn" data-a="home">กลับหน้าหลัก</button></div>')}else go('home')}
el('brand').onclick=goHome;
document.addEventListener('selectionchange',rememberSelection);
document.addEventListener('input',e=>{if(e.target.id==='answer'&&view==='exam'){if(checkTime()&&state().done){go('result');return}state().answers[state().at]=e.target.value.trim();save();el('saved').textContent=saveLabel();el('meter8').value=answered(state())}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,id=b.dataset.id;if(checkTime()&&view==='exam'&&state().done){go('result');return}const s=state();
 switch(a){
 case 'pick':if(!filterFamily||sets[id]?.family!==filterFamily)break;if(student){choose(id)}else{selections=selections.includes(id)?selections.filter(x=>x!==id):[...selections,id];paint();document.querySelector('[data-id="'+id+'"][data-a="pick"]')?.focus({preventScroll:true})}break;
 case 'proceed':if(selections.length)choose(selections[0]);break;
 case 'family':
 if(signed.practice){
   if(!Object.values(sets).some(s=>s.family===id)||student&&filterFamily&&filterFamily!==id)break;
   if(id!==filterFamily&&selections.length){
     modal('เปลี่ยนประเภทการสอบ?', '<p>หากเปลี่ยนเป็น '+html(id)+' ระบบจะล้างรายการ '+html(filterFamily)+' ที่เลือกไว้ '+selections.length+' วิชา</p><div class="actions"><button class="soft" data-a="close">ยกเลิก</button><button class="btn" data-a="switch97" data-id="'+html(id)+'">เปลี่ยนประเภท</button></div>');break;
   }
   openSubjects(id);break;
 }
 filterFamily=id;paint();document.querySelector('.tabs8 [aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'center'});document.querySelector('[data-a="family"][aria-pressed="true"]')?.focus({preventScroll:true});break;
 case 'list96':list96();break;
 case 'switch97':if(signed.practice&&!student&&Object.values(sets).some(s=>s.family===id)){closeDialog();selections=[];chosen='';openSubjects(id)}break;
 case 'remove96':if(!student){selections=selections.filter(k=>k!==id);paint();if(selections.length)list96();else closeDialog()}break;
 case 'reset8':closeDialog();if(!student){selections=[];paint()}break;
 case 'help8':modal('วิธีทำ Placement Test','<p>1. เลือกประเภทการสอบและหนึ่งวิชาขึ้นไปในประเภทเดียวกัน แล้วกดลงทะเบียนต่อ หากได้รับลิงก์เฉพาะกลุ่ม ให้เลือกงานที่ได้รับมอบหมาย</p><p>2. กรอกข้อมูลและตรวจอีเมลที่จะใช้รับคะแนน กดเริ่มสอบเมื่อพร้อมเท่านั้น</p><p>3. จับเวลาแยกแต่ละวิชา ปักข้อที่ต้องการทบทวน แล้วตรวจคำตอบก่อนส่ง เมื่อหมดเวลาระบบจะส่งอัตโนมัติ</p><p>คำตอบเก็บในแท็บนี้ระหว่างสอบ เวลาเดินต่อแม้รีเฟรช โปรดอย่าปิดแท็บ และกดจบการใช้งานเมื่อเสร็จหากใช้เครื่องร่วมกัน</p><button class="btn" data-a="close">เข้าใจแล้ว</button>');break;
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
 case 'toQuestion96':app.querySelector('.workarea.rw .panel+.panel')?.scrollIntoView({block:'start'});break;
 case 'toPassage96':app.querySelector('.workarea.rw .panel')?.scrollIntoView({block:'start'});break;
 case 'answer':s.answers[s.at]=id;s.cuts[s.at]=s.cuts[s.at].filter(l=>l!==id);save();paint();break;
 case 'prev':jump(s.at-1);break;case 'next':jump(s.at+1);break;case 'jump':jump(Number(id));break;
 case 'map':review(false);break;case 'review':review(true);break;
 case 'submit':freezeAttempt(subject, false);go('result');break;
 case 'sync':sendAttempt(subject);break;
 case 'retry':offerStart(subject,true);break;
 case 'desmos':switchDock(dock.hidden);break;
 case 'calc':calculator();break;case 'key':key(id);break;
 case 'ref':if(subject==='math'){satReference();break}modal('แผ่นสูตร Math','<ul class="ref"><li>เส้นรอบวงกลม &nbsp; C = 2πr</li><li>พื้นที่วงกลม &nbsp; A = πr²</li><li>ความยาวส่วนโค้ง &nbsp; s = (θ / 360°) × 2πr</li><li>พื้นที่สามเหลี่ยม &nbsp; A = ½bh</li><li>ทฤษฎีบทพีทาโกรัส &nbsp; a² + b² = c²</li></ul>');break;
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
  identify(await res.json());restorePicker();restore();readyToPick=true;paint();
  if(signed.practice)await refreshBank();else await refreshTasks();
  resumeSubmissions();
 }catch{app.innerHTML='<div class="wrap surface result"><h1>เปิดรอบสอบไม่ได้</h1><p>ตรวจอินเทอร์เน็ตแล้วลองใหม่ หากลิงก์งานหมดอายุหรือถูกใช้แล้ว กรุณาขอลิงก์ใหม่จากทีมวิชาการ</p><button class="btn" id="reloadPortal">ลองใหม่</button> <button class="soft" id="resetPortal">เปิดหน้าวิชาทั่วไป</button></div>';el('reloadPortal').onclick=()=>location.reload();el('resetPortal').onclick=logout;}
}
init();
