const supabaseClient=window.supabase.createClient(window.FLS3N_CONFIG.SUPABASE_URL,window.FLS3N_CONFIG.SUPABASE_PUBLISHABLE_KEY);
const form=document.getElementById('registration-form'),branchSelect=document.getElementById('branch'),participantsBox=document.getElementById('participants'),messageBox=document.getElementById('form-message'),submitBtn=document.getElementById('submit-registration');
const counts={'Kriya':1,'Mendongeng':1,'Menulis Cerita':1,'Pantomim':2,'Tari':3};
const codeInput=document.getElementById('registration-code'),verifyBtn=document.getElementById('verify-school'),verifyStatus=document.getElementById('verify-status'),schoolIdentity=document.getElementById('school-identity');
let verifiedSchoolCode='';
function clearSchoolVerification(){verifiedSchoolCode='';schoolIdentity.hidden=true;verifyStatus.textContent='Identitas sekolah belum diverifikasi.';verifyStatus.style.color='#718096'}
codeInput.addEventListener('input',clearSchoolVerification);
verifyBtn.addEventListener('click',async()=>{
 const code=codeInput.value.trim();clearSchoolVerification();
 if(!/^\\d{8}$/.test(code)){verifyStatus.textContent='Kode Pendaftaran harus terdiri dari 8 digit.';verifyStatus.style.color='#b91c1c';return}
 verifyBtn.disabled=true;verifyBtn.textContent='Memverifikasi…';verifyStatus.textContent='Menghubungi database master sekolah…';
 try{
  const {data,error}=await supabaseClient.functions.invoke('verify-school-code',{body:{code}});
  if(error)throw error;
  if(!data||data.success!==true||!data.school){verifyStatus.textContent=data?.message||'Kode Pendaftaran tidak valid.';verifyStatus.style.color='#b91c1c';return}
  const s=data.school;
  document.getElementById('verified-school-name').textContent=s.name||'—';
  document.getElementById('verified-school-village').textContent=s.village||'—';
  document.getElementById('verified-school-principal').textContent=s.principal||'—';
  document.getElementById('verified-school-phone').textContent=s.phone||'—';
  verifiedSchoolCode=code;schoolIdentity.hidden=false;verifyStatus.textContent='Kode valid. Identitas sekolah berhasil ditemukan.';verifyStatus.style.color='#166534';
 }catch(e){console.error(e);verifyStatus.textContent='Fitur verifikasi belum aktif atau sedang mengalami gangguan.';verifyStatus.style.color='#b91c1c'}
 finally{verifyBtn.disabled=false;verifyBtn.textContent='Verifikasi Kode'}
});

function renderParticipants(){const branch=branchSelect.value,count=counts[branch];if(!count){participantsBox.innerHTML='<div class="participants-placeholder">Pilih cabang lomba untuk menampilkan isian data peserta.</div>';return}participantsBox.innerHTML=Array.from({length:count},(_,i)=>'<article class="participant-card"><h3>Data Peserta '+(i+1)+'</h3><div class="field-grid"><label class="field">Nama Lengkap Peserta <span>*</span><input name="p'+i+'_name" required maxlength="150" placeholder="Nama sesuai dokumen resmi"></label><label class="field">Kelas <span>*</span><select name="p'+i+'_class" required><option value="">Pilih kelas</option><option value="III">III</option><option value="IV">IV</option><option value="V">V</option></select></label></div><div class="field-grid"><label class="field">Jenis Kelamin <span>*</span><select name="p'+i+'_gender" required><option value="">Pilih jenis kelamin</option><option value="L">Laki-laki</option><option value="P">Perempuan</option></select></label><label class="field">Tanggal Lahir <span>*</span><input name="p'+i+'_dob" type="date" required></label></div></article>').join('')}
branchSelect.addEventListener('change',renderParticipants);
function showMessage(type,text){messageBox.className='form-message '+type;messageBox.textContent=text;messageBox.hidden=false;messageBox.scrollIntoView({behavior:'smooth',block:'center'})}
form.addEventListener('submit',async event=>{event.preventDefault();messageBox.hidden=true;if(!form.reportValidity())return;if(verifiedSchoolCode!==codeInput.value.trim()){showMessage('error','Silakan verifikasi Kode Pendaftaran terlebih dahulu. Pastikan identitas sekolah sudah tampil dan sesuai.');return;}const fd=new FormData(form),branch=fd.get('branch'),participants=[];for(let i=0;i<counts[branch];i++)participants.push({full_name:String(fd.get('p'+i+'_name')||'').trim(),class:String(fd.get('p'+i+'_class')||''),gender:String(fd.get('p'+i+'_gender')||''),date_of_birth:String(fd.get('p'+i+'_dob')||'')});const payload={registration_code:String(fd.get('registration_code')||'').trim(),teacher_name:String(fd.get('teacher_name')||'').trim(),teacher_whatsapp:String(fd.get('teacher_whatsapp')||'').trim(),branch,participants,consent:document.getElementById('consent').checked};submitBtn.disabled=true;submitBtn.textContent='Memproses pendaftaran…';try{const {data,error}=await supabaseClient.functions.invoke('register-fls3n',{body:payload});if(error)throw error;if(!data||data.success!==true){showMessage('error',data?.message||'Pendaftaran gagal. Kode Pendaftaran tidak valid atau tidak sesuai dengan data sekolah. Silakan periksa kembali.');return}showMessage('success',data.message||('Pendaftaran berhasil dikirim. Nomor registrasi: '+(data.registration_number||'—')+'. Data telah tercatat otomatis dalam sistem.'));form.reset();renderParticipants()}catch(err){console.error(err);showMessage('error','Pendaftaran belum dapat diproses. Layanan validasi pendaftaran belum tersedia atau sedang mengalami gangguan. Silakan coba kembali nanti.')}finally{submitBtn.disabled=false;submitBtn.textContent='Kirim Pendaftaran ↗'}});
