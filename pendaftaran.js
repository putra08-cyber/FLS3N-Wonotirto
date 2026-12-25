const supabaseClient=window.supabase.createClient(window.FLS3N_CONFIG.SUPABASE_URL,window.FLS3N_CONFIG.SUPABASE_PUBLISHABLE_KEY);
const form=document.getElementById('registration-form'),branchSelect=document.getElementById('branch'),participantsBox=document.getElementById('participants'),messageBox=document.getElementById('form-message'),submitBtn=document.getElementById('submit-registration');
const counts={'Kriya':1,'Mendongeng':1,'Menulis Cerita':1,'Pantomim':2,'Tari':3};
const codeInput=document.getElementById('registration-code'),schoolChoice=document.getElementById('school-choice');
const principalInput=document.getElementById('principal-name');
const principalBySchool={"20514217":"TRIYA MANIKA PUTRA, S.Pd.","20514218":"ENI RIANA, S.Pd.","20514219":"RIA ISTIANI, S.Pd.SD","20514220":"MUNARTI, S.Pd.","20514221":"DIAN IKACANDRA PUSPITA, S.Pd.SD","20514223":"ROMELAH, S.Pd.","20514224":"NUNGGAR NITIS LESTARI, S.Pd.SD","20514225":"NUNIK WARTINI, S.Pd.","20514231":"LINA DWIANA, S.Pd.","20514232":"KABUL, S.Pd.SD","20514252":"RETNO SUSILOWATI, S.Pd.SD","20514274":"EKO PURWOKO, S.Pd.","20514275":"PARLIK TRI HASTUTIK, S.Pd.","20514276":"HUSNATUL AINI, S.Pd.","20514373":"MAYASAROH AZMI, S.Pd.","20514388":"PENI KANTHI REJEKI, S.Pd.","20514389":"ISTIKOMAH, S.Pd.","20514403":"RICKY ULANDA KOSTRIONO, S.Pd.","20514404":"MUKHIBATUL MILA, S.Pd.I","20514500":"TAMBAR BARUDIN, S.Pd.SD","20514501":"EKO PURWOKO, S.Pd.","20514502":"VARIS PUSPITA, S.Pd.SD","20514520":"YUNI WINARSIH, S.Pd.","20514606":"DOLID ZAHROENI, S.Pd.","20514609":"MU'ASIS, S.Pd.","20514930":"DURATUL HIDAYAH, S.Ag, M.Pd.","20514931":"JOKO PRAYITNO, S.Pd.SD","20515156":"YULLIN KRISTIANAWATI, S.PdI","20515157":"PENI KANTHI REJEKI, S.Pd.","20515158":"SUHERMAN, S.Pd."};
function updatePrincipal(){principalInput.value=principalBySchool[schoolChoice.value]||''}
schoolChoice.addEventListener('change',updatePrincipal);
updatePrincipal();

function renderParticipants(){const branch=branchSelect.value,count=counts[branch];if(!count){participantsBox.innerHTML='<div class="participants-placeholder">Pilih cabang lomba untuk menampilkan isian data peserta.</div>';return}participantsBox.innerHTML=Array.from({length:count},(_,i)=>'<article class="participant-card"><h3>Data Peserta '+(i+1)+'</h3><div class="field-grid"><label class="field"><span class="field-label">Nama Lengkap Peserta<span class="required-mark">*</span></span><input name="p'+i+'_name" required maxlength="150" placeholder="Nama sesuai dokumen resmi"></label><label class="field"><span class="field-label">Kelas<span class="required-mark">*</span></span><select name="p'+i+'_class" required><option value="">Pilih kelas</option><option value="III">III</option><option value="IV">IV</option><option value="V">V</option></select></label></div><div class="field-grid"><label class="field"><span class="field-label">Jenis Kelamin<span class="required-mark">*</span></span><select name="p'+i+'_gender" required><option value="">Pilih jenis kelamin</option><option value="L">Laki-laki</option><option value="P">Perempuan</option></select></label><label class="field"><span class="field-label">Tanggal Lahir<span class="required-mark">*</span></span><input name="p'+i+'_dob" type="date" required></label></div></article>').join('')}
branchSelect.addEventListener('change',renderParticipants);
function showMessage(type,text){messageBox.className='form-message '+type;messageBox.textContent=text;messageBox.hidden=false;messageBox.scrollIntoView({behavior:'smooth',block:'center'})}
function showReplaceDialog(branchName){
  return new Promise(resolve=>{
    const overlay=document.createElement('div');
    overlay.className='registration-confirm-overlay';
    overlay.innerHTML='<div class="registration-confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="replace-title"><div class="registration-confirm-icon">!</div><h2 id="replace-title">Pendaftaran sudah ada</h2><p>Sekolah ini sudah terdaftar pada cabang <strong></strong>.</p><p>Apakah Anda ingin mengganti data pendaftaran sebelumnya dengan data yang baru?</p><small>Data peserta dan pendamping lama akan diganti setelah data baru berhasil disimpan. Nomor pendaftaran tetap dipertahankan.</small><div class="registration-confirm-actions"><button type="button" class="registration-confirm-cancel">Batal</button><button type="button" class="registration-confirm-yes">Ya, Ganti Pendaftaran</button></div></div>';
    overlay.querySelector('strong').textContent=branchName;
    const close=value=>{overlay.remove();resolve(value)};
    overlay.addEventListener('click',event=>{if(event.target===overlay)close(false)});
    overlay.querySelector('.registration-confirm-cancel').addEventListener('click',()=>close(false));
    overlay.querySelector('.registration-confirm-yes').addEventListener('click',()=>close(true));
    document.body.appendChild(overlay);
  });
}
async function sendRegistration(payload){
  const {data,error}=await supabaseClient.functions.invoke('register-fls3n',{body:payload});
  if(error){
    let detail='',code='';
    try{const ctx=error.context;const response=ctx?.clone?ctx.clone():ctx;if(response?.json){const body=await response.json();detail=String(body?.message||'');code=String(body?.code||'')}}catch(_){}
    const status=error?.context?.status||error?.status||0;
    const ex=new Error(detail||error.message||'Layanan pendaftaran mengalami gangguan.');
    ex.status=status;ex.code=code;throw ex;
  }
  if(!data||data.success!==true){const ex=new Error(data?.message||'Pendaftaran gagal.');ex.status=data?.status||0;ex.code=data?.code||'';throw ex;}
  return data;
}
function showSuccessModal(data,payload){
  messageBox.hidden=true;
  const schoolName=schoolChoice.options[schoolChoice.selectedIndex]?.text||'Sekolah';
  const branchName=payload.branch||'—';
  const registrationNumber=data.registration_number||data.registration_code||'—';
  const overlay=document.createElement('div');
  overlay.className='registration-success-overlay';
  overlay.innerHTML=`<section class="registration-success-dialog" role="dialog" aria-modal="true" aria-labelledby="success-title">
    <div class="success-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <div class="success-check-wrap"><svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="32"></circle><path d="M20 36.5 30.5 47 52 25"></path></svg></div>
    <span class="success-kicker">FLS3N WONOTIRTO 2027</span>
    <h2 id="success-title">Pendaftaran Berhasil!</h2>
    <p class="success-description">Terima kasih telah berpartisipasi. Pendaftaran sekolah Anda berhasil dikirim dan tersimpan dalam sistem.</p>
    <div class="success-summary">
      <div class="success-school"></div>
      <div class="success-detail-row"><span>Cabang Lomba</span><strong class="success-branch"></strong></div>
      <div class="success-detail-row"><span>Nomor Pendaftaran</span><strong class="success-number"></strong></div>
      <div class="success-status"><span class="success-status-dot"></span> Menunggu Verifikasi Panitia</div>
    </div>
    <p class="success-footnote">Mohon simpan informasi pendaftaran ini untuk keperluan konfirmasi.</p>
    <button type="button" class="success-home-btn">Kembali ke Portal <span aria-hidden="true">↗</span></button>
    <button type="button" class="success-close-btn">Tutup</button>
  </section>`;
  overlay.querySelector('.success-school').textContent=schoolName;
  overlay.querySelector('.success-branch').textContent=branchName;
  overlay.querySelector('.success-number').textContent=registrationNumber;
  const close=()=>{overlay.remove();form.reset();updatePrincipal();renderParticipants();window.location.href='index.html'};
  overlay.querySelector('.success-home-btn').addEventListener('click',close);
  overlay.querySelector('.success-close-btn').addEventListener('click',()=>{overlay.remove();form.reset();updatePrincipal();renderParticipants();window.scrollTo({top:0,behavior:'smooth'})});
  overlay.addEventListener('click',event=>{if(event.target===overlay)event.preventDefault()});
  document.body.appendChild(overlay);
  window.scrollTo({top:0,behavior:'smooth'});
  overlay.querySelector('.success-home-btn').focus();
}
form.addEventListener('submit',async event=>{
  event.preventDefault();messageBox.hidden=true;
  if(!form.reportValidity())return;
  if(!schoolChoice.value){showMessage('error','Silakan pilih Nama Lembaga / Sekolah terlebih dahulu.');return;}
  if(schoolChoice.value!==codeInput.value.trim()){showMessage('error','Nama sekolah yang dipilih tidak sesuai dengan Kode Pendaftaran. Periksa kembali keduanya.');return;}
  const fd=new FormData(form),branch=fd.get('branch'),participants=[];
  for(let i=0;i<counts[branch];i++)participants.push({full_name:String(fd.get('p'+i+'_name')||'').trim(),class:String(fd.get('p'+i+'_class')||''),gender:String(fd.get('p'+i+'_gender')||''),date_of_birth:String(fd.get('p'+i+'_dob')||'')});
  const payload={registration_code:String(fd.get('registration_code')||'').trim(),selected_school_code:String(fd.get('school_code')||'').trim(),principal_name:String(fd.get('principal_name')||'').trim(),teacher_name:String(fd.get('teacher_name')||'').trim(),teacher_whatsapp:String(fd.get('teacher_whatsapp')||'').trim(),branch,participants,consent:document.getElementById('consent').checked};
  submitBtn.disabled=true;submitBtn.textContent='Memproses pendaftaran…';
  try{
    let data;
    try{data=await sendRegistration(payload)}
    catch(err){
      if(err.status===409&&err.code==='REGISTRATION_EXISTS'){
        const replace=await showReplaceDialog(branch);
        if(!replace){showMessage('info','Pendaftaran lama tetap dipertahankan. Tidak ada perubahan data.');return}
        payload.confirm_replace=true;
        submitBtn.textContent='Mengganti data pendaftaran…';
        data=await sendRegistration(payload);
      }else{throw err}
    }
    showSuccessModal(data,payload);
    form.reset();updatePrincipal();renderParticipants();
  }catch(err){
    console.error('Registration error:',err);
    if(err.status===409){showMessage('error',err.message||'Pendaftaran tidak dapat diganti. Status pendaftaran mungkin sudah diverifikasi panitia.')}
    else if(err.status===400){showMessage('error',err.message||'Data pendaftaran tidak valid. Periksa kembali isian formulir.')}
    else{showMessage('error',err.message?'Pendaftaran belum berhasil: '+err.message:'Pendaftaran belum dapat diproses karena layanan validasi mengalami gangguan. Silakan coba kembali nanti.')}
  }finally{submitBtn.disabled=false;submitBtn.textContent='Kirim Pendaftaran ↗'}
});
