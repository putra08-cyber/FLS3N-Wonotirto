function showGalleryUploadWarning(){let modal=document.getElementById('gallery-upload-warning-modal');if(!modal){modal=document.createElement('div');modal.id='gallery-upload-warning-modal';modal.innerHTML='<div class="gallery-warning-card" role="alertdialog" aria-modal="true" aria-labelledby="gallery-warning-title"><div class="gallery-warning-icon">!</div><div class="gallery-warning-eyebrow">PERHATIAN</div><h3 id="gallery-warning-title">Foto belum diunggah</h3><p>Data foto belum dapat disimpan karena foto belum dikirim ke Google Drive.</p><div class="gallery-warning-steps"><span class="gallery-warning-step">1</span><span>Pilih foto yang akan diunggah.</span><span class="gallery-warning-step">2</span><span>Klik <strong>“Unggah Foto ke Drive”</strong>.</span><span class="gallery-warning-step">3</span><span>Tunggu sampai upload berhasil, lalu klik <strong>“Simpan Data”</strong>.</span></div><button type="button" class="gallery-warning-ok">Baik, saya mengerti</button></div>';const style=document.createElement('style');style.id='gallery-upload-warning-style';style.textContent='#gallery-upload-warning-modal{position:fixed;inset:0;z-index:100001;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(15,35,57,.62);backdrop-filter:blur(5px);animation:gwFade .18s ease}#gallery-upload-warning-modal .gallery-warning-card{width:min(440px,100%);box-sizing:border-box;padding:30px;border-radius:20px;background:#fffdf8;box-shadow:0 24px 70px rgba(0,0,0,.25);text-align:center;border:1px solid rgba(199,161,91,.35)}#gallery-upload-warning-modal .gallery-warning-icon{display:grid;place-items:center;width:54px;height:54px;margin:0 auto 14px;border-radius:50%;background:#fff0cf;color:#a87820;font-size:30px;font-weight:700;border:1px solid #e8cf96}#gallery-upload-warning-modal .gallery-warning-eyebrow{font-size:10px;letter-spacing:2px;font-weight:800;color:#b18b4b}#gallery-upload-warning-modal h3{margin:8px 0 10px;color:#14283f;font-family:Georgia,serif;font-size:25px}#gallery-upload-warning-modal p{margin:0 0 18px;color:#667085;font-size:14px;line-height:1.65}#gallery-upload-warning-modal .gallery-warning-steps{display:grid;grid-template-columns:26px 1fr;gap:10px 9px;text-align:left;padding:15px;border-radius:12px;background:#f5f3ed;color:#344054;font-size:13px;line-height:1.5}#gallery-upload-warning-modal .gallery-warning-step{display:grid;place-items:center;width:23px;height:23px;border-radius:50%;background:#14283f;color:#fff;font-size:11px;font-weight:700}#gallery-upload-warning-modal .gallery-warning-ok{margin-top:20px;width:100%;padding:12px 18px;border:0;border-radius:10px;background:#c7a15b;color:#14283f;font-weight:700;cursor:pointer;transition:filter .15s,transform .15s}#gallery-upload-warning-modal .gallery-warning-ok:hover{filter:brightness(1.06);transform:translateY(-1px)}';document.head.appendChild(style);document.body.appendChild(modal);modal.querySelector('.gallery-warning-ok').onclick=()=>modal.remove();modal.onclick=e=>{if(e.target===modal)modal.remove()}}else modal.style.display='flex';modal.querySelector('.gallery-warning-ok').focus()}
const sb=window.supabase.createClient(window.FLS3N_CONFIG.SUPABASE_URL,window.FLS3N_CONFIG.SUPABASE_PUBLISHABLE_KEY);
const $=id=>document.getElementById(id);
function showAdminLoading(message='Sedang memproses...'){let el=document.getElementById('admin-global-loading');if(!el){el=document.createElement('div');el.id='admin-global-loading';el.innerHTML='<div class="admin-loading-card"><div class="admin-loading-brand">FLS3N <span>WONOTIRTO</span></div><div class="admin-loading-spinner"></div><div class="admin-loading-title">Mohon Tunggu</div><div class="admin-loading-message"></div><div class="admin-loading-note">Mohon jangan menutup halaman.</div></div>';const style=document.createElement('style');style.id='admin-global-loading-style';style.textContent='#admin-global-loading{position:fixed;inset:0;z-index:99999;display:none;align-items:center;justify-content:center;background:rgba(10,24,41,.72);backdrop-filter:blur(5px);padding:20px}#admin-global-loading .admin-loading-card{width:min(360px,100%);padding:30px 28px;border:1px solid rgba(199,161,91,.45);border-radius:22px;background:#14283F;color:#F5F3ED;text-align:center;box-shadow:0 24px 70px rgba(0,0,0,.35)}#admin-global-loading .admin-loading-brand{font-size:11px;letter-spacing:2px;color:#C7A15B;font-weight:800;margin-bottom:24px}#admin-global-loading .admin-loading-brand span{color:#F5F3ED}#admin-global-loading .admin-loading-spinner{width:54px;height:54px;margin:0 auto 18px;border:4px solid rgba(245,243,237,.18);border-top-color:#C7A15B;border-right-color:#36B8A4;border-radius:50%;animation:fls3n-spin .85s linear infinite}#admin-global-loading .admin-loading-title{font:600 22px Georgia,serif;margin-bottom:8px}#admin-global-loading .admin-loading-message{font-size:14px;line-height:1.5;color:#F5F3ED}#admin-global-loading .admin-loading-note{font-size:11px;color:#C7A15B;margin-top:16px}@keyframes fls3n-spin{to{transform:rotate(360deg)}}';document.head.appendChild(style);document.body.appendChild(el)}el.querySelector('.admin-loading-message').textContent=message;el.style.display='flex'}
function hideAdminLoading(){const el=document.getElementById('admin-global-loading');if(el)el.style.display='none'}
let currentUser=null,currentYear=null,currentModule='dashboard',records=[],editing=null,eventYearLabels={},displayLabels={};
const modules={
event_years:{title:'Tahun Kegiatan',table:'event_years',fields:[['year','Tahun','number',true],['event_name','Nama Kegiatan','text',true],['theme','Tema','text'],['status','Status','select',['draft','active','archived']],['start_date','Tanggal Mulai','date'],['end_date','Tanggal Selesai','date']]},
pages:{title:'Halaman Website',table:'pages',fields:[['event_year_id','Tahun Kegiatan','fk:event_years'],['slug','Slug','text',true],['title','Judul','text',true],['content','Isi Halaman','textarea'],['status','Status','select',['draft','scheduled','published','archived']],['publish_at','Waktu Publikasi','datetime-local'],['seo_title','SEO Title','text'],['seo_description','SEO Description','textarea'],['sort_order','Urutan','number']]},
committees:{title:'Panitia',table:'committees',fields:[['event_year_id','Tahun Kegiatan','fk:event_years'],['full_name','Nama Lengkap','text',true],['position','Jabatan','text',true],['section','Seksi','text'],['photo_url','URL Foto','url'],['sort_order','Urutan','number'],['visible','Tampilkan','checkbox']]},
branches:{title:'Cabang Lomba',table:'branches',fields:[['event_year_id','Tahun Kegiatan','fk:event_years'],['name','Nama Cabang','text',true],['slug','Slug','text',true],['description','Deskripsi','textarea'],['technical_guideline','Gambaran Umum Lomba','textarea'],['participant_count','Jumlah Peserta','number'],['icon_url','URL Ikon','url'],['status','Status','select',['draft','published','archived']],['sort_order','Urutan','number']]},
schedules:{title:'Jadwal',table:'schedules',fields:[['event_year_id','Tahun Kegiatan','fk:event_years'],['branch_id','Cabang Lomba','fk:branches'],['title','Judul Jadwal','text',true],['schedule_date','Tanggal','date'],['start_time','Waktu Mulai','time'],['end_time','Waktu Selesai','time'],['place','Tempat','text',true],['notes','Catatan','textarea'],['status','Status','select',['draft','published','archived']],['sort_order','Urutan','number']]},
announcements:{title:'Pengumuman',table:'announcements',fields:[['event_year_id','Tahun Kegiatan','fk:event_years'],['title','Judul','text',true],['content','Isi Pengumuman','textarea',true],['announcement_date','Tanggal Pengumuman','datetime-local'],['pinned','Sematkan','checkbox'],['status','Status','select',['draft','scheduled','published','archived']],['publish_at','Waktu Publikasi','datetime-local']]},
documents:{title:'Juknis & Dokumen',table:'documents',fields:[['event_year_id','Tahun Kegiatan','fk:event_years'],['title','Nama Dokumen','text',true],['category','Kategori','select',['Juknis','Presentasi','Dokumen Lainnya','Gambar'],true],['description','Deskripsi','textarea'],['file_url','URL File','url',true],['file_name','Nama File','text'],['file_size','Ukuran File (byte)','number'],['status','Status','select',['draft','published','archived']],['sort_order','Urutan','number']]},
schools:{title:'Sekolah',table:'schools',fields:[['event_year_id','Tahun Kegiatan','fk:event_years'],['school_name','Nama Sekolah','text',true],['school_code','Kode Sekolah','text'],['village','Desa','text'],['principal_name','Nama Kepala Sekolah','text'],['contact_person','Kontak Person','text'],['phone','Telepon','tel'],['email','Email','email']]},
registrations:{title:'Pendaftaran',table:'registrations',fields:[['event_year_id','Tahun Kegiatan','fk:event_years'],['school_id','Sekolah','fk:schools'],['branch_id','Cabang Lomba','fk:branches'],['registration_code','Kode Pendaftaran','text'],['submitted_at','Tanggal Kirim','datetime-local'],['status','Status','select',['submitted','verified','revision','accepted','rejected']],['notes','Catatan','textarea'],['attachment_url','URL Lampiran','url']]},
participants:{title:'Peserta',table:'participants',fields:[['event_year_id','Tahun Kegiatan','fk:event_years'],['registration_id','Pendaftaran','fk:registrations'],['school_id','Sekolah','fk:schools'],['branch_id','Cabang Lomba','fk:branches'],['full_name','Nama Peserta','text',true],['class_level','Kelas','text',true],['gender','Jenis Kelamin','select',['L','P']],['birth_date','Tanggal Lahir','date'],['student_number','NISN/NIS','text'],['companion_name','Nama Pendamping','text']]},
winners:{title:'Pemenang',table:'winners',fields:[['event_year_id','Tahun Kegiatan','fk:event_years'],['branch_id','Cabang Lomba','fk:branches'],['participant_id','Peserta','fk:participants'],['school_id','Sekolah','fk:schools'],['rank','Peringkat','number',true],['rank_label','Label Peringkat','text'],['student_name','Nama Siswa','text',true],['school_name','Nama Sekolah','text',true],['notes','Catatan','textarea'],['status','Status','select',['draft','published','archived']] ]},
gallery_albums:{title:'Album Galeri',table:'gallery_albums',fields:[['event_year_id','Tahun Kegiatan','fk:event_years'],['title','Judul Album','text',true],['description','Deskripsi','textarea'],['status','Status','select',['draft','published','archived']],['sort_order','Urutan','number']]},
gallery:{title:'Foto Galeri',table:'gallery',fields:[['event_year_id','Tahun Kegiatan','fk:event_years'],['album_id','Album','fk:gallery_albums'],['branch_id','Cabang Lomba','fk:branches'],['caption','Keterangan Foto','text'],['image_url','URL Foto','url',true],['image_alt','Alt Text','text'],['status','Status','select',['draft','published','archived']],['sort_order','Urutan','number']]},
site_settings:{title:'Pengaturan Website',table:'site_settings',fields:[['event_year_id','Tahun Kegiatan','fk:event_years'],['setting_key','Kunci Pengaturan','text',true],['setting_value','Nilai (JSON)','json',true]]},
user_profiles:{title:'Akun Panitia',table:'user_profiles',fields:[['full_name','Nama Lengkap','text',true],['role','Role','select',['admin','editor']],['active','Akun Aktif','checkbox']]},
activity_logs:{title:'Log Aktivitas',table:'activity_logs',readonly:true,fields:[]}
};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function galleryDrivePreviewUrl(raw){const value=String(raw??'').trim();if(!value)return '';try{const url=new URL(value);if(url.hostname==='drive.google.com'||url.hostname==='www.drive.google.com'){let id=url.pathname.match(/\/file\/d\/([^/]+)/)?.[1]||url.searchParams.get('id')||'';if(id)return 'https://drive.google.com/thumbnail?id='+encodeURIComponent(id)+'&sz=w1600';}}catch(e){}return value;}
function toast(t){$('toast').textContent=t;$('toast').hidden=false;setTimeout(()=>$('toast').hidden=true,3200)}
async function checkSession(){const {data:{session}}=await sb.auth.getSession();if(!session){$('login-panel').hidden=false;$('dashboard-panel').hidden=true;return}
const {data:profile,error}=await sb.from('user_profiles').select('full_name,role,active').eq('id',session.user.id).single();
if(error||!profile||profile.role!=='admin'||!profile.active){await sb.auth.signOut();$('login-panel').hidden=false;$('dashboard-panel').hidden=true; $('login-message').textContent='Akun tidak memiliki role Admin aktif.';return}
currentUser=session.user;$('admin-user').textContent=(profile.full_name||session.user.email)+' · '+profile.role;$('login-panel').hidden=true;$('dashboard-panel').hidden=false;await loadYears();showModule(sessionStorage.getItem('fls3n_admin_current_module')||'dashboard');if(sessionStorage.getItem('fls3n_document_form_draft')&&!sessionStorage.getItem('fls3n_document_draft_restored')){sessionStorage.setItem('fls3n_document_draft_restored','1');setTimeout(()=>openForm('documents',null),250)}}
async function loadYears(){const {data}=await sb.from('event_years').select('id,year,event_name').order('year',{ascending:false});currentYear=data?.find(x=>x.year===2027)?.id||data?.[0]?.id||null}
function showModule(key){currentModule=key;sessionStorage.setItem('fls3n_admin_current_module',key);document.querySelectorAll('.admin-nav').forEach(b=>b.classList.toggle('active',b.dataset.module===key));if(key==='dashboard'){renderDashboard();return}if(key==='certificate_settings'){renderCertificateSettings();return}renderModule(key)}
async function renderDashboard(){const sets=[['Cabang Lomba','branches'],['Jadwal','schedules'],['Pendaftaran','registrations'],['Peserta','participants'],['Pengumuman','announcements'],['Dokumen','documents'],['Pemenang','winners'],['Sekolah','schools']];let html=`<div class="workspace-heading"><div><span class="eyebrow">RINGKASAN</span><h2>Dashboard</h2><p>Ikhtisar basis data kegiatan.</p></div></div><div class="admin-stats">`;for(const [label,table] of sets){const q=await sb.from(table).select('*',{count:'exact',head:true});html+=`<div class="admin-stat"><span>${label}</span><strong>${q.error?'—':q.count??0}</strong></div>`}html+='</div><div class="panel admin-welcome"><h3>Selamat datang di Panel FLS3N</h3><p>Pilih menu di sebelah kiri untuk mengelola data. Perubahan tersimpan langsung ke Supabase.</p></div>';$('admin-content').innerHTML=html}
async function renderModule(key){const m=modules[key];if(!m)return;if(m.fields.some(f=>f[0]==='event_year_id')){const {data:years}=await sb.from('event_years').select('id,year,event_name');eventYearLabels=Object.fromEntries((years||[]).map(y=>[y.id,`${y.year} — ${y.event_name}`]));}let query=sb.from(m.table).select('*');if(m.table!=='event_years'&&m.table!=='user_profiles'&&m.table!=='activity_logs'&&currentYear)query=query.eq('event_year_id',currentYear);query=query.order(m.table==='activity_logs'?'created_at':m.table==='event_years'?'year':'created_at',{ascending:false}).limit(250);const {data,error}=await query;records=data||[];displayLabels={};
if(key==='registrations'){
 const schoolIds=[...new Set(records.map(r=>r.school_id).filter(Boolean))],branchIds=[...new Set(records.map(r=>r.branch_id).filter(Boolean))];
 const [{data:schools},{data:branches}]=await Promise.all([
  schoolIds.length?sb.from('schools').select('id,school_name').in('id',schoolIds):Promise.resolve({data:[]}),
  branchIds.length?sb.from('branches').select('id,name').in('id',branchIds):Promise.resolve({data:[]})
 ]);
 displayLabels.school_id=Object.fromEntries((schools||[]).map(x=>[x.id,x.school_name]));
 displayLabels.branch_id=Object.fromEntries((branches||[]).map(x=>[x.id,x.name]));
}
if(key==='participants'){
 const schoolIds=[...new Set(records.map(r=>r.school_id).filter(Boolean))],registrationIds=[...new Set(records.map(r=>r.registration_id).filter(Boolean))];
 const [{data:schools},{data:regs}]=await Promise.all([
  schoolIds.length?sb.from('schools').select('id,school_name').in('id',schoolIds):Promise.resolve({data:[]}),
  registrationIds.length?sb.from('registrations').select('id,registration_code,branch_id').in('id',registrationIds):Promise.resolve({data:[]})
 ]);
 displayLabels.school_id=Object.fromEntries((schools||[]).map(x=>[x.id,x.school_name]));
 displayLabels.registration_id=Object.fromEntries((regs||[]).map(x=>[x.id,x.registration_code||('Pendaftaran '+String(x.id).slice(0,8))]));
}
let title=m.title;let html=`<div class="workspace-heading"><div><span class="eyebrow">PENGELOLAAN DATA</span><h2>${esc(title)}</h2><p>${m.readonly?'Data riwayat aktivitas (hanya baca).':'Tambah, ubah, atau hapus data melalui panel ini.'}</p></div>${!m.readonly?'<button class="btn gold" id="add-record">＋ Tambah Data</button>':''}</div>`;
if(error){html+=`<div class="panel error-box">Tidak dapat memuat data: ${esc(error.message)}<p>Pastikan kebijakan RLS dan izin tabel telah diberikan.</p></div>`;$('admin-content').innerHTML=html;return}
html+=`<div class="table-tools"><input id="table-search" placeholder="Cari dalam data…" type="search"><span>${records.length} baris ditampilkan (maks. 250)</span></div><div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Ringkasan</th>${m.fields.slice(0,3).map(f=>`<th>${esc(f[1])}</th>`).join('')}<th>Ditambahkan</th>${!m.readonly?'<th>Aksi</th>':''}</tr></thead><tbody id="record-rows">`;
html+=records.map((r,i)=>rowHtml(m,r,i)).join('')+`</tbody></table></div><div id="form-host"></div>`;$('admin-content').innerHTML=html;
if(!m.readonly){$('add-record').onclick=()=>openForm(key,null);document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>openForm(key,records[+b.dataset.edit]));document.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>deleteRecord(key,records[+b.dataset.delete]));if(key==='winners')document.querySelectorAll('[data-certificate]').forEach(b=>b.onclick=()=>downloadWinnerCertificate(records[+b.dataset.certificate]));}
$('table-search').oninput=e=>{const q=e.target.value.toLowerCase();document.querySelectorAll('#record-rows tr').forEach(tr=>tr.hidden=!tr.textContent.toLowerCase().includes(q))}}
function summary(m,r){return r.registration_number||r.title||r.name||r.full_name||r.school_name||r.student_name||r.event_name||r.setting_key||r.action||r.registration_code||r.id||'Record'}
function rowHtml(m,r,i){const fields=m.fields.slice(0,3);return `<tr><td><strong>${esc(summary(m,r))}</strong><small>${esc(r.id||'')}</small></td>${fields.map(f=>{const v=r[f[0]];const display=f[0]==='event_year_id'?(eventYearLabels[v]||v):displayLabels[f[0]]?.[v]|| (typeof v==='object'?JSON.stringify(v):v??'—');return `<td>${esc(display)}</td>`}).join('')}<td>${esc(r.created_at?new Date(r.created_at).toLocaleDateString('id-ID'):'—')}</td>${!m.readonly?`<td class="actions">${m.table==='winners'?`<button class="mini-btn" data-certificate="${i}">Unduh Sertifikat</button>`:''}<button class="mini-btn" data-edit="${i}">Edit</button><button class="mini-btn danger" data-delete="${i}">Hapus</button></td>`:''}</tr>`}
async function fkOptions(table){let cols=table==='event_years'?'id,year,event_name':table==='branches'?'id,name':table==='schools'?'id,school_name':table==='registrations'?'id,registration_code':table==='participants'?'id,full_name':table==='gallery_albums'?'id,title':'id';const {data}=await sb.from(table).select(cols).limit(500);return (data||[]).map(x=>({id:x.id,label:x.year?`${x.year} — ${x.event_name}`:x.name||x.school_name||x.registration_code||x.full_name||x.title||x.id}))}
async function openForm(key,row){const m=modules[key],isEdit=!!row;editing=row;let html=`<div class="admin-modal-backdrop"><div class="admin-modal"><div class="modal-head"><div><span class="eyebrow">${isEdit?'UBAH DATA':'DATA BARU'}</span><h3>${esc(m.title)}</h3></div><button id="close-form" class="mini-btn">✕</button></div><form id="record-form" class="record-form">`;
if(key==='gallery'){html+=`<div class="drive-upload-panel"><strong>${isEdit?'Ganti foto di Google Drive':'Unggah banyak foto ke Google Drive'}</strong><p>${isEdit?'Foto saat ini ditampilkan di bawah. Jika memilih foto baru, foto akan diganti; setelah perubahan tersimpan, file lama akan dihapus dari Drive.':'Pilih album; folder Drive mengikuti judul album.'}</p>${isEdit&&row?.image_url?`<div class="gallery-edit-current"><span class="field-help">Foto saat ini</span><a href="${esc(row.image_url)}" target="_blank" rel="noopener"><img src="${esc(galleryDrivePreviewUrl(row.image_url))}" alt="${esc(row.image_alt||row.caption||'Foto galeri saat ini')}" style="display:block;max-width:240px;max-height:180px;object-fit:contain;border-radius:10px;margin:8px 0"><span>Lihat foto ukuran penuh ↗</span></a></div>`:''}<label>${isEdit?'Foto pengganti (opsional)':'Foto'}<input id="gallery-file-picker" type="file" accept="image/jpeg,image/png,image/webp,image/gif" ${isEdit?'':'multiple'}></label><button type="button" class="btn gold" id="gallery-upload-btn">${isEdit?'Unggah Foto Pengganti ke Drive':'Unggah Foto ke Drive'}</button><div class="drive-progress-wrap" id="gallery-progress-wrap" hidden><div class="drive-progress-meta"><span id="gallery-progress-label">Menyiapkan…</span><strong id="gallery-progress-value">0%</strong></div><div class="drive-progress-track"><div id="gallery-progress-bar" class="drive-progress-bar"></div></div></div><div id="gallery-upload-status" role="status"></div><div id="gallery-photo-preview" class="album-photo-preview"></div><iframe name="gallery-upload-frame" id="gallery-upload-frame" hidden></iframe></div>`;}if(key==='documents'){
html+=`<div class="drive-upload-panel"><div><strong>Unggah file ke Google Drive</strong><p>Pilih PDF, PowerPoint, atau dokumen pendukung. Nama file, ukuran, dan URL akan diisi otomatis.</p></div><label>File<input id="drive-file-picker" type="file" accept=".pdf,.ppt,.pptx,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg" /></label><button type="button" class="btn gold" id="drive-upload-btn">Unggah ke Drive</button><div class="drive-progress-wrap" id="drive-progress-wrap" hidden><div class="drive-progress-meta"><span id="drive-progress-label">Menyiapkan file…</span><strong id="drive-progress-value">0%</strong></div><div class="drive-progress-track"><div id="drive-progress-bar" class="drive-progress-bar"></div></div></div><div id="drive-upload-status" role="status"></div><iframe name="drive-upload-frame" id="drive-upload-frame" hidden></iframe></div>`;
}
for(const f of m.fields){const [name,label,type,options,required]=f;
let req=type==='select'?required:options;let val=row?.[name]??(name==='event_year_id'?currentYear:name==='status'?(f[3]?.[0]||'draft'):name==='visible'||name==='active'?true:'');
if(key==='winners'&&name==='rank'){
 const ranks=[['1','Juara I'],['2','Juara II'],['3','Juara III'],['4','Juara Harapan I'],['5','Juara Harapan II'],['6','Juara Harapan III']];
 const {data:existing}=await sb.from('winners').select('id,rank').eq('event_year_id',row?.event_year_id||currentYear).eq('branch_id',row?.branch_id||'');
 const taken=(existing||[]).filter(w=>w.id!==row?.id).map(w=>String(w.rank));
 html+=`<label>${esc(label)}<select name="rank" required><option value="">— Pilih Peringkat —</option>${ranks.filter(([v])=>!taken.includes(v)||String(val)===v).map(([v,l])=>`<option value="${v}" ${String(val)===v?'selected':''}>${l}</option>`).join('')}</select></label>`;
}
else if(key==='winners'&&name==='school_id'){
 const yearId=row?.event_year_id||currentYear,branchId=row?.branch_id||'';
 const {data:participants}=await sb.from('participants').select('school_id').eq('event_year_id',yearId).eq('branch_id',branchId);
 const {data:existing}=await sb.from('winners').select('id,school_id').eq('event_year_id',yearId).eq('branch_id',branchId);
 const used=(existing||[]).filter(w=>w.id!==row?.id).map(w=>w.school_id);
 const schoolIds=[...new Set((participants||[]).map(p=>p.school_id).filter(Boolean))].filter(id=>!used.includes(id)||id===val);
 const {data:schools}=schoolIds.length?await sb.from('schools').select('id,school_name').in('id',schoolIds).order('school_name'):{data:[]};
 html+=`<label>${esc(label)}<select name="school_id" required><option value="">— Pilih Sekolah/Lembaga —</option>${(schools||[]).map(s=>`<option value="${esc(s.id)}" ${s.id===val?'selected':''}>${esc(s.school_name)}</option>`).join('')}</select></label>`;
}
else if(key==='winners'&&(name==='participant_id'||name==='rank_label'||name==='school_name')){
 html+=`<input type="hidden" name="${name}" value="${esc(val)}">`;
}
else if(key==='winners'&&name==='student_name'){
 html+=`<label>${esc(label)}<input name="student_name" type="text" value="${esc(val)}" readonly aria-readonly="true"><small class="field-help">Terisi otomatis berdasarkan peserta dari sekolah yang dipilih.</small></label>`;
}
else if(key==='gallery'&&name==='image_url'){html+=`<input type="hidden" name="image_url" value="${esc(val)}">`}
else if(type==='fk:event_years'||type.startsWith('fk:')){const opts=await fkOptions(type.split(':')[1]);const placeholder=key==='gallery'&&name==='branch_id'?'— Tidak terkait cabang (kegiatan umum) —':'— Pilih —';html+=`<label>${esc(label)}<select name="${name}"><option value="">${placeholder}</option>${opts.map(o=>`<option value="${esc(o.id)}" ${o.id===val?'selected':''}>${esc(o.label)}</option>`).join('')}</select></label>`}
else if(type==='select'){html+=`<label>${esc(label)}<select name="${name}" ${req?'required':''}>${f[3].map(o=>`<option value="${esc(o)}" ${o===val?'selected':''}>${esc(o)}</option>`).join('')}</select></label>`}
else if(type==='checkbox'){html+=`<label class="check-label"><input name="${name}" type="checkbox" ${val?'checked':''}> ${esc(label)}</label>`}
else if(type==='textarea'||type==='json'){html+=`<label>${esc(label)}<textarea name="${name}" rows="${type==='json'?5:3}" ${req?'required':''}>${esc(type==='json'?JSON.stringify(val||{},null,2):val)}</textarea>${type==='json'?'<small>Masukkan JSON yang valid.</small>':key==='branches'&&name==='technical_guideline'?'<small class="field-help">Format WhatsApp: *tebal*, _miring_, ~coret~, `monospace`; bullet gunakan - atau *, numbering gunakan 1. 2. 3. Pisahkan setiap item daftar per baris.</small>':''}</label>`}
else {let vv=val;if(type==='datetime-local'&&vv)vv=String(vv).slice(0,16);html+=`<label>${esc(label)}<input name="${name}" type="${type}" value="${esc(vv)}" ${req?'required':''}></label>`}}
html+=`<div class="modal-actions"><button type="button" id="cancel-form" class="btn outline">Batal</button><button class="btn gold" type="submit">${isEdit?'Simpan Perubahan':'Simpan Data'}</button></div><div id="form-error" role="status"></div></form></div></div>`;
$('form-host').innerHTML=html;$('close-form').onclick=$('cancel-form').onclick=async()=>{if(key==='gallery'&&pendingGalleryPhotos.length){const staged=[...pendingGalleryPhotos];pendingGalleryPhotos=[];for(const photo of staged){const id=extractDriveFileId(photo.file_id?('https://drive.google.com/file/d/'+photo.file_id+'/view'):photo.url);if(id){const del=await requestDriveDelete(id);if(!del.success)console.warn('Gagal menghapus upload sementara:',photo.file_name,del.error);}}}sessionStorage.removeItem('fls3n_document_form_draft');$('form-host').innerHTML=''};
if(key==='documents'){setupDriveUploader(row);restoreDocumentDraft();$('record-form').addEventListener('input',saveDocumentDraft);$('record-form').addEventListener('change',saveDocumentDraft);}if(key==='gallery')setupGalleryUploader(row);
if(key==='winners'){
 const form=$('record-form');
 const yearField=form.elements.event_year_id,branchField=form.elements.branch_id,schoolField=form.elements.school_id;
 const participantField=form.elements.participant_id,rankField=form.elements.rank,rankLabelField=form.elements.rank_label;
 const studentNameField=form.elements.student_name,schoolNameField=form.elements.school_name;
 const rankLabels={'1':'Juara I','2':'Juara II','3':'Juara III','4':'Juara Harapan I','5':'Juara Harapan II','6':'Juara Harapan III'};
 async function refreshWinnerOptions(){
  const yearId=yearField.value,branchId=branchField.value,prevSchool=schoolField.value,prevRank=rankField.value;
  schoolField.innerHTML='<option value="">Memuat sekolah…</option>';rankField.innerHTML='<option value="">Memuat peringkat…</option>';
  participantField.value='';studentNameField.value='';schoolNameField.value='';
  if(!yearId||!branchId){schoolField.innerHTML='<option value="">Pilih tahun dan cabang lomba dahulu</option>';rankField.innerHTML='<option value="">Pilih tahun dan cabang lomba dahulu</option>';return}
  const [{data:participants,error:pe},{data:existing,error:we}]=await Promise.all([
   sb.from('participants').select('school_id').eq('event_year_id',yearId).eq('branch_id',branchId),
   sb.from('winners').select('id,school_id,rank').eq('event_year_id',yearId).eq('branch_id',branchId)
  ]);
  if(pe||we){schoolField.innerHTML='<option value="">Gagal memuat pilihan</option>';rankField.innerHTML='<option value="">Gagal memuat pilihan</option>';return}
  const usedSchools=(existing||[]).filter(w=>w.id!==row?.id).map(w=>w.school_id).filter(Boolean);
  const schoolIds=[...new Set((participants||[]).map(p=>p.school_id).filter(Boolean))].filter(id=>!usedSchools.includes(id)||id===row?.school_id);
  const {data:schools}=schoolIds.length?await sb.from('schools').select('id,school_name').in('id',schoolIds).order('school_name'):{data:[]};
  schoolField.innerHTML='<option value="">— Pilih Sekolah/Lembaga —</option>'+(schools||[]).map(s=>`<option value="${esc(s.id)}">${esc(s.school_name)}</option>`).join('');
  if(schoolIds.includes(prevSchool)){schoolField.value=prevSchool;await fillWinnerSchool();}
  const ranks=[['1','Juara I'],['2','Juara II'],['3','Juara III'],['4','Juara Harapan I'],['5','Juara Harapan II'],['6','Juara Harapan III']];
  const usedRanks=(existing||[]).filter(w=>w.id!==row?.id).map(w=>String(w.rank));
  rankField.innerHTML='<option value="">— Pilih Peringkat —</option>'+ranks.filter(([v])=>!usedRanks.includes(v)||v===String(row?.rank)).map(([v,l])=>`<option value="${v}">${l}</option>`).join('');
  if(ranks.some(([v])=>v===String(prevRank))&&!usedRanks.includes(String(prevRank)))rankField.value=prevRank;else if(row?.rank)rankField.value=String(row.rank);
  rankLabelField.value=rankLabels[rankField.value]||'';
 }
 async function fillWinnerSchool(){
  const yearId=yearField.value,branchId=branchField.value,schoolId=schoolField.value;
  if(!schoolId){studentNameField.value='';schoolNameField.value='';participantField.value='';return}
  const {data:people,error}=await sb.from('participants').select('id,full_name,class_level').eq('event_year_id',yearId).eq('branch_id',branchId).eq('school_id',schoolId).order('full_name');
  if(error){$('form-error').textContent='Gagal memuat peserta sekolah: '+error.message;return}
  studentNameField.value=(people||[]).map(p=>p.full_name+(p.class_level?' (Kelas '+p.class_level+')':'')).join(', ');
  participantField.value=people?.[0]?.id||'';
  const {data:school}=await sb.from('schools').select('school_name').eq('id',schoolId).maybeSingle();schoolNameField.value=school?.school_name||'';
 }
 yearField.addEventListener('change',refreshWinnerOptions);branchField.addEventListener('change',refreshWinnerOptions);schoolField.addEventListener('change',fillWinnerSchool);
 rankField.addEventListener('change',()=>{rankLabelField.value=rankLabels[rankField.value]||''});
 if(!row)refreshWinnerOptions();
}
$('record-form').onsubmit=async e=>{e.preventDefault();if(key==='gallery'&&!isEdit&&pendingGalleryPhotos.length===0){showGalleryUploadWarning();$('form-error').textContent='';$('form-error').style.display='none';return}if(key==='gallery'&&isEdit&&$('gallery-file-picker')?.files?.length&&!pendingGalleryPhotos.length){$('form-error').textContent='Foto pengganti belum berhasil diunggah ke Google Drive. Klik “Unggah Foto Pengganti ke Drive” terlebih dahulu.';return}showAdminLoading('Menyimpan data '+(isEdit?'perubahan':'baru')+'...');const fd=new FormData(e.target),payload={};for(const f of m.fields){let [n,,t]=f;let v=fd.get(n);if(t==='checkbox')payload[n]=e.target.elements[n].checked;else if(t==='number')payload[n]=v===''?null:Number(v);else if(t==='json'){try{payload[n]=JSON.parse(v||'{}')}catch{ $('form-error').textContent='Format JSON tidak valid.';return}}else if(t==='datetime-local'&&v)payload[n]=new Date(v).toISOString();else payload[n]=v===''?null:v}
if(!isEdit){if(!payload.event_year_id&&currentYear&&m.table!=='event_years')payload.event_year_id=currentYear;if(m.table==='user_profiles'){ $('form-error').textContent='Profil akun dibuat melalui Supabase Auth. Form ini hanya dapat mengubah profil yang ada.';return}}
let result;
if(key==='gallery_albums'){
 const yearId=payload.event_year_id||currentYear;
 const {data:yearRec,error:yearErr}=await sb.from('event_years').select('year').eq('id',yearId).maybeSingle();
 if(yearErr||!yearRec){$('form-error').textContent='Tahun kegiatan tidak valid. Album belum disimpan.';hideAdminLoading();return;}
 result=isEdit?await sb.from('gallery_albums').update(payload).eq('id',row.id):await sb.from('gallery_albums').insert(payload);
 if(result.error){$('form-error').textContent=result.error.message;hideAdminLoading();return;}
 const oldTitle=String(row?.title||'').trim(),newTitle=String(payload.title||'').trim();
 const driveAction=isEdit&&oldTitle!==newTitle?'rename_album_folder':'ensure_album_folder';
 const driveResult=await requestDriveAlbumFolder(driveAction,String(yearRec.year),newTitle,oldTitle);
 if(!driveResult||driveResult.success!==true){
  toast('Album tersimpan di Supabase, tetapi folder Drive belum berhasil disiapkan: '+(driveResult?.error||'Periksa Apps Script.'));
 }else toast('Album tersimpan dan folder Google Drive siap.');
}else if(key==='gallery'&&!isEdit&&pendingGalleryPhotos.length){
 result=await sb.from('gallery').insert(pendingGalleryPhotos.map((p,i)=>({...payload,image_url:p.url,image_alt:payload.image_alt||[payload.caption,(e.target.elements.branch_id?.selectedOptions?.[0]?.textContent||'').replace(/^—.*—$/,'').trim(),p.file_name].filter(Boolean).join(' · '),sort_order:Number(payload.sort_order||0)+i})));
 if(!result.error){const {data:al}=await sb.from('gallery_albums').select('cover_url').eq('id',payload.album_id).maybeSingle();if(al&&!al.cover_url)await sb.from('gallery_albums').update({cover_url:pendingGalleryPhotos[0].url}).eq('id',payload.album_id);}
}else{
 const oldAlbumId=String(row?.album_id||''),newAlbumId=String(payload.album_id||''),albumChanged=key==='gallery'&&isEdit&&oldAlbumId!==newAlbumId;
 if(albumChanged){
  const oldFileId=extractDriveFileId(row.image_url);
  if(!oldFileId){$('form-error').textContent='ID file foto lama tidak dapat dikenali. Album tidak diubah.';hideAdminLoading();return;}
  const {data:targetAlbum,error:albumErr}=await sb.from('gallery_albums').select('id,title,event_year_id').eq('id',newAlbumId).maybeSingle();
  if(albumErr||!targetAlbum){$('form-error').textContent='Album tujuan tidak valid. Album tidak diubah.';hideAdminLoading();return;}
  const yearId=payload.event_year_id||targetAlbum.event_year_id||currentYear;
  const {data:yearRec,error:yearErr}=await sb.from('event_years').select('year').eq('id',yearId).maybeSingle();
  if(yearErr||!yearRec){$('form-error').textContent='Tahun kegiatan tidak valid. Album tidak diubah.';hideAdminLoading();return;}
  const moved=await requestDriveMove(oldFileId,String(yearRec.year),targetAlbum.title);
  if(!moved||moved.success!==true){$('form-error').textContent='Gagal memindahkan foto di Google Drive. Data album belum diubah. '+(moved?.error||'');hideAdminLoading();return;}
 }
 if(key==='gallery'&&isEdit&&pendingGalleryPhotos.length)payload.image_url=pendingGalleryPhotos[0].url;
 result=isEdit?await sb.from(m.table).update(payload).eq('id',row.id):await sb.from(m.table).insert(payload);
 if(!result.error&&key==='gallery'&&isEdit&&pendingGalleryPhotos.length){
  const oldUrl=String(row.image_url||'').trim(),newUrl=String(pendingGalleryPhotos[0].url||'').trim(),oldId=extractDriveFileId(oldUrl);
  if(oldUrl&&newUrl&&oldUrl!==newUrl&&oldId){
   try{const del=await requestDriveDelete(oldId);if(del&&del.success){const {data:album}=await sb.from('gallery_albums').select('id,cover_url').eq('id',payload.album_id||row.album_id).maybeSingle();if(album&&album.cover_url===oldUrl)await sb.from('gallery_albums').update({cover_url:newUrl}).eq('id',album.id);}else toast('Foto baru tersimpan, tetapi foto lama belum terhapus dari Drive: '+(del?.error||'Respons penghapusan tidak berhasil.'));}
   catch(deleteError){toast('Foto baru tersimpan, tetapi penghapusan foto lama mengalami kendala: '+(deleteError?.message||String(deleteError)));}
  }else if(oldUrl&&oldUrl!==newUrl&&!oldId)toast('Foto baru tersimpan, tetapi ID file foto lama tidak dapat dikenali sehingga file lama belum dihapus.');
 }
}
if(result.error){$('form-error').textContent=result.error.message;return}if(key==='gallery')pendingGalleryPhotos=[];toast('Data berhasil disimpan.');sessionStorage.removeItem('fls3n_document_form_draft');sessionStorage.removeItem('fls3n_document_draft_restored');$('form-host').innerHTML='';await renderModule(key);hideAdminLoading()}}
async function requestDriveDeleteAlbumFolder(year,albumTitle){
 const endpoint=window.FLS3N_CONFIG.DRIVE_UPLOAD_GAS_URL;if(!endpoint)return{success:false,error:'URL Apps Script belum dikonfigurasi.'};
 let iframe=$('drive-upload-frame');if(!iframe){iframe=document.createElement('iframe');iframe.id='drive-upload-frame';iframe.name='drive-upload-frame';iframe.hidden=true;document.body.appendChild(iframe)}iframe.name='drive-upload-frame';
 const form=document.createElement('form');form.method='POST';form.action=endpoint;form.target=iframe.name;form.enctype='application/x-www-form-urlencoded';form.style.display='none';
 [['action','delete_album_folder'],['year',String(year)],['category',albumTitle]].forEach(([n,v])=>{const input=document.createElement('input');input.type='hidden';input.name=n;input.value=v;form.appendChild(input)});document.body.appendChild(form);
 const result=await new Promise(resolve=>{const timer=setTimeout(()=>{window.removeEventListener('message',listener);resolve({success:false,error:'Waktu tunggu penghapusan folder album habis.'})},60000);const listener=e=>{if(e.data&&e.data.fls3nDriveUpload){clearTimeout(timer);window.removeEventListener('message',listener);resolve(e.data.fls3nDriveUpload)}};window.addEventListener('message',listener);form.submit()});form.remove();return result;
}
async function deleteRecord(key,row){
 if(key==='registrations'){
  const {count,error:countError}=await sb.from('participants').select('id',{count:'exact',head:true}).eq('registration_id',row.id);
  if(countError){toast('Tidak dapat memeriksa jumlah peserta: '+countError.message);return}
  const participantCount=count||0;
  const message=participantCount>0
   ? `Hapus pendaftaran “${summary(modules[key],row)}”?\\n\\nPendaftaran ini memiliki ${participantCount} peserta. Jika dilanjutkan, data pendaftaran dan seluruh ${participantCount} peserta yang terhubung akan ikut dihapus.\\n\\nTindakan ini tidak dapat dibatalkan.`
   : `Hapus pendaftaran “${summary(modules[key],row)}”?\\n\\nPendaftaran ini tidak memiliki peserta terkait. Tindakan ini tidak dapat dibatalkan.`;
  if(!confirm(message))return;
  showAdminLoading('Menghapus pendaftaran beserta peserta terkait...');
  try{
   const {data,error}=await sb.rpc('admin_delete_registration_and_participants',{p_registration_id:row.id});
   if(error){toast('Gagal menghapus: '+error.message);return}
   const removed=data?.participants_deleted??participantCount;
   toast(`Pendaftaran dihapus beserta ${removed} peserta terkait.`);
   await renderModule(key);return;
  }finally{hideAdminLoading()}
 }
 if(key==='gallery_albums'){
  const albumTitle=String(row.title||'').trim();
  const {data:yr,error:yearError}=await sb.from('event_years').select('year').eq('id',row.event_year_id).maybeSingle();
  if(yearError||!yr){toast('Gagal menghapus album: tahun kegiatan tidak ditemukan.');return}
  const {count:photoCount,error:photoCountError}=await sb.from('gallery').select('id',{count:'exact',head:true}).eq('album_id',row.id);
  if(photoCountError){toast('Tidak dapat memeriksa foto album: '+photoCountError.message);return}
  if(!confirm(`Hapus album “${albumTitle}” beserta ${photoCount||0} foto dan folder Google Drive-nya? Folder beserta isinya akan dipindahkan ke Sampah Drive. Tindakan ini tidak dapat dibatalkan dari website.`))return;
  showAdminLoading('Menghapus album, foto, dan folder Google Drive...');
  try{
   const driveResult=await requestDriveDeleteAlbumFolder(String(yr.year),albumTitle);
   if(!driveResult||driveResult.success!==true){toast('Folder Drive gagal dihapus. Data album tetap dipertahankan. '+(driveResult?.error||''));return}
   const {error}=await sb.from('gallery_albums').delete().eq('id',row.id);
   if(error){toast('Folder Drive sudah masuk Sampah, tetapi data album gagal dihapus dari Supabase: '+error.message);return}
   toast('Album, foto terkait, dan folder Drive berhasil dihapus.');await renderModule(key);return;
  }finally{hideAdminLoading()}
 }
 if(key==='gallery'){
  const fileId=extractDriveFileId(row.image_url);
  if(!fileId){toast('Gagal menghapus foto Drive: ID file tidak ditemukan dari URL. Data foto tetap dipertahankan.');return}
  if(!confirm(`Hapus foto “${summary(modules[key],row)}” dari Supabase dan Google Drive? File Drive akan dipindahkan ke Sampah.`))return;
  showAdminLoading('Menghapus foto dari Google Drive dan Supabase...');
  try{const driveResult=await requestDriveDelete(fileId);if(!driveResult||driveResult.success!==true){toast('Foto Drive gagal dihapus. Data foto tetap dipertahankan. '+(driveResult?.error||''));return}const {error}=await sb.from(modules[key].table).delete().eq('id',row.id);if(error){toast('File Drive sudah masuk Sampah, tetapi data foto gagal dihapus dari Supabase: '+error.message);return}toast('Foto berhasil dihapus dari Google Drive dan Supabase.');await renderModule(key);return}finally{hideAdminLoading()}
 }
 if(!confirm(`Hapus data “${summary(modules[key],row)}”? Tindakan ini tidak dapat dibatalkan.`))return;
 showAdminLoading('Menghapus data...');
 try{
  const {error}=await sb.from(modules[key].table).delete().eq('id',row.id);
  if(error){toast('Gagal menghapus: '+error.message);return}
  toast('Data berhasil dihapus.');await renderModule(key)
 }finally{hideAdminLoading()}
}
function saveDocumentDraft(){
 const form=$('record-form');if(!form)return;const values={};for(const el of form.elements){if(!el.name)continue;values[el.name]=el.type==='checkbox'?el.checked:el.value;}
 sessionStorage.setItem('fls3n_document_form_draft',JSON.stringify({module:'documents',values,updatedAt:Date.now()}));
}
function restoreDocumentDraft(){
 const raw=sessionStorage.getItem('fls3n_document_form_draft');if(!raw)return;try{const draft=JSON.parse(raw);if(draft.module!=='documents'||!draft.values)return;const form=$('record-form');for(const [name,val] of Object.entries(draft.values)){const el=form.elements[name];if(!el)continue;if(el.type==='checkbox')el.checked=!!val;else if(val!==null&&val!==undefined)el.value=val;}
 }catch(err){sessionStorage.removeItem('fls3n_document_form_draft');}
}
function extractDriveFileId(url){const s=String(url||'');return s.match(/\/d\/([\w-]{10,})/)?.[1]||s.match(/[?&]id=([\w-]{10,})/)?.[1]||null;}async function requestDriveMove(fileId,year,albumTitle){
 const endpoint=window.FLS3N_CONFIG.DRIVE_UPLOAD_GAS_URL;if(!endpoint)return{success:false,error:'URL Apps Script belum dikonfigurasi.'};
 const iframe=$('gallery-upload-frame');if(!iframe)return{success:false,error:'Frame upload tidak tersedia.'};
 const form=document.createElement('form');form.method='POST';form.action=endpoint;form.target=iframe.name;form.enctype='application/x-www-form-urlencoded';form.style.display='none';
 [['action','move'],['file_id',fileId],['year',year],['category',albumTitle]].forEach(([n,v])=>{const input=document.createElement('input');input.type='hidden';input.name=n;input.value=v;form.appendChild(input)});
 document.body.appendChild(form);
 const result=await new Promise(resolve=>{const timer=setTimeout(()=>{window.removeEventListener('message',listener);resolve({success:false,error:'Waktu tunggu pemindahan file habis.'})},60000);const listener=e=>{if(e.data&&e.data.fls3nDriveUpload){clearTimeout(timer);window.removeEventListener('message',listener);resolve(e.data.fls3nDriveUpload)}};window.addEventListener('message',listener);form.submit()});
 form.remove();return result;
}
async function requestDriveAlbumFolder(action,year,albumTitle,oldTitle=''){
 const endpoint=window.FLS3N_CONFIG.DRIVE_UPLOAD_GAS_URL;
 if(!endpoint)return{success:false,error:'URL Apps Script belum dikonfigurasi.'};
 let iframe=$('gallery-upload-frame');
 if(!iframe){iframe=document.createElement('iframe');iframe.id='gallery-upload-frame';iframe.name='gallery-upload-frame';iframe.hidden=true;document.body.appendChild(iframe);}
 iframe.name='gallery-upload-frame';iframe.style.display='none';
 const form=document.createElement('form');form.method='POST';form.action=endpoint;form.target=iframe.name;form.enctype='application/x-www-form-urlencoded';form.style.display='none';
 [['action',action],['year',year],['category',albumTitle],['old_title',oldTitle]].forEach(([n,v])=>{const input=document.createElement('input');input.type='hidden';input.name=n;input.value=v;form.appendChild(input)});
 document.body.appendChild(form);
 const result=await new Promise(resolve=>{const timer=setTimeout(()=>{window.removeEventListener('message',listener);resolve({success:false,error:'Waktu tunggu persiapan folder album habis.'})},60000);const listener=e=>{if(e.data&&e.data.fls3nDriveUpload){clearTimeout(timer);window.removeEventListener('message',listener);resolve(e.data.fls3nDriveUpload)}};window.addEventListener('message',listener);form.submit()});
 form.remove();return result;
}
async function requestDriveDelete(fileId){const endpoint=window.FLS3N_CONFIG.DRIVE_UPLOAD_GAS_URL;if(!endpoint)return{success:false,error:'URL Apps Script belum dikonfigurasi.'};let iframe=$('gallery-upload-frame');if(!iframe){iframe=document.createElement('iframe');iframe.id='gallery-upload-frame';iframe.name='gallery-upload-frame';iframe.hidden=true;document.body.appendChild(iframe)}iframe.name='gallery-upload-frame';const form=document.createElement('form');form.method='POST';form.action=endpoint;form.target=iframe.name;form.enctype='application/x-www-form-urlencoded';form.style.display='none';[['action','delete'],['file_id',fileId]].forEach(([n,v])=>{const input=document.createElement('input');input.type='hidden';input.name=n;input.value=v;form.appendChild(input)});document.body.appendChild(form);const result=await new Promise(resolve=>{const timer=setTimeout(()=>{window.removeEventListener('message',listener);resolve({success:false,error:'Waktu tunggu penghapusan habis.'})},60000);const listener=e=>{if(e.data&&e.data.fls3nDriveUpload){clearTimeout(timer);window.removeEventListener('message',listener);resolve(e.data.fls3nDriveUpload)}};window.addEventListener('message',listener);form.submit()});form.remove();return result;}let pendingGalleryPhotos=[];async function setupGalleryUploader(existingRow){const btn=$('gallery-upload-btn'),picker=$('gallery-file-picker'),status=$('gallery-upload-status'),wrap=$('gallery-progress-wrap'),bar=$('gallery-progress-bar'),label=$('gallery-progress-label'),value=$('gallery-progress-value'),preview=$('gallery-photo-preview'),form=$('record-form');if(!btn||!picker)return;const saveBtn=form.querySelector('button[type="submit"]');if(!existingRow&&saveBtn)saveBtn.disabled=false;status.textContent=existingRow?'Petunjuk: pilih foto pengganti, lalu tekan tombol unggah. Setelah status berhasil, tekan Simpan Perubahan.':'Petunjuk: pilih foto, lalu tekan “Unggah Foto ke Drive”. Tunggu sampai muncul pemberitahuan upload berhasil; tombol Simpan Data baru aktif setelah itu.';status.style.cssText='margin-top:10px;padding:10px 12px;border-radius:8px;background:#fff4d8;color:#70551b;font-size:13px;line-height:1.5';const originalBtnText=btn.textContent;const albumSelect=form.querySelector('select[name="album_id"]');if(albumSelect)albumSelect.addEventListener('change',()=>{if(status.textContent==='Pilih Album pada form.')status.textContent='';});btn.onclick=async()=>{status.textContent='';const files=Array.from(picker.files||[]);if(existingRow&&files.length>1){status.textContent='Edit foto hanya menerima satu foto pengganti.';return}if(!files.length){status.textContent='Pilih foto terlebih dahulu.';return}const albumId=albumSelect?.value;if(!albumId){status.textContent='Pilih Album pada form.';return}const {data:album}=await sb.from('gallery_albums').select('id,title,event_year_id,cover_url').eq('id',albumId).maybeSingle();if(!album){status.textContent='Album tidak valid.';return}const yr=(await sb.from('event_years').select('year').eq('id',form.elements.event_year_id?.value||album.event_year_id||currentYear).maybeSingle()).data;if(!yr){status.textContent='Tahun kegiatan tidak valid.';return}const endpoint=window.FLS3N_CONFIG.DRIVE_UPLOAD_GAS_URL;if(!endpoint){status.textContent='URL Apps Script belum dikonfigurasi.';return}btn.disabled=picker.disabled=true;btn.textContent='⏳ Upload sedang berlangsung…';status.textContent='Upload sedang diproses ke Google Drive. Mohon tunggu, jangan tutup form atau menekan Simpan Data dulu. Proses bisa memerlukan waktu beberapa saat; indikator dan persentase akan diperbarui.';status.style.cssText='margin-top:10px;padding:10px 12px;border-radius:8px;background:#e8f1ff;color:#1b477a;font-size:13px;line-height:1.5';const priorStaged=[...pendingGalleryPhotos];pendingGalleryPhotos=[];for(const staged of priorStaged){const stagedId=extractDriveFileId(staged.file_id?('https://drive.google.com/file/d/'+staged.file_id+'/view'):staged.url);if(stagedId){const cleanup=await requestDriveDelete(stagedId);if(!cleanup.success)console.warn('Upload sementara sebelumnya gagal dihapus:',staged.file_name,cleanup.error);}}preview.innerHTML='';wrap.hidden=false;try{for(let i=0;i<files.length;i++){const file=files[i],base64=await new Promise((resolve,reject)=>{const rd=new FileReader();rd.onprogress=e=>{if(e.lengthComputable){const pct=Math.round(e.loaded/e.total*25);bar.style.width=pct+'%';value.textContent=pct+'%';label.textContent='Membaca file '+file.name+' ('+Math.round(e.loaded/e.total*100)+'%)'}};rd.onload=()=>{bar.style.width='25%';value.textContent='25%';label.textContent='File siap. Memulai transfer ke Google Drive…';resolve(String(rd.result).split(',')[1])};rd.onerror=()=>reject(rd.error);rd.readAsDataURL(file)});label.textContent='Upload '+(i+1)+'/'+files.length+' · '+file.name;value.textContent='0%';bar.style.width='0%';status.textContent='Mengirim file ke Google Drive…';let iframe=$('drive-upload-frame');if(!iframe){iframe=document.createElement('iframe');iframe.id='drive-upload-frame';iframe.name='drive-upload-frame';iframe.hidden=true;document.body.appendChild(iframe)}iframe.name='drive-upload-frame';iframe.style.display='none';if(iframe.parentElement!==document.body)document.body.appendChild(iframe);const post=document.createElement('form');post.method='POST';post.action=endpoint;post.target=iframe.name;post.enctype='application/x-www-form-urlencoded';post.style.display='none';const fields={action:'upload',file_name:file.name,mime_type:file.type||'image/jpeg',file_size:String(file.size),base64,year:String(yr.year),category:album.title,folder_root:'FLS3N-Wonotirto'};Object.entries(fields).forEach(([n,v])=>{const inp=document.createElement('input');inp.type='hidden';inp.name=n;inp.value=v;post.appendChild(inp)});document.body.appendChild(post);let estimate=5;const estimateTimer=setInterval(()=>{estimate=Math.min(90,estimate+Math.max(1,(90-estimate)*0.05));bar.style.width=estimate+'%';value.textContent=Math.round(estimate)+'%';label.textContent='Mengirim ke Google Drive · '+file.name+' (perkiraan)…'},1000);const res=await new Promise(resolve=>{const tm=setTimeout(()=>{window.removeEventListener('message',ls);resolve({error:'Waktu tunggu upload habis. Periksa Drive sebelum mengulangi upload.'})},180000);const ls=e=>{if(e.data&&e.data.fls3nDriveUpload){clearTimeout(tm);window.removeEventListener('message',ls);resolve(e.data.fls3nDriveUpload)}};window.addEventListener('message',ls);post.submit()});clearInterval(estimateTimer);post.remove();if(res.error||res.success===false)throw Error(res.error||'Upload ditolak oleh Google Apps Script.');pendingGalleryPhotos.push(res);if(existingRow){const currentImg=document.querySelector('.gallery-edit-current img'),currentLink=currentImg?.closest('a');if(currentImg){const previewUrl=galleryDrivePreviewUrl(res.url);const refreshedUrl=previewUrl+(previewUrl.includes('?')?'&':'?')+'_refresh='+Date.now();currentImg.setAttribute('src',refreshedUrl);currentImg.src=refreshedUrl;currentImg.alt=res.file_name||'Foto pengganti berhasil diunggah';currentImg.style.opacity='0.35';currentImg.onload=()=>{currentImg.style.opacity='1';status.textContent='Pratinjau foto pengganti berhasil diperbarui. Klik Simpan Perubahan untuk menerapkan dan menghapus file lama.';};currentImg.onerror=()=>{currentImg.style.opacity='1';status.textContent='Upload berhasil, tetapi pratinjau belum dapat dimuat. Coba klik tautan foto ukuran penuh.';};}if(currentLink){currentLink.href=res.url;const linkText=currentLink.querySelector('span');if(linkText)linkText.textContent='Lihat foto pengganti ukuran penuh ↗';}status.textContent='Upload berhasil. Foto saat ini telah menampilkan foto pengganti. Klik Simpan Perubahan untuk menerapkan dan menghapus file lama.';}const pc=Math.round((i+1)/files.length*100);bar.style.width=pc+'%';value.textContent=pc+'%';preview.innerHTML=pendingGalleryPhotos.map((p,idx)=>`<a class="album-uploaded-file" href="${esc(p.url)}" target="_blank" rel="noopener" title="${esc(p.file_name)}" style="display:inline-flex;flex-direction:column;align-items:center;gap:6px;margin:8px 10px 4px 0;padding:8px;border:1px solid #ded8c8;border-radius:10px;background:#fff;text-decoration:none;color:inherit;max-width:150px"><img src="${esc(galleryDrivePreviewUrl(p.url))}" alt="Pratinjau ${esc(p.file_name)}" loading="lazy" style="width:130px;height:105px;object-fit:contain;border-radius:6px;background:#f3f2ee"><span style="font-size:12px;max-width:130px;overflow-wrap:anywhere;text-align:center">✓ Foto ${idx+1}</span></a>`).join('')}status.textContent='✅ Upload selesai! '+files.length+' foto berhasil dikirim ke Google Drive. Langkah berikutnya: klik “Simpan Data” untuk menyimpan data foto ke website. Sampul album otomatis memakai foto pertama.';status.style.cssText='margin-top:10px;padding:10px 12px;border-radius:8px;background:#e7f7ed;color:#176534;font-size:13px;line-height:1.5';if(!existingRow&&saveBtn)saveBtn.disabled=false}catch(err){const failedStaged=[...pendingGalleryPhotos];pendingGalleryPhotos=[];for(const photo of failedStaged){const id=extractDriveFileId(photo.file_id?('https://drive.google.com/file/d/'+photo.file_id+'/view'):photo.url);if(id){const del=await requestDriveDelete(id);if(!del.success)console.warn('Gagal membersihkan upload parsial:',photo.file_name,del.error)}}preview.innerHTML='';status.textContent='Upload belum selesai: '+(err.message||err)+'. Tombol Simpan Data tetap dikunci.';if(!existingRow&&saveBtn)saveBtn.disabled=false}finally{btn.disabled=picker.disabled=false;btn.textContent=originalBtnText}}}
function setupDriveUploader(existingRow){
const btn=$('drive-upload-btn'),picker=$('drive-file-picker'),status=$('drive-upload-status');
const wrap=$('drive-progress-wrap'),bar=$('drive-progress-bar'),label=$('drive-progress-label'),value=$('drive-progress-value');
if(!btn||!picker)return;
const categoryField=$('record-form').elements.category;
function syncDrivePicker(){
 const isImage=categoryField?.value==='Gambar';
 picker.accept=isImage?'.png,.jpg,.jpeg,.webp,.gif,image/*':'.pdf,.ppt,.pptx,.doc,.docx,.xls,.xlsx,application/pdf,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/msword';
}
categoryField?.addEventListener('change',syncDrivePicker);
syncDrivePicker();
function progress(pct,text,indeterminate=false){
 wrap.hidden=false;label.textContent=text;value.textContent=indeterminate?'…':`${Math.round(pct)}%`;
 bar.classList.toggle('indeterminate',indeterminate);
 if(!indeterminate)bar.style.width=`${Math.max(0,Math.min(100,pct))}%`;
}
btn.onclick=async()=>{
 const file=picker.files?.[0];if(!file){status.textContent='Pilih file terlebih dahulu.';return}
 const endpoint=window.FLS3N_CONFIG.DRIVE_UPLOAD_GAS_URL;
 if(!endpoint){status.textContent='URL Web App Google Apps Script belum diatur pada config.js.';return}
 const yearId=$('record-form').elements.event_year_id?.value||currentYear;
 const category=$('record-form').elements.category?.value||'Dokumen Lainnya';
 const yearRecord=(await sb.from('event_years').select('year,event_name').eq('id',yearId).maybeSingle()).data;
 if(!yearRecord){status.textContent='Pilih Tahun Kegiatan yang valid.';return}
 btn.disabled=true;picker.disabled=true;status.textContent='';progress(0,'Membaca file…');
 try{
  const base64=await new Promise((resolve,reject)=>{
   const reader=new FileReader();
   reader.onprogress=e=>{if(e.lengthComputable)progress((e.loaded/e.total)*25,`Membaca file (${Math.round(e.loaded/e.total*100)}%)`)};
   reader.onload=()=>{progress(25,'File siap. Memulai transfer ke Google Drive…');resolve(String(reader.result).split(',')[1])};
   reader.onerror=()=>reject(reader.error);
   reader.readAsDataURL(file);
  });
  const iframe=$('drive-upload-frame');
  iframe.name='drive-upload-frame';iframe.style.display='none';
  if(iframe.parentElement!==document.body)document.body.appendChild(iframe);
  const form=document.createElement('form');form.method='POST';form.action=endpoint;form.target=iframe.name;form.enctype='application/x-www-form-urlencoded';form.style.display='none';
  const fields={action:'upload',file_name:file.name,mime_type:file.type||'application/octet-stream',file_size:String(file.size),base64,year:String(yearRecord.year),category,folder_root:'FLS3N-Wonotirto'};
  Object.entries(fields).forEach(([name,v])=>{const input=document.createElement('input');input.type='hidden';input.name=name;input.value=v;form.appendChild(input)});
  document.body.appendChild(form);
  progress(25,'Mengunggah ke Google Drive (progres perkiraan)…',false);
  let estimated=25;const estimateTimer=setInterval(()=>{estimated=Math.min(90,estimated+Math.max(1,(90-estimated)*0.06));progress(estimated,`Mengunggah ke Google Drive (perkiraan ${Math.round(estimated)}%)…`,false);},1200);
  const result=await new Promise(resolve=>{
   const timer=setTimeout(()=>{window.removeEventListener('message',listener);resolve({error:'Waktu tunggu upload habis. File mungkin sudah masuk Drive. Periksa Drive sebelum mengulangi upload.'})},180000);
   const listener=event=>{
    if(event.data&&event.data.fls3nDriveUpload){
     clearTimeout(timer);window.removeEventListener('message',listener);resolve(event.data.fls3nDriveUpload);
    }
   };
   window.addEventListener('message',listener);form.submit();
  });
  clearInterval(estimateTimer);
  form.remove();
  if(result.error){bar.classList.remove('indeterminate');status.textContent='Upload gagal: '+result.error;label.textContent='Upload gagal';value.textContent='—';return}
  progress(100,'Upload selesai',false);
  const rf=$('record-form');rf.elements.file_url.value=result.url;rf.elements.file_name.value=result.file_name;rf.elements.file_size.value=result.file_size;
  if(!rf.elements.title.value)rf.elements.title.value=result.file_name.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ');
  status.textContent=`Upload berhasil: ${result.file_name} · ${(result.file_size/1024/1024).toFixed(2)} MB. Lengkapi data lalu klik Simpan Data.`;saveDocumentDraft();
 }catch(err){bar.classList.remove('indeterminate');label.textContent='Upload gagal';value.textContent='—';status.textContent='Upload gagal: '+(err?.message||err)}
 finally{btn.disabled=false;picker.disabled=false}
};
}
$('login-form').addEventListener('submit',async e=>{e.preventDefault();const btn=$('login-form').querySelector('button[type="submit"]');btn.disabled=true;btn.textContent='Memproses…';$('login-message').textContent='Memproses login…';try{const {data,error}=await sb.auth.signInWithPassword({email:$('email').value.trim(),password:$('password').value});if(error){$('login-message').textContent='Login gagal: '+error.message;return}if(!data?.session){$('login-message').textContent='Login belum menghasilkan sesi. Silakan coba lagi.';return}await checkSession()}catch(err){$('login-message').textContent='Terjadi kesalahan saat login: '+(err?.message||String(err));console.error('Admin login error',err)}finally{btn.disabled=false;btn.textContent='Masuk'}});
$('logout').addEventListener('click',async()=>{await sb.auth.signOut();await checkSession()});
document.querySelectorAll('.admin-nav').forEach(b=>b.addEventListener('click',()=>showModule(b.dataset.module)));
sb.auth.onAuthStateChange((event)=>{if(['INITIAL_SESSION','SIGNED_IN','SIGNED_OUT'].includes(event))setTimeout(checkSession,0)});checkSession();


/* FLS3N certificate settings: event identity and participant/winner data are sourced automatically. */
async function renderCertificateSettings(selectedYearId=currentYear, selectedCertificateType='winner'){
 const {data:allYears}=await sb.from('event_years').select('id,year,event_name').order('year',{ascending:false});
 const yearId=selectedYearId;
 const {data:yearRec,error:yearError}=await sb.from('event_years').select('id,year,event_name,theme').eq('id',yearId).maybeSingle();
 if(yearError||!yearRec){$('admin-content').innerHTML='<div class="panel error-box">Data tahun kegiatan belum tersedia.</div>';return}
 const [{data:committeeRows,error:committeeError},{data:settingRows,error:settingError}]=await Promise.all([
  sb.from('committees').select('id,full_name,position,section,photo_url,visible').eq('event_year_id',yearId).order('sort_order',{ascending:true}),
  sb.from('site_settings').select('id,setting_key,setting_value').eq('event_year_id',yearId).in('setting_key',['certificate_settings_'+selectedCertificateType, ...(selectedCertificateType==='winner'?['certificate_settings']:[])]).limit(1)
 ]);
 if(committeeError||settingError){$('admin-content').innerHTML='<div class="panel error-box">Pengaturan sertifikat gagal dimuat: '+esc(committeeError?.message||settingError?.message||'Periksa izin database.')+'</div>';return}
 const saved=settingRows?.[0]?.setting_value||{};
 const logos=Array.isArray(saved.logos)?saved.logos:[];
 const committees=(committeeRows||[]).filter(p=>p.visible!==false);
 const chosen=committees.find(p=>p.id===saved.signatory_id);
 const certPalette=["#14283F","#1E3A8A","#2563EB","#0F766E","#15803D","#C7A15B","#B45309","#991B1B","#7C3AED","#DB2777","#475569","#000000","#334155","#64748B","#94A3B8","#FFFFFF"];
 const certColorPicker=(name,current)=>{const selected=current||'#14283f';return '<details style="position:relative;display:inline-block;font-size:11px"><summary style="list-style:none;cursor:pointer;display:flex;align-items:center;gap:6px;border:1px solid #d8dee5;border-radius:7px;padding:6px 8px;background:#fff"><span style="width:18px;height:18px;border-radius:4px;border:1px solid #cbd5e1;background:'+selected+'"></span><span style="font-size:9px">▾</span></summary><div style="position:absolute;z-index:20;top:100%;left:0;margin-top:4px;background:#fff;border:1px solid #d8dee5;border-radius:9px;padding:8px;box-shadow:0 8px 24px #14283f22;display:grid;grid-template-columns:repeat(8,22px);gap:5px;min-width:max-content">'+certPalette.map(color=>'<label title="'+color+'" style="cursor:pointer;position:relative"><input type="radio" name="'+name+'" value="'+color+'" '+(color===selected?'checked':'')+' style="position:absolute;opacity:0;width:1px;height:1px"><span style="display:block;width:22px;height:22px;border-radius:5px;background:'+color+';border:1px solid #cbd5e1;box-shadow:'+(color===selected?'0 0 0 2px #c7a15b':'none')+'"></span></label>').join('')+'</div></details>'};
 const certFontPicker=(name,current)=>'<select title="Jenis font" aria-label="Jenis font" name="'+name+'" style="width:auto;min-width:0;flex:1 1 130px;max-width:220px;padding:7px 9px;border:1px solid #d8dee5;border-radius:7px;background:#fff;font:13px Arial,sans-serif"><option value="Georgia" '+((current||'Georgia')==='Georgia'?'selected':'')+'>Georgia</option><option value="Arial" '+(current==='Arial'?'selected':'')+'>Arial</option><option value="Times New Roman" '+(current==='Times New Roman'?'selected':'')+'>Times New Roman</option><option value="Verdana" '+(current==='Verdana'?'selected':'')+'>Verdana</option><option value="Tahoma" '+(current==='Tahoma'?'selected':'')+'>Tahoma</option><option value="Trebuchet MS" '+(current==='Trebuchet MS'?'selected':'')+'>Trebuchet MS</option><option value="Palatino Linotype" '+(current==='Palatino Linotype'?'selected':'')+'>Palatino Linotype</option></select>';
 const redaction=saved.redaction||'Diberikan kepada {{nama_peserta}} dari {{nama_sekolah}} atas prestasinya sebagai {{peringkat}} pada cabang {{cabang_lomba}} dalam Seleksi Festival Lomba Seni dan Sastra Siswa Nasional (FLS3N) SD Kecamatan Wonotirto Tahun {{tahun}}, dengan tema “{{tema}}”.';
 const redactionHtmlPreset=saved.redaction_html?String(saved.redaction_html).replace(/<span[^>]*class="certificate-redaction-token"[^>]*data-token="(\{\{[^}]+\}\})"[^>]*>[\s\S]*?<\/span>/g,'$1').replace(/<button[^>]*data-remove-token[^>]*>[\s\S]*?<\/button>/g,''):esc(redaction);
 const logoFields=[0,1,2,3].map(i=>'<label>Logo '+(i+1)+' — URL gambar<input name="logo_'+i+'" type="url" placeholder="https://…" value="'+esc(logos[i]||'')+'"><small class="field-help">Kosongkan jika logo ini tidak digunakan.</small></label>').join('');
const kopDefaults=['PEMERINTAH KABUPATEN BLITAR','DINAS PENDIDIKAN','KORWIL PENDIDIKAN KECAMATAN WONOTIRTO','KELOMPOK PENINGKATAN MUTU PENDIDIKAN (KPMP)',''];
const kopLines=Array.from({length:5},(_,i)=>({text:(saved.kop_lines?.[i]?.text??kopDefaults[i]),size:(saved.kop_lines?.[i]?.size??[12,12,12,13,12][i]),bold:(saved.kop_lines?.[i]?.bold??(i===3)),italic:(saved.kop_lines?.[i]?.italic??false)}));
const kopLineFields=kopLines.map((line,i)=>'<div style="border:0;border-bottom:1px solid #e3e7ed;background:transparent;padding:6px 2px 7px;margin:0"><div style="display:grid;grid-template-columns:minmax(0,1fr) 104px;gap:6px;align-items:center"><div style="position:relative;min-width:0;padding-top:5px"><label style="position:absolute;top:-3px;left:10px;z-index:1;padding:0 4px;background:var(--panel,#fff);font-size:12px;font-weight:700;color:#405267;line-height:1">Baris '+(i+1)+'</label><textarea name="kop_text_'+i+'" rows="2" placeholder="Isi teks baris '+(i+1)+'" style="width:100%;min-width:0;box-sizing:border-box;resize:vertical;padding:12px 9px 7px;border:1px solid #d8dee5;border-radius:7px;background:transparent;font:13px \'DM Sans\';line-height:1.35">'+esc(line.text)+'</textarea></div><div style="display:grid;gap:8px;align-content:center"><label style="display:flex;align-items:center;gap:5px;font-size:11px;color:#405267;white-space:nowrap">Font (pt)<input name="kop_size_'+i+'" type="number" min="1" max="72" step="0.5" value="'+esc(String(line.size))+'" style="width:48px;min-width:0;box-sizing:border-box;padding:5px;border:1px solid #d8dee5;border-radius:7px"></label><div style="display:flex;align-items:center;gap:3px;flex-wrap:nowrap;min-width:0"><label style="display:flex;align-items:center;gap:3px;font-size:11px;color:#405267"><input name="kop_bold_'+i+'" type="checkbox" '+(line.bold?'checked':'')+'> <strong style="font-family:Arial,sans-serif;font-size:15px">B</strong></label><label style="display:flex;align-items:center;gap:3px;font-size:11px;color:#405267"><input name="kop_italic_'+i+'" type="checkbox" '+(line.italic?'checked':'')+'> <em style="font-family:Georgia,\'Times New Roman\',serif;font-size:16px">I</em></label><label style="display:flex;align-items:center;gap:3px;font-size:11px;color:#405267"><input name="kop_underline_'+i+'" type="checkbox" '+(line.underline?'checked':'')+'> <span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1;font-weight:700;font-size:14px">U<span style="display:block;width:11px;border-bottom:2px solid currentColor;margin-top:1px"></span></span></label></div></div></div></div>').join('');
 $('admin-content').innerHTML=`
 <div class="workspace-heading"><div><span class="eyebrow">DOKUMEN & SERTIFIKAT</span><h2>Pengaturan Sertifikat</h2><p>Identitas kegiatan dan data panitia terisi otomatis. Atur hanya redaksi serta aset visual yang diperlukan.</p></div></div>
 <div class="panel" style="margin-bottom:14px">
  <span class="eyebrow">PENGATURAN DASAR</span>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:10px">
   <label style="display:grid;gap:7px;font-size:12px;font-weight:700;color:#405267">Tahun Kegiatan<select id="certificate-year-select" style="width:100%;border:1px solid #d8dee5;border-radius:8px;padding:10px;font:13px 'DM Sans'">${(allYears||[]).map(y=>'<option value="'+esc(y.id)+'" '+(y.id===yearId?'selected':'')+'>'+esc(y.year+' — '+y.event_name)+'</option>').join('')}</select></label>
   <label style="display:grid;gap:7px;font-size:12px;font-weight:700;color:#405267">Jenis Sertifikat<select id="certificate-type-select" style="width:100%;border:1px solid #d8dee5;border-radius:8px;padding:10px;font:13px 'DM Sans'"><option value="winner" ${selectedCertificateType==='winner'?'selected':''}>Sertifikat Pemenang</option><option value="participant" ${selectedCertificateType==='participant'?'selected':''}>Sertifikat Peserta</option><option value="appreciation" ${selectedCertificateType==='appreciation'?'selected':''}>Sertifikat Penghargaan</option><option value="custom" ${selectedCertificateType==='custom'?'selected':''}>Sertifikat Khusus</option></select></label>
  </div>
 </div>
 <form id="certificate-settings-form">
  <nav id="certificate-designer-tabs" style="display:flex;flex-wrap:wrap;gap:5px;margin:0 0 14px;padding:7px;border:1px solid #d8dee5;border-radius:10px;background:#f5f3ed"><button type="button" data-cert-tab="general" class="btn outline" style="flex:1;min-width:105px;padding:9px 10px;font-size:12px">⚙ Umum</button><button type="button" data-cert-tab="logos" class="btn outline" style="flex:1;min-width:105px;padding:9px 10px;font-size:12px">▧ Kop</button><button type="button" data-cert-tab="design" class="btn outline" style="flex:1;min-width:105px;padding:9px 10px;font-size:12px">◈ Desain & Latar</button><button type="button" data-cert-tab="body" class="btn outline" style="flex:1;min-width:125px;padding:9px 10px;font-size:12px">▤ Badan / Isi</button><button type="button" data-cert-tab="signatures" class="btn outline" style="flex:1;min-width:105px;padding:9px 10px;font-size:12px">♙ Penandatangan</button></nav>
  <style>
label:has(input[name$="_bold"]),label:has(input[name$="_italic"]),label:has(input[name$="_underline"]),label:has(input[name^="kop_bold_"]),label:has(input[name^="kop_italic_"]),label:has(input[name^="kop_underline_"]){display:inline-flex!important;align-items:center;justify-content:center;min-width:28px;height:30px;padding:0 5px!important;margin:0 1px!important;border:1px solid transparent!important;border-radius:6px!important;background:transparent!important;cursor:pointer!important;box-sizing:border-box;position:relative;transition:background .12s,border-color .12s}
label:has(input[name$="_bold"]:checked),label:has(input[name$="_italic"]:checked),label:has(input[name$="_underline"]:checked),label:has(input[name^="kop_bold_"]:checked),label:has(input[name^="kop_italic_"]:checked),label:has(input[name^="kop_underline_"]:checked){background:#c7a15b!important;border-color:#b58d43!important;color:#14283f!important}
label:has(input[name$="_bold"]),label:has(input[name$="_italic"]),label:has(input[name$="_underline"]),label:has(input[name^="kop_bold_"]),label:has(input[name^="kop_italic_"]),label:has(input[name^="kop_underline_"]){gap:0!important}
label:has(input[name$="_bold"]) input,label:has(input[name$="_italic"]) input,label:has(input[name$="_underline"]) input,label:has(input[name^="kop_bold_"]) input,label:has(input[name^="kop_italic_"]) input,label:has(input[name^="kop_underline_"]) input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none;left:0;top:0}
.cert-italic-glyph{display:inline-block;font-family:Arial,sans-serif;font-style:italic;font-weight:600;font-size:17px;line-height:1;transform:skewX(-7deg)}</style><style> .certificate-title-frame:hover{border-color:#cbd5e1!important;box-shadow:0 4px 12px rgba(20,40,63,.055)!important}.certificate-title-frame-header{border-radius:12px 12px 0 0}.certificate-title-frame button#certificate-title-frame-toggle:hover{background:#f5f0e5!important;border-color:#c7a15b!important;color:#a9823a!important}.certificate-title-frame button#certificate-title-frame-toggle:focus-visible{outline:2px solid #c7a15b!important;outline-offset:2px}#certificate-title-frame-content{animation:certificateTitleFrameIn .18s ease-out}@keyframes certificateTitleFrameIn{from{opacity:.65;transform:translateY(-2px)}to{opacity:1;transform:translateY(0)}}</style><style>.certificate-title-frame-header,.certificate-row-header{display:flex!important;align-items:center!important;gap:8px!important;padding:11px 13px!important;background:#f8fafc!important;border-bottom:1px solid #e8edf3!important;min-width:0!important}.certificate-title-frame-header button#certificate-title-frame-toggle,.certificate-row-header .certificate-row-toggle{flex:0 0 auto!important;width:28px!important;height:28px!important;margin-left:auto!important;border:1px solid #d8e1ec!important;border-radius:7px!important;background:#fff!important;color:#14283f!important;display:grid!important;place-items:center!important;box-shadow:none!important;font-size:12px!important;line-height:1!important;transition:background .18s,color .18s,border-color .18s!important}.certificate-title-frame-header button#certificate-title-frame-toggle:hover,.certificate-row-header .certificate-row-toggle:hover{background:#f5f0e5!important;border-color:#c7a15b!important;color:#a9823a!important}.certificate-row-frame:hover{border-color:#cbd5e1!important;box-shadow:0 4px 12px rgba(20,40,63,.055)!important}.certificate-row-toggle:hover{background:#f5f0e5!important;border-color:#c7a15b!important;color:#a9823a!important}.certificate-row-toggle:focus-visible{outline:2px solid #c7a15b!important;outline-offset:2px}</style><div class="panel" style="margin-bottom:16px"><span class="eyebrow">REDAKSI</span><h3 style="margin:7px 0 12px;color:var(--navy)">Isi Sertifikat</h3>
   <div style="display:grid;gap:12px;margin:12px 0">
   <fieldset class="certificate-title-frame" style="border:1px solid #dce3ec;border-radius:13px;padding:0;margin:0;min-width:0;background:#fff;box-shadow:0 2px 9px rgba(20,40,63,.035);overflow:hidden;transition:border-color .2s,box-shadow .2s"><div class="certificate-title-frame-header" style="display:flex;align-items:center;gap:8px;padding:11px 13px;background:#f8fafc;border-bottom:1px solid #e8edf3;min-width:0"><span style="font-size:12px;font-weight:750;color:#14283f;letter-spacing:.2px;white-space:nowrap"><span style="display:inline-grid;place-items:center;width:22px;height:22px;border-radius:6px;background:#14283f;color:#c7a15b;margin-right:7px">1</span>Baris 1</span><span id="certificate-title-frame-summary" style="display:flex;flex:1;min-width:0;font-size:11px;font-weight:500;color:#64748b;letter-spacing:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></span><button type="button" id="certificate-title-frame-toggle" aria-expanded="true" title="Sembunyikan seluruh frame Baris 1" style="margin-left:auto;flex:0 0 auto;width:28px;height:28px;border:1px solid #d8e1ec;background:#fff;color:#14283f;border-radius:7px;font-size:12px;line-height:1;cursor:pointer;display:grid;place-items:center;box-shadow:none;transition:background .18s,color .18s,border-color .18s">⌃</button></div><div id="certificate-title-frame-content" style="display:block;padding:12px">
<div style="display:flex;align-items:center;gap:7px"><span style="display:none;flex:0 0 auto;font-size:11px;font-weight:700;color:#405267;white-space:nowrap">Elemen Teks</span><div style="display:flex;align-items:center;gap:7px;flex:1;min-width:0"><textarea name="certificate_title" rows="1" oninput="this.style.height='auto';this.style.height=this.scrollHeight+'px'" placeholder="SERTIFIKAT" style="flex:1;min-width:0;width:100%;box-sizing:border-box;min-height:40px;max-height:none;overflow:hidden;resize:none;line-height:1.45;padding:10px 11px;border:1px solid #dce2ea;border-radius:9px;background:#fff;font:13px Arial,sans-serif;box-shadow:inset 0 1px 2px rgba(20,40,63,.025)">${esc(saved.certificate_title||'SERTIFIKAT')}</textarea><button type="button" id="certificate-title-insert-data" style="flex:0 0 auto;border:1px solid #c7a15b;background:#fbf7ec;color:#14283f;border-radius:7px;padding:8px 10px;font-size:11px;font-weight:600;white-space:nowrap;cursor:pointer">＋ Data</button><div id="certificate-title-data-menu" role="menu" style="display:none;position:absolute;z-index:1000;background:#fff;border:1px solid #e3d2a8;border-radius:12px;box-shadow:0 14px 36px rgba(20,40,63,.20);padding:8px;min-width:225px;max-width:260px;overflow:hidden"><div style="padding:7px 9px 9px;border-bottom:1px solid #eef0f3;margin-bottom:5px"><div style="font-size:10px;font-weight:800;letter-spacing:1.1px;color:#b08a3e;text-transform:uppercase">Sisipkan Data</div><div style="font-size:11px;color:#718096;margin-top:3px">Pilih data untuk dimasukkan</div></div><div style="display:grid;gap:2px"><button type="button" data-title-token="nama_kegiatan" role="menuitem" style="display:flex;align-items:center;gap:9px;width:100%;text-align:left;padding:9px 10px;border:0;background:transparent;color:#24364b;border-radius:8px;font-size:12px;font-weight:500;cursor:pointer"><span style="display:grid;place-items:center;width:25px;height:25px;border-radius:7px;background:#f8f0dc;color:#a9822f;font-size:13px">✦</span>Nama Kegiatan</button><button type="button" data-title-token="tema" role="menuitem" style="display:flex;align-items:center;gap:9px;width:100%;text-align:left;padding:9px 10px;border:0;background:transparent;color:#24364b;border-radius:8px;font-size:12px;font-weight:500;cursor:pointer"><span style="display:grid;place-items:center;width:25px;height:25px;border-radius:7px;background:#eaf5f3;color:#238b80;font-size:13px">❖</span>Tema Kegiatan</button><button type="button" data-title-token="tahun" role="menuitem" style="display:flex;align-items:center;gap:9px;width:100%;text-align:left;padding:9px 10px;border:0;background:transparent;color:#24364b;border-radius:8px;font-size:12px;font-weight:500;cursor:pointer"><span style="display:grid;place-items:center;width:25px;height:25px;border-radius:7px;background:#edf2f8;color:#42658a;font-size:13px">▦</span>Tahun Kegiatan</button><button type="button" data-title-token="nomor_sertifikat" role="menuitem" style="display:flex;align-items:center;gap:9px;width:100%;text-align:left;padding:9px 10px;border:0;background:transparent;color:#24364b;border-radius:8px;font-size:12px;font-weight:500;cursor:pointer"><span style="display:grid;place-items:center;width:25px;height:25px;border-radius:7px;background:#f2edf8;color:#8262a5;font-size:13px">№</span>Nomor Sertifikat</button><button type="button" data-title-token="nama_peserta" role="menuitem" style="display:flex;align-items:center;gap:9px;width:100%;text-align:left;padding:9px 10px;border:0;background:transparent;color:#24364b;border-radius:8px;font-size:12px;font-weight:500;cursor:pointer"><span style="display:grid;place-items:center;width:25px;height:25px;border-radius:7px;background:#eaf1fc;color:#3f73b8;font-size:13px">♙</span>Nama Peserta</button><button type="button" data-title-token="nama_sekolah" role="menuitem" style="display:flex;align-items:center;gap:9px;width:100%;text-align:left;padding:9px 10px;border:0;background:transparent;color:#24364b;border-radius:8px;font-size:12px;font-weight:500;cursor:pointer"><span style="display:grid;place-items:center;width:25px;height:25px;border-radius:7px;background:#edf7e9;color:#5e9c45;font-size:13px">⌂</span>Nama Sekolah</button><button type="button" data-title-token="cabang_lomba" role="menuitem" style="display:flex;align-items:center;gap:9px;width:100%;text-align:left;padding:9px 10px;border:0;background:transparent;color:#24364b;border-radius:8px;font-size:12px;font-weight:500;cursor:pointer"><span style="display:grid;place-items:center;width:25px;height:25px;border-radius:7px;background:#fff0e8;color:#c87842;font-size:13px">⚑</span>Cabang Lomba</button><button type="button" data-title-token="peringkat" role="menuitem" style="display:flex;align-items:center;gap:9px;width:100%;text-align:left;padding:9px 10px;border:0;background:transparent;color:#24364b;border-radius:8px;font-size:12px;font-weight:500;cursor:pointer"><span style="display:grid;place-items:center;width:25px;height:25px;border-radius:7px;background:#fff0f2;color:#c45c72;font-size:13px">★</span>Peringkat</button></div></div></div></div>
<div style="display:flex;flex-direction:column;gap:7px;margin-top:5px;padding:5px;background:linear-gradient(180deg,#f4f7fb 0%,#f8fafc 100%);border:1px solid #e3eaf2;border-radius:11px"><div id="certificate-title-toolbar-controls" style="display:flex;flex-direction:column;gap:7px"><div style="display:flex;flex-wrap:wrap;align-items:center;gap:4px;padding:4px 6px;background:#eaf2fb;border:0;border-radius:8px;width:100%;box-sizing:border-box;flex-wrap:nowrap;overflow:visible">${certFontPicker('title_font',saved.title_font||'Georgia')}<label style="font-size:11px"><input aria-label="Ukuran font judul" name="title_size" type="number" min="1" max="100" value="${esc(String(saved.title_size||32))}" style="width:48px;padding:6px 3px;border:1px solid #d5dde7;border-radius:7px;background:#fff"></label>${certColorPicker('title_color',saved.title_color||saved.primary_color||'#14283f')}</div><div style="display:flex;flex-wrap:nowrap;align-items:center;gap:2px;padding:2px 3px;background:#f2f6fb;border:0;border-radius:8px;width:max-content;max-width:100%;box-sizing:border-box"><label style="display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:30px;border:0;border-radius:6px;background:${saved.title_bold!==false?'#c7a15b':'transparent'};color:#14283f"><input name="title_bold" type="checkbox" ${saved.title_bold!==false?'checked':''}> <b>B</b></label><label style="display:inline-flex;align-items:center;justify-content:center;min-width:24px;height:26px;border:0;border-radius:6px;background:${saved.title_italic?'#c7a15b':'transparent'};color:#14283f"><input name="title_italic" type="checkbox" ${saved.title_italic?'checked':''}> <span class="cert-italic-glyph">I</span></label><label title="Garis bawah" style="display:inline-flex;align-items:center;justify-content:center;min-width:24px;height:26px;border:0;border-radius:6px;background:${saved.title_underline?'#c7a15b':'transparent'};color:#14283f"><input name="title_underline" type="checkbox" ${saved.title_underline?'checked':''} style="margin:0 4px"> <u style="font-weight:700">U</u></label><span style="width:1px;height:24px;background:#e3eaf2;margin:0 1px"></span><input type="hidden" name="title_position" value="${saved.title_position||'center'}"><div id="certificate-title-align-group" role="group" aria-label="Perataan teks" style="display:inline-flex;align-items:center;gap:1px;padding:0;background:transparent;border:0;border-radius:0"><button type="button" data-cert-align="left" title="Rata kiri" aria-label="Rata kiri" aria-pressed="${(saved.title_position||'center')==='left'}" style="display:grid;place-items:center;width:24px;height:26px;padding:0;border:0;border-radius:6px;background:${(saved.title_position||'center')==='left'?'#c7a15b':'transparent'};color:${(saved.title_position||'center')==='left'?'#14283f':'#64748b'};cursor:pointer"><svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M2 3h12M2 6h8M2 9h12M2 12h7"/></svg></button><button type="button" data-cert-align="center" title="Rata tengah" aria-label="Rata tengah" aria-pressed="${(saved.title_position||'center')==='center'}" style="display:grid;place-items:center;width:24px;height:26px;padding:0;border:0;border-radius:6px;background:${(saved.title_position||'center')==='center'?'#c7a15b':'transparent'};color:${(saved.title_position||'center')==='center'?'#14283f':'#64748b'};cursor:pointer"><svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M2 3h12M4 6h8M2 9h12M4 12h8"/></svg></button><button type="button" data-cert-align="right" title="Rata kanan" aria-label="Rata kanan" aria-pressed="${(saved.title_position||'center')==='right'}" style="display:grid;place-items:center;width:24px;height:26px;padding:0;border:0;border-radius:6px;background:${(saved.title_position||'center')==='right'?'#c7a15b':'transparent'};color:${(saved.title_position||'center')==='right'?'#14283f':'#64748b'};cursor:pointer"><svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M2 3h12M6 6h8M2 9h12M7 12h7"/></svg></button><button type="button" data-cert-align="justify" title="Rata penuh" aria-label="Rata penuh" aria-pressed="${(saved.title_position||'center')==='justify'}" style="display:grid;place-items:center;width:24px;height:26px;padding:0;border:0;border-radius:6px;background:${(saved.title_position||'center')==='justify'?'#c7a15b':'transparent'};color:${(saved.title_position||'center')==='justify'?'#14283f':'#64748b'};cursor:pointer"><svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M2 3h12M2 6h12M2 9h12M2 12h12"/></svg></button></div><div id="certificate-title-line-spacing" style="position:relative;display:inline-flex;align-items:center"><button type="button" id="certificate-title-line-spacing-btn" title="Jarak baris" aria-label="Jarak baris" aria-haspopup="true" aria-expanded="false" style="display:grid;place-items:center;width:24px;height:26px;padding:0;border:0;border-radius:6px;background:transparent;color:#64748b;cursor:pointer"><svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M7 3h11M7 7h11M7 11h11M7 15h11M3 4v10M1.5 6 3 4l1.5 2M1.5 12 3 14l1.5-2"/></svg></button><div id="certificate-title-line-spacing-menu" role="menu" style="display:none;position:absolute;top:calc(100% + 5px);left:0;z-index:9999;min-width:145px;padding:5px;background:#fff;border:1px solid #dce2ea;border-radius:9px;box-shadow:0 8px 22px rgba(20,40,63,.18)"><button type="button" role="menuitemradio" data-title-line-spacing="1" aria-checked="${String(saved.title_line_height||1.25)==="1"}" style="display:flex;align-items:center;justify-content:space-between;width:100%;padding:8px 10px;border:0;border-radius:6px;background:${String(saved.title_line_height||1.25)==="1"?'#f7ecd5':'transparent'};color:#14283f;text-align:left;font:13px Arial,sans-serif;cursor:pointer">1</button><button type="button" role="menuitemradio" data-title-line-spacing="1.15" aria-checked="${String(saved.title_line_height||1.25)==="1.15"}" style="display:flex;align-items:center;justify-content:space-between;width:100%;padding:8px 10px;border:0;border-radius:6px;background:${String(saved.title_line_height||1.25)==="1.15"?'#f7ecd5':'transparent'};color:#14283f;text-align:left;font:13px Arial,sans-serif;cursor:pointer">1,15</button><button type="button" role="menuitemradio" data-title-line-spacing="1.5" aria-checked="${String(saved.title_line_height||1.25)==="1.5"}" style="display:flex;align-items:center;justify-content:space-between;width:100%;padding:8px 10px;border:0;border-radius:6px;background:${String(saved.title_line_height||1.25)==="1.5"?'#f7ecd5':'transparent'};color:#14283f;text-align:left;font:13px Arial,sans-serif;cursor:pointer">1,5</button><button type="button" role="menuitemradio" data-title-line-spacing="2" aria-checked="${String(saved.title_line_height||1.25)==="2"}" style="display:flex;align-items:center;justify-content:space-between;width:100%;padding:8px 10px;border:0;border-radius:6px;background:${String(saved.title_line_height||1.25)==="2"?'#f7ecd5':'transparent'};color:#14283f;text-align:left;font:13px Arial,sans-serif;cursor:pointer">2</button><button type="button" role="menuitemradio" data-title-line-spacing="2.5" aria-checked="${String(saved.title_line_height||1.25)==="2.5"}" style="display:flex;align-items:center;justify-content:space-between;width:100%;padding:8px 10px;border:0;border-radius:6px;background:${String(saved.title_line_height||1.25)==="2.5"?'#f7ecd5':'transparent'};color:#14283f;text-align:left;font:13px Arial,sans-serif;cursor:pointer">2,5</button><button type="button" role="menuitemradio" data-title-line-spacing="3" aria-checked="${String(saved.title_line_height||1.25)==="3"}" style="display:flex;align-items:center;justify-content:space-between;width:100%;padding:8px 10px;border:0;border-radius:6px;background:${String(saved.title_line_height||1.25)==="3"?'#f7ecd5':'transparent'};color:#14283f;text-align:left;font:13px Arial,sans-serif;cursor:pointer">3</button></div><label title="Jarak baris judul" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)" style="display:flex;align-items:center;gap:4px;font-size:11px;color:#405267;padding:2px 3px"><span>↕</span><select name="title_line_height" tabindex="-1" aria-hidden="true" aria-label="Jarak baris judul" style="padding:5px 4px;border:1px solid #d8dee5;border-radius:6px;font-size:11px;max-width:72px"><option value="1" ${String(saved.title_line_height||1.25)==="1"?"selected":""}>1.0</option><option value="1.15" ${String(saved.title_line_height||1.25)==="1.15"?"selected":""}>1.15</option><option value="1.25" ${String(saved.title_line_height||1.25)==="1.25"?"selected":""}>1.25</option><option value="1.5" ${String(saved.title_line_height||1.25)==="1.5"?"selected":""}>1.5</option><option value="1.75" ${String(saved.title_line_height||1.25)==="1.75"?"selected":""}>1.75</option><option value="2" ${String(saved.title_line_height||1.25)==="2"?"selected":""}>2.0</option></select></label></div></label><label title="Jarak ke baris berikutnya" style="display:inline-flex;align-items:center;gap:2px;margin-left:1px;padding:1px 2px;border-left:1px solid #d7e0eb;font-size:11px;color:#405267;white-space:nowrap"><span style="font-size:10px">↓</span><input name="title_after_spacing" aria-label="Jarak ke elemen berikutnya" type="range" min="-50" max="300" step="1" value="${Number(saved.title_after_spacing??0)}" style="width:48px;min-width:48px;accent-color:#c7a15b;cursor:pointer"><input id="title-after-spacing-value" type="number" min="-50" max="300" step="1" value="${Number(saved.title_after_spacing??0)}" aria-label="Nilai jarak ke elemen berikutnya dalam pt" style="width:34px;padding:2px 1px;border:1px solid #d8dee5;border-radius:6px;font-size:10px;font-weight:700;color:#14283f;text-align:right;box-sizing:border-box"><span style="font-size:9px;color:#64748b">pt</span></label></div></div></div></fieldset>
<div class="certificate-row-frame" data-certificate-row="2" style="border:1px solid #dce3ec;border-radius:13px;margin:0;background:#fff;overflow:hidden"><div class="certificate-row-header" style="display:flex;align-items:center;gap:8px;padding:11px 13px;background:#f8fafc;border-bottom:1px solid #e8edf3"><span style="font-size:12px;font-weight:750;color:#14283f"><span style="display:inline-grid;place-items:center;width:22px;height:22px;border-radius:6px;background:#14283f;color:#c7a15b;margin-right:7px">2</span>Baris 2</span><span style="flex:1;font-size:11px;color:#64748b">Nomor Sertifikat</span><button type="button" class="certificate-row-toggle" data-row-toggle="2" aria-expanded="true" title="Sembunyikan Baris 2" style="margin-left:auto;width:28px;height:28px;border:1px solid #d8e1ec;background:#fff;color:#14283f;border-radius:7px;cursor:pointer">⌃</button></div><div data-row-content="2" style="display:block;padding:12px"><label style="display:block;font-size:12px;font-weight:700;color:#405267"><input name="number_format" value="${esc(saved.number_format||'NO. {urut}/FLS3N-WNT/{bulan}/{tahun}')}" placeholder="NO. {urut}/FLS3N-WNT/{bulan}/{tahun}" style="width:100%;box-sizing:border-box;margin-top:6px;padding:9px;border:1px solid #d8dee5;border-radius:8px"></label>
<small style="font-size:11px;color:#667085">Variabel format: {urut}, {bulan}, {tahun}</small>
<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:8px"><label style="font-size:11px"><input aria-label="Ukuran font nomor" name="number_size" type="number" min="1" max="72" value="${esc(String(saved.number_size||14))}" style="width:65px;padding:6px;border:1px solid #d8dee5;border-radius:7px"></label>${certColorPicker('number_color',saved.number_color||saved.primary_color||'#14283f')}${certFontPicker('number_font',saved.number_font||'Georgia')}<label><input name="number_bold" type="checkbox" ${saved.number_bold!==false?'checked':''}> <b>B</b></label><label><input name="number_italic" type="checkbox" ${saved.number_italic?'checked':''}> <span class="cert-italic-glyph">I</span></label><label><input name="number_underline" type="checkbox" ${saved.number_underline?'checked':''}> <u>U</u></label></div></div></div><div class="certificate-row-frame" data-certificate-row="3" style="border:1px solid #dce3ec;border-radius:13px;margin:0;background:#fff;overflow:hidden"><div class="certificate-row-header" style="display:flex;align-items:center;gap:8px;padding:11px 13px;background:#f8fafc;border-bottom:1px solid #e8edf3"><span style="font-size:12px;font-weight:750;color:#14283f"><span style="display:inline-grid;place-items:center;width:22px;height:22px;border-radius:6px;background:#14283f;color:#c7a15b;margin-right:7px">3</span>Baris 3</span><span style="flex:1;font-size:11px;color:#64748b">Kalimat Pengantar Penerima</span><button type="button" class="certificate-row-toggle" data-row-toggle="3" aria-expanded="true" title="Sembunyikan Baris 3" style="margin-left:auto;width:28px;height:28px;border:1px solid #d8e1ec;background:#fff;color:#14283f;border-radius:7px;cursor:pointer">⌃</button></div><div data-row-content="3" style="display:block;padding:12px"><label style="display:block;font-size:12px;font-weight:700;color:#405267"><input name="recipient_intro" value="${esc(saved.recipient_intro||'Diberikan kepada:')}" style="width:100%;box-sizing:border-box;margin-top:6px;padding:9px;border:1px solid #d8dee5;border-radius:8px"></label><div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:8px"><label style="font-size:11px"><input aria-label="Ukuran font pengantar penerima" name="recipient_intro_size" type="number" min="1" max="72" value="${esc(String(saved.recipient_intro_size||14))}" style="width:65px;padding:6px;border:1px solid #d8dee5;border-radius:7px"></label>${certColorPicker('recipient_intro_color',saved.recipient_intro_color||saved.primary_color||'#14283f')}${certFontPicker('recipient_intro_font',saved.recipient_intro_font||'Georgia')}<label><input name="recipient_intro_bold" type="checkbox" ${saved.recipient_intro_bold?'checked':''}> <b>B</b></label><label><input name="recipient_intro_italic" type="checkbox" ${saved.recipient_intro_italic?'checked':''}> <span class="cert-italic-glyph">I</span></label><label><input name="recipient_intro_underline" type="checkbox" ${saved.recipient_intro_underline?'checked':''}> <u>U</u></label></div></div></div><div class="certificate-row-frame" data-certificate-row="4" style="border:1px solid #dce3ec;border-radius:13px;margin:0;background:#fff;overflow:hidden"><div class="certificate-row-header" style="display:flex;align-items:center;gap:8px;padding:11px 13px;background:#f8fafc;border-bottom:1px solid #e8edf3"><span style="font-size:12px;font-weight:750;color:#14283f"><span style="display:inline-grid;place-items:center;width:22px;height:22px;border-radius:6px;background:#14283f;color:#c7a15b;margin-right:7px">4</span>Baris 4</span><span style="flex:1;font-size:11px;color:#64748b">Nama Penerima · otomatis dari peserta/pemenang</span><button type="button" class="certificate-row-toggle" data-row-toggle="4" aria-expanded="true" title="Sembunyikan Baris 4" style="margin-left:auto;width:28px;height:28px;border:1px solid #d8e1ec;background:#fff;color:#14283f;border-radius:7px;cursor:pointer">⌃</button></div><div data-row-content="4" style="display:block;padding:12px"><div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:8px"><label style="font-size:11px"><input aria-label="Ukuran font penerima" name="recipient_size" type="number" min="1" max="72" value="${esc(String(saved.recipient_size||26))}" style="width:65px;padding:6px;border:1px solid #d8dee5;border-radius:7px"></label>${certColorPicker('recipient_color',saved.recipient_color||saved.primary_color||'#14283f')}${certFontPicker('recipient_font',saved.recipient_font||'Georgia')}<label><input name="recipient_bold" type="checkbox" ${saved.recipient_bold!==false?'checked':''}> <b>B</b></label><label><input name="recipient_italic" type="checkbox" ${saved.recipient_italic?'checked':''}> <span class="cert-italic-glyph">I</span></label><label><input name="recipient_underline" type="checkbox" ${saved.recipient_underline?'checked':''}> <u>U</u></label></div></div></div><div class="certificate-row-frame" data-certificate-row="5" style="border:1px solid #dce3ec;border-radius:13px;margin:0;background:#fff;overflow:hidden"><div class="certificate-row-header" style="display:flex;align-items:center;gap:8px;padding:11px 13px;background:#f8fafc;border-bottom:1px solid #e8edf3"><span style="font-size:12px;font-weight:750;color:#14283f"><span style="display:inline-grid;place-items:center;width:22px;height:22px;border-radius:6px;background:#14283f;color:#c7a15b;margin-right:7px">5</span>Baris 5</span><span style="flex:1;font-size:11px;color:#64748b">Kalimat Asal Sekolah</span><button type="button" class="certificate-row-toggle" data-row-toggle="5" aria-expanded="true" title="Sembunyikan Baris 5" style="margin-left:auto;width:28px;height:28px;border:1px solid #d8e1ec;background:#fff;color:#14283f;border-radius:7px;cursor:pointer">⌃</button></div><div data-row-content="5" style="display:block;padding:12px"><label style="display:block;font-size:12px;font-weight:700;color:#405267"><input name="school_intro" value="${esc(saved.school_intro||'Asal Lembaga:')}" style="width:100%;box-sizing:border-box;margin-top:6px;padding:9px;border:1px solid #d8dee5;border-radius:8px"></label><div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:8px"><label style="font-size:11px"><input aria-label="Ukuran font asal sekolah" name="school_intro_size" type="number" min="1" max="72" value="${esc(String(saved.school_intro_size||13))}" style="width:65px;padding:6px;border:1px solid #d8dee5;border-radius:7px"></label>${certColorPicker('school_intro_color',saved.school_intro_color||saved.primary_color||'#14283f')}${certFontPicker('school_intro_font',saved.school_intro_font||'Georgia')}<label><input name="school_intro_bold" type="checkbox" ${saved.school_intro_bold?'checked':''}> <b>B</b></label><label><input name="school_intro_italic" type="checkbox" ${saved.school_intro_italic?'checked':''}> <span class="cert-italic-glyph">I</span></label><label><input name="school_intro_underline" type="checkbox" ${saved.school_intro_underline?'checked':''}> <u>U</u></label></div></div></div><div class="certificate-row-frame" data-certificate-row="6" style="border:1px solid #dce3ec;border-radius:13px;margin:0;background:#fff;overflow:hidden"><div class="certificate-row-header" style="display:flex;align-items:center;gap:8px;padding:11px 13px;background:#f8fafc;border-bottom:1px solid #e8edf3"><span style="font-size:12px;font-weight:750;color:#14283f"><span style="display:inline-grid;place-items:center;width:22px;height:22px;border-radius:6px;background:#14283f;color:#c7a15b;margin-right:7px">6</span>Baris 6</span><span style="flex:1;font-size:11px;color:#64748b">Status · otomatis dari peringkat atau peran</span><button type="button" class="certificate-row-toggle" data-row-toggle="6" aria-expanded="true" title="Sembunyikan Baris 6" style="margin-left:auto;width:28px;height:28px;border:1px solid #d8e1ec;background:#fff;color:#14283f;border-radius:7px;cursor:pointer">⌃</button></div><div data-row-content="6" style="display:block;padding:12px"><div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:8px"><label style="font-size:11px"><input aria-label="Ukuran font status" name="status_size" type="number" min="1" max="72" value="${esc(String(saved.status_size||22))}" style="width:65px;padding:6px;border:1px solid #d8dee5;border-radius:7px"></label>${certColorPicker('status_color',saved.status_color||saved.primary_color||'#14283f')}${certFontPicker('status_font',saved.status_font||'Georgia')}<label><input name="status_bold" type="checkbox" ${saved.status_bold!==false?'checked':''}> <b>B</b></label><label><input name="status_italic" type="checkbox" ${saved.status_italic?'checked':''}> <span class="cert-italic-glyph">I</span></label><label><input name="status_underline" type="checkbox" ${saved.status_underline?'checked':''}> <u>U</u></label></div></div></div><div class="certificate-row-frame" data-certificate-row="7" style="border:1px solid #dce3ec;border-radius:13px;margin:0;background:#fff;overflow:hidden"><div class="certificate-row-header" style="display:flex;align-items:center;gap:8px;padding:11px 13px;background:#f8fafc;border-bottom:1px solid #e8edf3"><span style="font-size:12px;font-weight:750;color:#14283f"><span style="display:inline-grid;place-items:center;width:22px;height:22px;border-radius:6px;background:#14283f;color:#c7a15b;margin-right:7px">7</span>Baris 7</span><span style="flex:1;font-size:11px;color:#64748b">Kalimat Cabang Lomba</span><button type="button" class="certificate-row-toggle" data-row-toggle="7" aria-expanded="true" title="Sembunyikan Baris 7" style="margin-left:auto;width:28px;height:28px;border:1px solid #d8e1ec;background:#fff;color:#14283f;border-radius:7px;cursor:pointer">⌃</button></div><div data-row-content="7" style="display:block;padding:12px"><label style="display:block;font-size:12px;font-weight:700;color:#405267"><input name="branch_intro" value="${esc(saved.branch_intro||'CABANG LOMBA')}" style="width:100%;box-sizing:border-box;margin-top:6px;padding:9px;border:1px solid #d8dee5;border-radius:8px"></label><div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:8px"><label style="font-size:11px"><input aria-label="Ukuran font kalimat cabang lomba" name="branch_intro_size" type="number" min="1" max="72" value="${esc(String(saved.branch_intro_size||22))}" style="width:65px;padding:6px;border:1px solid #d8dee5;border-radius:7px"></label>${certColorPicker('branch_intro_color',saved.branch_intro_color||saved.primary_color||'#14283f')}${certFontPicker('branch_intro_font',saved.branch_intro_font||'Georgia')}<label><input name="branch_intro_bold" type="checkbox" ${saved.branch_intro_bold!==false?'checked':''}> <b>B</b></label><label><input name="branch_intro_italic" type="checkbox" ${saved.branch_intro_italic?'checked':''}> <span class="cert-italic-glyph">I</span></label><label><input name="branch_intro_underline" type="checkbox" ${saved.branch_intro_underline?'checked':''}> <u>U</u></label></div></div></div></div>

  <fieldset class="certificate-row-frame" data-certificate-row="8" style="border:1px solid #dce3ec;border-radius:13px;margin:12px 0 0;padding:0;min-width:0;background:#fff;overflow:visible;box-shadow:0 2px 9px rgba(20,40,63,.035)">
   <div class="certificate-row-header" style="display:flex;align-items:center;gap:8px;padding:11px 13px;background:#f8fafc;border-bottom:1px solid #e8edf3;border-radius:12px 12px 0 0">
    <span style="font-size:12px;font-weight:750;color:#14283f"><span style="display:inline-grid;place-items:center;width:22px;height:22px;border-radius:6px;background:#14283f;color:#c7a15b;margin-right:7px">8</span>Baris 8</span>
    <span style="flex:1;font-size:11px;color:#64748b">Uraian Kegiatan / Redaksi Sertifikat</span>
    <button type="button" class="certificate-row-toggle" data-row-toggle="8" aria-expanded="true" title="Sembunyikan Baris 8" style="margin-left:auto;width:28px;height:28px;border:1px solid #d8e1ec;background:#fff;color:#14283f;border-radius:7px;cursor:pointer">⌃</button>
   </div>
   <div data-row-content="8" style="display:block;padding:12px">
    <div style="display:flex;align-items:flex-start;gap:8px;margin:0 0 8px">
     <div id="certificate-redaction-editor" contenteditable="true" spellcheck="true" style="flex:1;min-width:0;min-height:82px;box-sizing:border-box;width:100%;border:1px solid #d8dee5;border-radius:8px;padding:9px;font:12pt Arial,sans-serif;line-height:1.55;white-space:pre-wrap;background:#fff">${redactionHtmlPreset}</div>
     <div style="position:relative;flex:0 0 auto">
      <button type="button" id="certificate-redaction-insert-data" style="border:1px solid #c7a15b;background:#fbf7ec;color:#14283f;border-radius:8px;padding:9px 11px;font-size:12px;font-weight:650;cursor:pointer;white-space:nowrap">＋ Data</button>
      <div id="certificate-redaction-data-menu" role="menu" style="display:none;position:absolute;top:calc(100% + 5px);right:0;z-index:1000;background:#fff;border:1px solid #e3d2a8;border-radius:12px;box-shadow:0 14px 36px rgba(20,40,63,.18);padding:7px;min-width:230px;max-width:270px">
       <div style="padding:7px 9px 8px;border-bottom:1px solid #eef0f3;margin-bottom:5px"><div style="font-size:10px;font-weight:800;letter-spacing:1px;color:#b08a3e;text-transform:uppercase">Sisipkan Data</div><div style="font-size:11px;color:#718096;margin-top:3px">Pilih variabel untuk uraian</div></div>
       <div style="display:grid;gap:2px">
        ${[['nama_peserta','Nama Peserta'],['nama_sekolah','Nama Sekolah'],['cabang_lomba','Cabang Lomba'],['peringkat','Peringkat'],['nama_kegiatan','Nama Kegiatan'],['tahun','Tahun'],['tema','Tema Kegiatan'],['nomor_sertifikat','Nomor Sertifikat']].map(([token,label])=>'<button type="button" data-redaction-data-token="'+token+'" role="menuitem" style="display:flex;align-items:center;gap:9px;width:100%;text-align:left;padding:8px 9px;border:0;background:transparent;color:#24364b;border-radius:7px;font-size:12px;cursor:pointer"><span style="display:grid;place-items:center;width:23px;height:23px;border-radius:7px;background:#f5f3ed;color:#a9822f">✦</span>'+label+'</button>').join('')}
       </div>
      </div>
     </div>
    </div>
    <div id="certificate-redaction-toolbar" style="display:flex;flex-wrap:nowrap;align-items:center;gap:3px;padding:5px;border:1px solid #d8dee5;border-radius:9px;background:#f8fafc;margin-bottom:0;overflow:visible;min-width:0;width:100%;box-sizing:border-box">
     <select id="redaction-font" title="Jenis font" style="flex:0 1 100px;width:100px;min-width:75px;max-width:100px;padding:5px;border:1px solid #d8dee5;border-radius:6px"><option>Arial</option><option>Georgia</option><option>Times New Roman</option><option>Verdana</option><option>Tahoma</option></select>
     <select id="redaction-size" title="Ukuran font" style="flex:0 0 48px;width:48px;padding:5px;border:1px solid #d8dee5;border-radius:6px">${[10,11,12,14,16,18,20,24,28,32].map(n=>'<option '+(n===12?'selected':'')+'>'+n+'</option>').join('')}</select>
     <input id="redaction-color" type="color" title="Warna teks" value="#14283f" style="flex:0 0 30px;width:30px;height:28px;padding:2px;border:1px solid #d8dee5;border-radius:6px">
     <button type="button" data-redaction-cmd="bold" title="Bold" style="flex:0 0 26px;font-weight:bold;width:26px;height:28px;padding:0;border:0;border-radius:5px;background:transparent;color:#334155;cursor:pointer">B</button>
     <button type="button" data-redaction-cmd="italic" title="Italic" style="flex:0 0 26px;font:italic 600 17px Arial;width:26px;height:28px;padding:0;border:0;border-radius:5px;background:transparent;color:#334155;cursor:pointer">I</button>
     <button type="button" data-redaction-cmd="underline" title="Underline" style="flex:0 0 26px;text-decoration:underline;width:26px;height:28px;padding:0;border:0;border-radius:5px;background:transparent;color:#334155;cursor:pointer">U</button>
     <span style="flex:0 0 1px;width:1px;height:20px;background:#d8dee5"></span>
     ${[['left','Rata kiri','M4 5h16M4 9h11M4 13h16M4 17h11M4 21h16'],['center','Rata tengah','M3 5h18M6 9h12M3 13h18M6 17h12M3 21h18'],['right','Rata kanan','M4 5h16M9 9h11M4 13h16M9 17h11M4 21h16'],['justify','Rata kiri-kanan','M4 5h16M4 9h16M4 13h16M4 17h16M4 21h16']].map(([align,title,path])=>'<button type="button" data-redaction-align="'+align+'" title="'+title+'" aria-label="'+title+'" style="flex:0 0 26px;display:inline-flex;align-items:center;justify-content:center;width:26px;height:28px;padding:0;border:0;border-radius:6px;background:transparent;color:#64748b;cursor:pointer"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="'+path+'"/></svg></button>').join('')}
    </div>
   </div>
  </fieldset>
  </div>
  <div class="panel" style="margin-bottom:16px"><span class="eyebrow">KOP SERTIFIKAT</span><h3 style="margin:7px 0 12px;color:var(--navy)">Pengaturan Kop Sertifikat</h3>
<section style="margin:10px 0 14px;padding:14px;border:1px solid #d8dee5;border-radius:12px;background:#fff">
<div style="display:flex;align-items:center;justify-content:flex-end;margin-bottom:6px"><span style="font-size:10px;color:#667085;background:#f5f3ed;padding:4px 8px;border-radius:12px">5 BARIS</span></div>
<p style="font-size:12px;color:#667085;margin:0 0 12px">Atur teks, ukuran font, Bold, dan Italic. Baris kosong otomatis tidak ditampilkan.</p>
<div style="display:grid;gap:0">${kopLineFields}</div>
<div style="margin-top:14px;padding-top:12px;border-top:1px solid #e6e8ec"><strong style="font-size:13px;color:#14283f">Pengaturan Garis Kop</strong>
<div style="display:grid;grid-template-columns:minmax(0,1fr) 54px auto;gap:10px;align-items:end;margin-top:10px;padding:12px;background:#f7f8fa;border:1px solid #e3e7ed;border-radius:10px">
<label style="font-size:11px;color:#405267">Model garis<select name="kop_line_style" style="width:100%;box-sizing:border-box;padding:9px 10px;border:1px solid #cfd6df;border-radius:8px;background:#fff;font-family:monospace;font-size:13px"><option value="solid" ${!saved.kop_line_style||saved.kop_line_style==="solid"?"selected":""}>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</option><option value="double" ${saved.kop_line_style==="double"?"selected":""}>════════════════════════════════</option><option value="dashed" ${saved.kop_line_style==="dashed"?"selected":""}>— — — — — — — — — — — — — — — —</option><option value="dotted" ${saved.kop_line_style==="dotted"?"selected":""}>· · · · · · · · · · · · · · · · · ·</option></select></label>
<label style="font-size:11px;color:#405267">Tebal<input name="kop_line_width" type="number" min="0.5" max="12" step="0.5" value="${esc(String(saved.kop_line_width||1))}" style="width:54px;box-sizing:border-box;padding:8px 5px;border:1px solid #cfd6df;border-radius:8px;background:#fff"></label>
<label style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:#405267;min-height:38px;white-space:nowrap;cursor:pointer"><input name="kop_line_enabled" type="checkbox" ${saved.kop_line_enabled!==false?"checked":""}> <span>Garis</span></label>
</div></div></section></div>
  <div class="panel" style="margin-bottom:16px"><span class="eyebrow">ASET VISUAL</span><h3 style="margin:7px 0 12px;color:var(--navy)">Desain & Latar — Logo dan Background</h3>
   <div style="display:grid;gap:10px;margin-bottom:14px">
    <label style="display:grid;gap:7px;font-size:12px;font-weight:700;color:#405267">Pilih background sertifikat yang pernah diunggah<select id="certificate-background-library" style="width:100%;border:1px solid #d8dee5;border-radius:8px;padding:10px;font:12px 'DM Sans'"><option value="">— Gunakan background terpilih / tanpa background —</option>${(Array.isArray(saved.backgrounds)?saved.backgrounds:[]).map((bg,i)=>'<option value="'+esc(bg.url)+'" '+(bg.url===saved.background_url?'selected':'')+'>'+esc(bg.file_name||('Background '+(i+1)))+'</option>').join('')}</select></label>
    <label style="display:grid;gap:7px;font-size:12px;font-weight:700;color:#405267">Background aktif (URL)<input name="background_url" type="url" placeholder="Terisi setelah memilih atau upload" value="${esc(saved.background_url||'')}" style="width:100%;box-sizing:border-box;border:1px solid #d8dee5;border-radius:8px;padding:10px;font:12px 'DM Sans'"></label>
    <div style="padding:12px;border:1px dashed #c7a15b;border-radius:9px;background:#fbf9f3"><strong style="color:#14283f">Upload background ke Google Drive / SERTIFIKAT</strong><p style="margin:6px 0 10px;font-size:12px;color:#667085">File akan disimpan pada folder SERTIFIKAT. Setelah upload, background dapat dipilih kembali dari daftar.</p><input id="certificate-background-file" type="file" accept="image/png,image/jpeg,image/webp" style="max-width:100%"><button type="button" class="btn gold" id="certificate-background-upload" style="margin-top:8px">Unggah Background</button><div id="certificate-background-upload-status" role="status" style="font-size:12px;margin-top:8px"></div></div>
   </div>
   
   <div class="record-form">${logoFields}</div>
   <small class="field-help">Logo dapat berjumlah 0–4. Masukkan URL gambar yang dapat diakses publik; logo kosong tidak akan digunakan.</small>
  </div>
  <div class="panel" style="margin-bottom:16px"><span class="eyebrow">PENANDATANGAN</span><h3 style="margin:7px 0 12px;color:var(--navy)">Data dari Panitia</h3>
   <label style="display:grid;gap:7px;font-size:12px;font-weight:700;color:#405267">Pilih penandatangan<select name="signatory_id" style="width:100%;border:1px solid #d8dee5;border-radius:8px;padding:10px;font:12px 'DM Sans'"><option value="">— Pilih dari data Panitia —</option>${committees.map(p=>'<option value="'+esc(p.id)+'" '+(p.id===saved.signatory_id?'selected':'')+'>'+esc(p.full_name)+' — '+esc(p.position)+(p.section?' ('+esc(p.section)+')':'')+'</option>').join('')}</select></label>
   <div id="certificate-signatory-summary" style="margin-top:10px;padding:12px;border-radius:9px;background:#f5f3ed;color:#405267;font-size:12px">${chosen?'<strong>'+esc(chosen.full_name)+'</strong><br>'+esc(chosen.position)+(chosen.section?'<br>'+esc(chosen.section):''):'Pilih penandatangan untuk menampilkan nama dan jabatan otomatis.'}</div>
   <label style="display:grid;gap:7px;margin-top:14px;font-size:12px;font-weight:700;color:#405267">URL gambar tanda tangan (opsional)<input name="signature_url" type="url" placeholder="https://…" value="${esc(saved.signature_url||'')}" style="width:100%;box-sizing:border-box;border:1px solid #d8dee5;border-radius:8px;padding:10px;font:12px 'DM Sans'"></label>
   <label style="display:grid;gap:7px;margin-top:14px;font-size:12px;font-weight:700;color:#405267">URL gambar stempel (opsional)<input name="stamp_url" type="url" placeholder="https://…" value="${esc(saved.stamp_url||'')}" style="width:100%;box-sizing:border-box;border:1px solid #d8dee5;border-radius:8px;padding:10px;font:12px 'DM Sans'"></label>
   <small class="field-help">Nama dan jabatan ditarik otomatis dari menu Panitia. URL gambar tanda tangan/stempel hanya diisi jika aset gambarnya tersedia.</small>
  </div>
  <div class="panel" style="margin-bottom:16px"><span class="eyebrow">FORMAT SERTIFIKAT</span><h3 style="margin:7px 0 12px;color:var(--navy)">Judul, Nomor & Ukuran</h3><div class="record-form">
   
   
      <div style="grid-column:1/-1;border:1px solid #d8dee5;border-radius:10px;padding:12px;background:#f8fafc">
    <div style="font-weight:700;font-size:12px;color:#14283f;margin-bottom:10px">Pengaturan Halaman · Page Setup</div>
    <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">
     <label>Ukuran kertas<select name="paper_size"><option value="A4" ${(saved.paper_size||'A4')==='A4'?'selected':''}>A4 · 21 × 29,7 cm</option><option value="F4" ${saved.paper_size==='F4'?'selected':''}>F4 · 21 × 33 cm</option><option value="custom" ${saved.paper_size==='custom'?'selected':''}>Ukuran khusus</option></select></label>
     <label>Orientasi<select name="orientation"><option value="landscape" ${(saved.orientation||'landscape')==='landscape'?'selected':''}>▱ Landscape</option><option value="portrait" ${saved.orientation==='portrait'?'selected':''}>▯ Portrait</option></select></label>
    </div>
    <div style="font-weight:700;font-size:12px;color:#14283f;margin:14px 0 8px">Margin (cm)</div>
    <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px">
     ${[['margin_top','Atas'],['margin_bottom','Bawah'],['margin_left','Kiri'],['margin_right','Kanan']].map(([name,label])=>'<label style="display:grid;gap:4px;font-size:11px;color:#405267">'+label+'<div style="display:flex;align-items:center;gap:5px"><input name="'+name+'" type="number" min="0" max="5" step="0.1" value="'+esc(String(saved[name]??1.5))+'" style="width:100%;box-sizing:border-box;padding:7px;border:1px solid #cfd6df;border-radius:6px;background:white"><span>cm</span></div></label>').join('')}
    </div>
    <small style="display:block;margin-top:8px;color:#667085;font-size:11px">Margin mengatur jarak bidang desain dari tepi kertas. Perubahan akan langsung terlihat pada preview.</small>
    <label style="display:grid;gap:6px;margin-top:12px;font-size:11px;color:#405267">Frame Sertifikat (SVG)<select name="frame_url" style="width:100%;box-sizing:border-box;padding:8px;border:1px solid #cfd6df;border-radius:7px;background:#fff"><option value="">— Tanpa frame SVG —</option><option value="/certificates/frames/FRAME_A4_LANDSCAPE_01.svg" data-paper="A4" data-orientation="landscape" ${(saved.frame_url||"")==="/certificates/frames/FRAME_A4_LANDSCAPE_01.svg"?"selected":""}>Frame A4 Landscape · Desain 01</option><option value="/certificates/frames/FRAME_A4_LANDSCAPE_02.svg" data-paper="A4" data-orientation="landscape" ${(saved.frame_url||"")==="/certificates/frames/FRAME_A4_LANDSCAPE_02.svg"?"selected":""}>Frame A4 Landscape · Desain 02</option><option value="/certificates/frames/FRAME_A4_LANDSCAPE_03.svg" data-paper="A4" data-orientation="landscape" ${(saved.frame_url||"")==="/certificates/frames/FRAME_A4_LANDSCAPE_03.svg"?"selected":""}>Frame A4 Landscape · Desain 03</option><option value="/certificates/frames/FRAME_A4_LANDSCAPE_04.svg" data-paper="A4" data-orientation="landscape" ${(saved.frame_url||"")==="/certificates/frames/FRAME_A4_LANDSCAPE_04.svg"?"selected":""}>Frame A4 Landscape · Desain 04</option><option value="/certificates/frames/FRAME_A4_LANDSCAPE_05.svg" data-paper="A4" data-orientation="landscape" ${(saved.frame_url||"")==="/certificates/frames/FRAME_A4_LANDSCAPE_05.svg"?"selected":""}>Frame A4 Landscape · Desain 05</option></select><small style="color:#667085">Frame SVG tersedia dari folder certificates/frames.</small></label><div id="certificate-frame-color-palettes" style="margin-top:12px;padding:12px;border:1px solid #d8dee5;border-radius:10px;background:#fff"><strong style="display:block;font-size:12px;color:#14283f;margin-bottom:8px">Warna Frame SVG</strong><p style="font-size:11px;color:#667085;margin:0 0 10px">Pilih warna melalui kotak palet. Perubahan langsung terlihat pada preview.</p><input type="hidden" name="frame_primary_color" value="${esc(saved.frame_primary_color||'#14283f')}"><input type="hidden" name="frame_accent_color" value="${esc(saved.frame_accent_color||'#c7a15b')}"><input type="hidden" name="frame_secondary_color" value="${esc(saved.frame_secondary_color||'#6ba7c8')}"><input type="hidden" name="frame_tertiary_color" value="${esc(saved.frame_tertiary_color||'#0596cc')}"><input type="hidden" name="frame_quaternary_color" value="${esc(saved.frame_quaternary_color||'#78b20b')}"><input type="hidden" name="frame_quinary_color" value="${esc(saved.frame_quinary_color||'#fb8bb4')}"><div id="certificate-frame-palette-controls" style="display:grid;gap:10px"></div></div>
   </div>
  </div></div>
  <div class="panel" style="margin-bottom:16px"><span class="eyebrow">PENANDATANGAN MULTI-POSISI</span><h3 style="margin:7px 0 12px;color:var(--navy)">Kiri · Tengah · Kanan</h3><p class="field-help">Nama dan jabatan setiap posisi ditarik dari database Panitia. Posisi tengah digunakan untuk “Mengetahui”.</p><div class="record-form">
   ${['left','center','right'].map((slot,i)=>'<label>'+['Penandatangan Kiri','Penandatangan Tengah','Penandatangan Kanan'][i]+'<select name="signatory_'+slot+'"><option value="">— Tidak digunakan —</option>'+committees.map(p=>'<option value="'+esc(p.id)+'" '+(p.id===saved['signatory_'+slot]?'selected':'')+'>'+esc(p.full_name)+' — '+esc(p.position)+'</option>').join('')+'</select><small class="field-help">'+['Contoh: Ketua KKKS','Contoh: Mengetahui / Korwil Pendidikan','Contoh: Ketua Panitia'][i]+'</small></label>').join('')}
  </div></div>
  <textarea name="redaction" style="display:none">${esc(redaction)}</textarea>
  <div class="modal-actions" style="display:flex;justify-content:flex-end;gap:10px"><button type="button" class="btn outline" id="certificate-preview-btn">Preview Redaksi</button><button type="submit" class="btn gold">Simpan Pengaturan</button></div>
  <div id="certificate-settings-message" role="status" style="margin-top:12px;color:var(--muted);font-size:12px"></div>
  <div id="certificate-preview" class="panel" hidden style="margin-top:16px;text-align:center;background:#fffdf8"><span class="eyebrow">PREVIEW REDAKSI</span><h2 style="font:600 28px 'Playfair Display';color:var(--navy)">SERTIFIKAT PENGHARGAAN</h2><p id="certificate-preview-text" style="font-size:14px;line-height:1.8;color:#405267"></p><div id="certificate-preview-signature" style="margin-top:30px;font-size:12px;color:#405267"></div></div>
 </form>`;
 const form=$('certificate-settings-form');
 
 const frameUrlSelect=form.elements['frame_url'];
 // Preserve the unsaved frame and palette selections while the admin navigates between modules/tabs.
 const frameSessionKey='fls3n_certificate_frame_state_'+String(yearRec.id||currentYear);
 let frameSessionState={};
 try{frameSessionState=JSON.parse(sessionStorage.getItem(frameSessionKey)||'{}')}catch(_){frameSessionState={}}
 if(frameSessionState.frame_url&&[...frameUrlSelect.options].some(option=>option.value===frameSessionState.frame_url)){
  frameUrlSelect.value=frameSessionState.frame_url;
 }
 ['primary','accent','secondary','tertiary','quaternary','quinary'].forEach(key=>{
  const input=form.elements['frame_'+key+'_color'];
  const color=frameSessionState['frame_'+key+'_color'];
  if(input&&/^#[0-9a-f]{6}$/i.test(color||''))input.value=color;
 });
 form.addEventListener('change',()=>{
  const state={frame_url:frameUrlSelect.value};
  ['primary','accent','secondary','tertiary','quaternary','quinary'].forEach(key=>{
   const input=form.elements['frame_'+key+'_color'];
   if(input)state['frame_'+key+'_color']=input.value;
  });
  try{sessionStorage.setItem(frameSessionKey,JSON.stringify(state))}catch(_){}
 });
 const framePaletteOptions=[
  {key:'primary',label:'Warna utama',color:form.elements['frame_primary_color'].value||'#14283f',active:false},
  {key:'accent',label:'Warna aksen',color:form.elements['frame_accent_color'].value||'#c7a15b',active:false},
  {key:'secondary',label:'Ornamen tambahan',color:form.elements['frame_secondary_color'].value||'#6ba7c8',active:false},
  {key:'tertiary',label:'Warna palet 4',color:form.elements['frame_tertiary_color'].value||'#0596cc',active:false},
  {key:'quaternary',label:'Warna palet 5',color:form.elements['frame_quaternary_color'].value||'#78b20b',active:false},
  {key:'quinary',label:'Warna palet 6',color:form.elements['frame_quinary_color'].value||'#fb8bb4',active:false}
 ];
 const framePaletteRoot=form.querySelector('#certificate-frame-palette-controls');
 framePaletteRoot.style.cssText='display:flex;flex-wrap:nowrap;justify-content:space-between;gap:8px;overflow-x:auto';
 const frameColorChoices=['#db3a15','#14283f','#c7a15b','#6ba7c8','#f5f3ed','#984c12','#176b42','#ffffff','#000000','#7f1d1d','#b91c1c','#ea580c','#d97706','#eab308','#84cc16','#16a34a','#0d9488','#06b6d4','#0284c7','#2563eb','#4f46e5','#7c3aed','#a21caf','#db2777','#f43f5e','#64748b','#475569','#1f2937','#78350f','#92400e','#fef3c7','#fff7ed','#ffedd5','#fee2e2','#fce7f3','#f3e8ff','#e0e7ff','#dbeafe','#e0f2fe','#cffafe','#ccfbf1','#dcfce7','#ecfccb','#fef9c3','#f8fafc','#e2e8f0','#cbd5e1','#94a3b8','#334155','#0f172a','#450a0a','#7c2d12','#713f12','#365314','#14532d','#134e4a','#164e63','#1e3a8a','#312e81','#581c87','#701a75','#831843','#9f1239'];
 framePaletteOptions.forEach((slot,index)=>{
  const key='frame_'+slot.key+'_color',wrapper=document.createElement('div');
  wrapper.style.cssText='position:relative;flex:0 0 42px;display:grid;justify-items:center;gap:4px';
  const btn=document.createElement('button');btn.type='button';btn.disabled=false;btn.title='Klik untuk memilih warna palet';
  btn.style.cssText='width:42px;height:42px;padding:4px;border:1px solid #d5dbe3;border-radius:12px;background:#fff;cursor:not-allowed;opacity:.38';
  const swatch=document.createElement('span');swatch.style.cssText='display:block;width:100%;height:100%;border-radius:7px;background:'+slot.color+';border:1px solid rgba(0,0,0,.08);box-sizing:border-box';btn.appendChild(swatch);
  const number=document.createElement('small');number.textContent=String(index+1);number.style.cssText='font-size:10px;color:#667085';
  const popup=document.createElement('div');popup.style.cssText='display:none;position:fixed;z-index:2147483000;width:190px;max-width:calc(100vw - 16px);box-sizing:border-box;padding:10px;border:1px solid #d5dbe3;border-radius:9px;background:#fff;box-shadow:0 8px 24px rgba(15,23,42,.18)';
  const hex=document.createElement('div');hex.textContent='Palet warna';hex.style.cssText='font:11px Arial;color:#475569;margin-bottom:8px';popup.appendChild(hex);
  const grid=document.createElement('div');grid.style.cssText='display:grid;grid-template-columns:repeat(8,18px);gap:4px';
  frameColorChoices.forEach(color=>{const choice=document.createElement('button');choice.type='button';choice.title=color;choice.style.cssText='width:18px;height:18px;padding:0;border:1px solid #d1d5db;border-radius:3px;background:'+color+';cursor:pointer';choice.onclick=()=>{form.elements[key].value=color;swatch.style.background=color;popup.style.display='none';form.elements[key].dispatchEvent(new Event('change',{bubbles:true}))};grid.appendChild(choice)});
  popup.appendChild(grid);
  const custom=document.createElement('div');custom.style.cssText='display:flex;align-items:center;gap:6px;margin-top:8px;padding-top:8px;border-top:1px solid #e5e7eb';
  const native=document.createElement('input');native.type='color';native.value=slot.color;native.title='Pilih warna bebas';native.style.cssText='width:26px;height:24px;padding:0;border:0;background:transparent';
  const value=document.createElement('span');value.textContent=slot.color.toUpperCase();value.style.cssText='font:11px monospace;color:#475569';
  native.oninput=()=>{form.elements[key].value=native.value;swatch.style.background=native.value;value.textContent=native.value.toUpperCase();form.elements[key].dispatchEvent(new Event('change',{bubbles:true}))};
  custom.append(native,value);popup.appendChild(custom);
  btn.dataset.framePaletteTrigger='1';
  btn.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();document.querySelectorAll('[data-frame-palette-popup]').forEach(el=>{if(el!==popup)el.style.display='none'});if(popup.style.display==='block'){popup.style.display='none';return}const rect=btn.getBoundingClientRect();const popupHeight=Math.min(popup.scrollHeight||220,window.innerHeight-16);const top=rect.bottom+6+popupHeight<=window.innerHeight?rect.bottom+6:Math.max(8,rect.top-popupHeight-6);const left=Math.min(Math.max(8,index>3?rect.right-190:rect.left),window.innerWidth-198);popup.style.left=left+'px';popup.style.top=top+'px';popup.style.display='block'});
  popup.dataset.framePalettePopup='1';wrapper.append(btn,number);framePaletteRoot.appendChild(wrapper);document.body.appendChild(popup);
 });
 document.addEventListener('click',e=>{if(!framePaletteRoot.contains(e.target)&&!e.target.closest('[data-frame-palette-popup]'))document.querySelectorAll('[data-frame-palette-popup]').forEach(el=>el.style.display='none')});
 const reset=document.createElement('button');reset.type='button';reset.textContent='Reset Warna';
 reset.style.cssText='margin-top:8px;padding:6px 10px;border:1px solid #d5dbe3;border-radius:7px;background:#fff;color:#475569;font-size:11px;cursor:pointer';
 reset.disabled=true;reset.style.opacity='.45';reset.style.cursor='not-allowed';
 reset.onclick=async()=>{if(!frameUrlSelect.value)return;try{const response=await fetch(frameUrlSelect.value);if(!response.ok)throw new Error('HTTP '+response.status);const svgText=await response.text();const doc=new DOMParser().parseFromString(svgText,'image/svg+xml');const metadata=[...doc.getElementsByTagNameNS('*','palette')];metadata.forEach(node=>{if(node.getAttribute('supported')!=='true')return;const id=node.getAttribute('id')||'',variable=node.getAttribute('css-variable')||'';if(!variable)return;const match=svgText.match(new RegExp(variable+'\\s*:\\s*(#[0-9a-f]{6})','i'));const input=form.elements['frame_'+id+'_color'];if(input&&match){input.value=match[1];input.dispatchEvent(new Event('change',{bubbles:true}))}})}catch(error){console.warn('Reset warna berdasarkan metadata gagal:',error.message)}};
 framePaletteRoot.parentElement.appendChild(reset);
 const framePaletteMetadataCache=new Map();
 const readFramePaletteMetadata=async url=>{
  if(!url)return [];
  if(framePaletteMetadataCache.has(url))return framePaletteMetadataCache.get(url);
  const task=(async()=>{
   const response=await fetch(url);
   if(!response.ok)throw new Error('HTTP '+response.status+' saat membaca metadata frame');
   const svgText=await response.text();
   const doc=new DOMParser().parseFromString(svgText,'image/svg+xml');
   if(doc.querySelector('parsererror'))throw new Error('Metadata SVG tidak dapat dibaca');
   return [...doc.getElementsByTagNameNS('*','palette')].map(node=>{
    const id=(node.getAttribute('id')||'').trim();
    const label=(node.getAttribute('label')||id).trim();
    const cssVariable=(node.getAttribute('css-variable')||'').trim();
    const declared=cssVariable&&new RegExp(cssVariable+'\\s*:','i').test(svgText);
    const input=form.elements['frame_'+id+'_color'];
    const defaultColor=(svgText.match(new RegExp(cssVariable+'\\s*:\\s*(#[0-9a-f]{6})','i'))||[])[1]||'';
    return {id,label,cssVariable,defaultColor,supported:node.getAttribute('supported')==='true'&&!!declared&&!!input};
   });
  })();
  framePaletteMetadataCache.set(url,task);
  try{return await task}catch(error){framePaletteMetadataCache.delete(url);throw error}
 };
 const syncFramePaletteAvailability=async()=>{
  const url=frameUrlSelect.value;
  let metadata=[];
  if(url){try{metadata=await readFramePaletteMetadata(url)}catch(error){console.warn('Metadata palet frame gagal dibaca:',error.message)}}
  const metadataById=new Map(metadata.map(item=>[item.id,item]));
  let anySupported=false;
  framePaletteOptions.forEach((slot,index)=>{
   const meta=metadataById.get(slot.key);
   const supported=!!url&&!!meta?.supported;
   slot.active=supported;anySupported=anySupported||supported;
   if(meta?.label)slot.label=meta.label;
   const wrapper=framePaletteRoot.children[index],button=wrapper&&wrapper.querySelector('button');
   if(button){button.disabled=false;button.title=url?(supported?slot.label:'Pilih warna (dukungan pewarnaan frame ini mungkin terbatas)'):'Pilih warna palet';button.setAttribute('aria-label',slot.label);button.style.cursor='pointer';button.style.opacity='1';}
   if(!supported){const popup=document.querySelectorAll('[data-frame-palette-popup]')[index];if(popup)popup.style.display='none'}
  });
  reset.disabled=!anySupported;reset.style.opacity=anySupported?'1':'.45';reset.style.cursor=anySupported?'pointer':'not-allowed';
 };
 syncFramePaletteAvailability();
 frameUrlSelect.addEventListener('change',async()=>{
  const url=frameUrlSelect.value;
  if(url){
   try{
    const metadata=await readFramePaletteMetadata(url);
    metadata.forEach((meta,index)=>{
     if(!meta.supported||!meta.defaultColor)return;
     const input=form.elements['frame_'+meta.id+'_color'];if(!input)return;
     input.value=meta.defaultColor;
     const wrapper=framePaletteRoot.children[index],button=wrapper&&wrapper.querySelector('button'),swatch=button&&button.querySelector('span');
     if(swatch)swatch.style.background=meta.defaultColor;
     const popup=document.querySelectorAll('[data-frame-palette-popup]')[index];
     if(popup){const native=popup.querySelector('input[type="color"]'),value=popup.querySelector('span');if(native)native.value=meta.defaultColor;if(value)value.textContent=meta.defaultColor.toUpperCase()}
    });
   }catch(error){console.warn('Warna default frame gagal dimuat:',error.message)}
  }
  await syncFramePaletteAvailability();
  renderCertificateDesignerPreview();
 });
const paperSizeSelect=form.elements['paper_size'];
 const orientationSelect=form.elements['orientation'];
 function filterCertificateFrameOptions(clearInvalidSelection=true){
  const paper=paperSizeSelect.value,orientation=orientationSelect.value;
  let selectedIsValid=false;
  [...frameUrlSelect.options].forEach(option=>{
   if(!option.value){option.hidden=false;return}
   const matches=option.dataset.paper===paper&&option.dataset.orientation===orientation;
   option.hidden=!matches;
   if(matches&&option.value===frameUrlSelect.value)selectedIsValid=true;
  });
  // Only clear a selected frame after the user changes page setup.
  // On initial form render, preserve the value loaded from Supabase.
  if(clearInvalidSelection&&frameUrlSelect.value&&!selectedIsValid){
   frameUrlSelect.value='';
   frameUrlSelect.dispatchEvent(new Event('change',{bubbles:true}));
  }
 }
 paperSizeSelect.addEventListener('change',()=>filterCertificateFrameOptions(true));
 orientationSelect.addEventListener('change',()=>filterCertificateFrameOptions(true));
 filterCertificateFrameOptions(false);
 // Select the six actual certificate section panels by their eyebrow labels.
 // Do not rely on :scope > .panel: browser DOM parsing of inline style blocks may wrap sections.
 const certSectionLabels=['REDAKSI','KOP SERTIFIKAT','ASET VISUAL','PENANDATANGAN','FORMAT SERTIFIKAT','PENANDATANGAN MULTI-POSISI'];
 const certPanels=[...form.querySelectorAll('.panel')].filter(panel=>{
  const label=(panel.querySelector('.eyebrow')?.textContent||'').trim().toUpperCase();
  return certSectionLabels.includes(label)&&panel.id!=='certificate-preview';
 });
 const certPanelIndex=(eyebrowText)=>certPanels.findIndex(panel=>(panel.querySelector('.eyebrow')?.textContent||'').trim().toLowerCase()===eyebrowText.toLowerCase());
 const certTabGroups={
  general:[certPanelIndex('FORMAT SERTIFIKAT')].filter(i=>i>=0),
  logos:[certPanelIndex('KOP SERTIFIKAT')].filter(i=>i>=0),
  design:[certPanelIndex('ASET VISUAL')].filter(i=>i>=0),
  body:[certPanelIndex('REDAKSI')].filter(i=>i>=0),
  signatures:[certPanelIndex('PENANDATANGAN'),certPanelIndex('PENANDATANGAN MULTI-POSISI')].filter(i=>i>=0)
 };
 const certTabButtons=[...$('certificate-designer-tabs').querySelectorAll('[data-cert-tab]')];
 const certPreview=$('certificate-preview');
 const certGrid=document.createElement('div');certGrid.style.cssText='display:grid!important;grid-template-columns:minmax(0,0.9fr) minmax(0,1.35fr);gap:16px;align-items:start;width:100%;max-width:100%;box-sizing:border-box';
 const certLeft=document.createElement('div');certLeft.style.cssText='min-width:0';
 const certRight=document.createElement('div');certRight.style.cssText='min-width:0;position:sticky;top:12px';
 const certActions=form.querySelector('.modal-actions');
 const certMessage=$('certificate-settings-message');
 certPanels.forEach(panel=>certLeft.appendChild(panel));certLeft.appendChild(certActions);certLeft.appendChild(certMessage);
 const paperEl=form.querySelector('[name="paper_size"]');const orientationEl=form.querySelector('[name="orientation"]');const paperValue=paperEl?.value||'A4';const orientationValue=orientationEl?.value||'landscape';const ratio=paperValue==='A4'?(orientationValue==='landscape'?'297 / 210':'210 / 297'):paperValue==='F4'?(orientationValue==='landscape'?'330 / 210':'210 / 330'):(orientationValue==='landscape'?'297 / 210':'210 / 297');certPreview.hidden=false;certPreview.style.cssText='display:block!important;position:relative;box-sizing:border-box;width:100%;height:auto;min-height:0;aspect-ratio:'+ratio+';margin:0;padding:3.5% 3%;text-align:center;background:#fffdf8;border:0;color:#14283f;overflow:hidden';
 certPreview.querySelector('.eyebrow').textContent='PRATINJAU SERTIFIKAT • LANGSUNG';
 certGrid.append(certLeft,certRight);const certPreviewViewport=document.createElement('div');certPreviewViewport.className='certificate-preview-viewport';certPreviewViewport.style.cssText='position:relative;width:100%;overflow:hidden;';certRight.appendChild(certPreviewViewport);certPreviewViewport.appendChild(certPreview);$('certificate-designer-tabs').after(certGrid);
 function showCertificateTab(key){
  sessionStorage.setItem('fls3n_certificate_settings_tab',key);
  const requested=certTabGroups[key]||[];
  // Tab mapping only operates on direct form sections; if mapping is empty, preserve all sections visibly.
  const valid=requested.length?requested:certPanels.map((_,index)=>index);
  certPanels.forEach((panel,index)=>{
   const show=valid.includes(index);
   panel.hidden=!show;
   panel.style.setProperty('display',show?'block':'none','important');
   panel.style.setProperty('visibility',show?'visible':'hidden','important');
   panel.style.setProperty('opacity',show?'1':'0','important');
  });
  certPreview.hidden=false;
  certPreview.style.display='block';
  certTabButtons.forEach(btn=>{const active=btn.dataset.certTab===key;btn.style.background=active?'#c7a15b':'transparent';btn.style.color=active?'#14283f':'#405267';btn.style.borderColor=active?'#c7a15b':'#d8dee5'});
  renderCertificateDesignerPreview();
 }
 certTabButtons.forEach(btn=>btn.onclick=()=>showCertificateTab(btn.dataset.certTab==='preview'?'general':btn.dataset.certTab));

 let certificatePreviewWinners=[];
 let certificatePreviewWinnerId='';
 const previewChooser=document.createElement('div');previewChooser.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;font-size:12px;color:#405267';
 previewChooser.innerHTML='<strong>Data Preview</strong><select id="certificate-preview-winner" style="max-width:65%;padding:7px;border:1px solid #d8dee5;border-radius:8px"><option value="">Contoh data</option></select>';
 certRight.appendChild(previewChooser);
 const previewWinnerSelect=previewChooser.querySelector('select');
 async function loadCertificatePreviewWinners(){
  const {data:rows,error}=await sb.from('winners').select('id,event_year_id,branch_id,school_id,rank,rank_label,student_name,school_name,status').eq('event_year_id',yearRec.id).order('rank');
  if(error){console.warn('Tidak dapat memuat data pemenang untuk preview:',error.message);certificatePreviewWinners=[];return}
  const published=(rows||[]).filter(w=>w.status==='published');
  const source=published.length?published:(rows||[]);
  const branchIds=[...new Set(source.map(w=>w.branch_id).filter(Boolean))],schoolIds=[...new Set(source.map(w=>w.school_id).filter(Boolean))];
  const [{data:branches},{data:schools}]=await Promise.all([branchIds.length?sb.from('branches').select('id,name').in('id',branchIds):Promise.resolve({data:[]}),schoolIds.length?sb.from('schools').select('id,school_name').in('id',schoolIds):Promise.resolve({data:[]})]);
  const bm=Object.fromEntries((branches||[]).map(x=>[x.id,x.name])),sm=Object.fromEntries((schools||[]).map(x=>[x.id,x.school_name]));
  certificatePreviewWinners=source.map(w=>({...w,branch_display:bm[w.branch_id]||'Cabang Lomba',school_display:w.school_name||sm[w.school_id]||'Nama Sekolah'}));
  previewWinnerSelect.innerHTML='<option value="">Contoh data</option>'+certificatePreviewWinners.map(w=>'<option value="'+esc(w.id)+'">'+esc(w.student_name+' • '+w.branch_display+' • '+(w.rank_label||('Juara '+w.rank)))+'</option>').join('');
  if(certificatePreviewWinners.length){previewWinnerSelect.value=certificatePreviewWinners[0].id;certificatePreviewWinnerId=certificatePreviewWinners[0].id}
 }
 previewWinnerSelect.onchange=()=>{certificatePreviewWinnerId=previewWinnerSelect.value;renderCertificateDesignerPreview()};
 function renderCertificateDesignerPreview(){
  // Read every control at render time so the live canvas always reflects the latest unsaved values.
  const chosen=certificatePreviewWinners.find(w=>w.id===certificatePreviewWinnerId)||null;
  const values={
   nama_peserta:chosen?.student_name||'Nama Peserta Contoh',
   nama_sekolah:chosen?.school_display||'UPT SD Negeri Wonotirto 01',
   cabang_lomba:chosen?.branch_display||'Mendongeng',
   peringkat:chosen?.rank_label||(chosen?('Juara '+chosen.rank):'Juara I'),
   nama_kegiatan:yearRec.event_name||'FLS3N SD Kecamatan Wonotirto',
   tahun:String(yearRec.year),tema:yearRec.theme||'Kreasi Seni, Inspirasi Negeri',
   nomor_sertifikat:form.elements.number_format.value.replace('{urut}','001').replace('{tahun}',String(yearRec.year)).replace('{bulan}','I')
  };
  const resolveCertificateInline=value=>String(value||'').replace(/\{\{(nama_peserta|nama_sekolah|cabang_lomba|peringkat|nama_kegiatan|tahun|tema|nomor_sertifikat)\}\}/g,(_,key)=>values[key]??'');
  const sample=form.elements.redaction.value.replace(/\{\{(nama_peserta|nama_sekolah|cabang_lomba|peringkat|nama_kegiatan|tahun|tema|nomor_sertifikat)\}\}/g,(_,key)=>values[key]??'');
  const titleText=form.elements.certificate_title.value.replace(/\{\{(nama_peserta|nama_sekolah|cabang_lomba|peringkat|nama_kegiatan|tahun|tema|nomor_sertifikat)\}\}/g,(_,key)=>values[key]??'');
  const redactionEditor=document.getElementById('certificate-redaction-editor');
  const sampleHtml=redactionEditor?redactionEditor.innerHTML.replace(/<span[^>]*class="certificate-redaction-token"[^>]*data-token="\{\{([^}]+)\}\}"[^>]*>[\s\S]*?<\/span>/g,(_,key)=>esc(values[key]??'')).replace(/\{\{(nama_peserta|nama_sekolah|cabang_lomba|peringkat|nama_kegiatan|tahun|tema|nomor_sertifikat)\}\}/g,(_,key)=>esc(values[key]??'')):esc(sample);
  const bg=form.elements.background_url.value.trim();
  const paper=form.elements.paper_size.value;const orientation=form.elements.orientation.value;const paperWidthMm=paper==='F4'?(orientation==='landscape'?330:210):(orientation==='landscape'?297:210);const paperHeightMm=paper==='F4'?(orientation==='landscape'?210:330):(orientation==='landscape'?210:297);const paperRatio=paperWidthMm+' / '+paperHeightMm;const pageWidthPx=paperWidthMm*96/25.4;const pageHeightPx=paperHeightMm*96/25.4;const viewportWidth=Math.max(1,certPreviewViewport.clientWidth||certRight.clientWidth||pageWidthPx);const previewScale=Math.min(1,viewportWidth/pageWidthPx);certPreviewViewport.style.width='100%';certPreviewViewport.style.height=(pageHeightPx*previewScale)+'px';certPreview.style.transform='scale('+previewScale+')';certPreview.style.transformOrigin='top left';certPreview.style.width=pageWidthPx+'px';certPreview.style.height=pageHeightPx+'px';const pageMargins={top:Number(form.elements.margin_top.value)||0,bottom:Number(form.elements.margin_bottom.value)||0,left:Number(form.elements.margin_left.value)||0,right:Number(form.elements.margin_right.value)||0};const marginCss='padding:'+(pageMargins.top*10)+'mm '+(pageMargins.right*10)+'mm '+(pageMargins.bottom*10)+'mm '+(pageMargins.left*10)+'mm;';certPreview.style.cssText+='display:block;position:relative;transform:scale('+previewScale+');transform-origin:top left;box-sizing:border-box;width:'+pageWidthPx+'px;height:'+pageHeightPx+'px;min-height:0;aspect-ratio:'+paperRatio+';margin:0;'+marginCss+'text-align:center;background-color:#fffdf8;'+(bg?'background-image:url('+JSON.stringify(bg)+');background-position:center;background-size:cover;background-repeat:no-repeat;':'')+'border:0;color:#14283f;overflow:hidden;overflow-wrap:anywhere';
  // Query controls explicitly (including selected radio swatches) rather than relying on form.elements collections.
  const readValue=name=>{
   const checked=form.querySelector('[name="'+name+'"]:checked');
   if(checked)return checked.value;
   const el=form.querySelector('[name="'+name+'"]');
   return el?el.value:'';
  };
  const readChecked=name=>{const el=form.querySelector('[name="'+name+'"]');return !!el&&el.checked===true};
  const styleFor=(prefix,defaultSize,defaultFont='Georgia')=>{
   const font=readValue(prefix+'_font')||defaultFont;
   const size=Math.max(1,Math.min(prefix==='title'?100:72,Number(readValue(prefix+'_size'))||defaultSize));
   const color=readValue(prefix+'_color')||'#14283f';
   const position=readValue(prefix+'_position')||'center';
   return 'font-family:'+font+',serif;font-size:'+size+'pt;font-weight:'+(readChecked(prefix+'_bold')?'700':'400')+';font-style:'+(readChecked(prefix+'_italic')?'italic':'normal')+';text-decoration:'+(readChecked(prefix+'_underline')?'underline':'none')+';text-align:'+position+';color:'+color+';margin:10px 0;line-height:'+(Number(readValue(prefix+'_line_height'))||1.25)+';overflow-wrap:anywhere';
  };
  const kopHtml=Array.from({length:5},(_,i)=>{
   const txt=form.elements['kop_text_'+i].value.trim();if(!txt)return '';
   const size=Math.max(1,Math.min(72,Number(form.elements['kop_size_'+i].value)||12));
   return '<div style="font-family:Georgia,serif;font-size:'+size+'pt;font-weight:'+(form.elements['kop_bold_'+i].checked?'700':'400')+';font-style:'+(form.elements['kop_italic_'+i].checked?'italic':'normal')+';text-decoration:'+(form.elements['kop_underline_'+i].checked?'underline':'none')+';line-height:1.15;margin:0;white-space:pre-wrap">'+esc(txt)+'</div>';
  }).join('');
  const logosHtml=[0,1,2,3].map(i=>form.elements['logo_'+i].value.trim()).filter(Boolean).map(url=>'<img src="'+esc(url)+'" style="max-width:70px;max-height:60px;object-fit:contain;margin:0 5px">').join('');
  const lineStyle=form.elements.kop_line_style.value;
  const kopLine=form.elements.kop_line_enabled.checked?'<div style="width:100%;border-top:'+Math.max(.5,Math.min(12,Number(form.elements.kop_line_width.value)||1))+'px '+lineStyle+' #14283f;margin:5px 0 10px"></div>':'';
  const signatures=['left','center','right'].map((slot,i)=>{
   const person=committees.find(x=>x.id===form.elements['signatory_'+slot].value);
   return '<div style="flex:1;min-width:0;font:12px Arial,sans-serif;text-align:center">'+['Ketua KKKS','Mengetahui','Ketua Panitia'][i]+'<br><br><br><strong>'+esc(person?.full_name||'________________')+'</strong><br>'+esc(person?.position||'')+'</div>';
  }).join('');
  certPreview.innerHTML='<div class="certificate-preview-content" style="position:relative;z-index:1;width:100%;height:100%;">' + '<div style="display:flex;justify-content:center;align-items:center;gap:8px;margin-bottom:8px">'+logosHtml+'</div>'+kopHtml+kopLine+(form.elements.kop_line_enabled.checked?'<div style="height:6pt"></div>':'<div style="height:18pt"></div>')+
   '<h2 style="'+styleFor('title',32)+';margin-bottom:'+(Number(readValue('title_after_spacing'))||0)+'pt">'+esc(titleText||'SERTIFIKAT')+'</h2>'+
   '<div style="'+styleFor('number',14)+';margin-bottom:'+(Number(readValue('number_after_spacing'))||18)+'pt">'+esc(values.nomor_sertifikat)+'</div>'+
   '<p style="'+styleFor('recipient_intro',14)+';margin-bottom:'+(Number(readValue('recipient_intro_after_spacing'))||8)+'pt">'+esc(resolveCertificateInline(form.elements.recipient_intro.value||'Diberikan kepada:'))+'</p>'+
   '<h2 style="'+styleFor('recipient',26)+';margin-bottom:'+(Number(readValue('recipient_after_spacing'))||8)+'pt">'+esc(values.nama_peserta)+'</h2>'+
   '<p style="'+styleFor('school_intro',13)+';margin:4px 0;margin-bottom:'+(Number(readValue('school_intro_after_spacing'))||4)+'pt">'+esc(resolveCertificateInline(form.elements.school_intro.value||'Asal Lembaga:'))+'</p>'+
   '<div style="font:16pt Arial,sans-serif;color:inherit;margin:2px 0 8px">'+esc(values.nama_sekolah)+'</div>'+
   '<p style="font:13pt Arial,sans-serif;color:inherit;margin:4px 0">Sebagai</p>'+
   '<div style="'+styleFor('status',22)+';margin-bottom:'+(Number(readValue('status_after_spacing'))||8)+'pt">'+esc(values.peringkat)+'</div>'+
   '<h2 style="'+styleFor('branch_intro',22)+';margin:8px 0;margin-bottom:'+(Number(readValue('branch_intro_after_spacing'))||8)+'pt">'+esc(resolveCertificateInline(form.elements.branch_intro.value||'CABANG LOMBA'))+' '+esc(values.cabang_lomba)+'</h2>'+
   '<div style="white-space:pre-wrap;line-height:1.35;text-align:inherit;font-family:Georgia,serif;font-size:12pt;color:inherit;margin:10px 0">'+sampleHtml+'</div>'+
   '<div style="display:flex;justify-content:space-between;align-items:end;margin-top:45px;gap:12px">'+signatures+'</div></div>';
  const frameUrl=form.elements.frame_url?.value||'';certPreview.querySelector('.certificate-preview-frame-overlay')?.remove();if(frameUrl){const frameImg=document.createElement('img');frameImg.className='certificate-preview-frame-overlay';frameImg.alt='Frame SVG sertifikat';frameImg.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none;z-index:0';certPreview.appendChild(frameImg);certificateFrameDataUri(frameUrl,{primary:form.elements.frame_primary_color.value,accent:form.elements.frame_accent_color.value,secondary:form.elements.frame_secondary_color.value,tertiary:form.elements.frame_tertiary_color.value,quaternary:form.elements.frame_quaternary_color.value,quinary:form.elements.frame_quinary_color.value}).then(uri=>{if(frameImg.isConnected)frameImg.src=uri}).catch(err=>console.warn('Frame SVG sertifikat tidak dapat diwarnai:',err.message))}
 }
 showCertificateTab(sessionStorage.getItem('fls3n_certificate_settings_tab')||'general');
 loadCertificatePreviewWinners().then(renderCertificateDesignerPreview);
 const titleInsertBtn=document.getElementById('certificate-title-insert-data');const titleDataMenu=document.getElementById('certificate-title-data-menu');const titleInput=form.elements.certificate_title;
 titleInsertBtn?.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();if(titleDataMenu.style.display==='block'){titleDataMenu.style.display='none';return}const rect=titleInsertBtn.getBoundingClientRect();titleDataMenu.style.position='fixed';titleDataMenu.style.left=Math.min(rect.left,window.innerWidth-205)+'px';titleDataMenu.style.top=Math.min(rect.bottom+5,window.innerHeight-330)+'px';titleDataMenu.style.display='block'});
 titleDataMenu?.querySelectorAll('[data-title-token]').forEach(item=>{item.addEventListener('mouseenter',()=>{item.style.background='#f7f4ec';item.style.color='#14283f'});item.addEventListener('mouseleave',()=>{item.style.background='transparent';item.style.color='#24364b'});item.addEventListener('click',event=>{event.preventDefault();const token=item.dataset.titleToken;const insert='{{'+token+'}}';const start=titleInput.selectionStart??titleInput.value.length;const end=titleInput.selectionEnd??start;titleInput.setRangeText(insert,start,end,'end');titleInput.dispatchEvent(new Event('input',{bubbles:true}));titleDataMenu.style.display='none';titleInput.focus()})});
 document.addEventListener('click',event=>{if(titleDataMenu&&!titleDataMenu.contains(event.target)&&event.target!==titleInsertBtn)titleDataMenu.style.display='none'});
 form.addEventListener('input',renderCertificateDesignerPreview);
 form.addEventListener('change',renderCertificateDesignerPreview);
 const titleAlignGroup=document.getElementById('certificate-title-align-group');titleAlignGroup?.addEventListener('click',event=>{const btn=event.target.closest('[data-cert-align]');if(!btn)return;const value=btn.dataset.certAlign;form.elements.title_position.value=value;titleAlignGroup.querySelectorAll('[data-cert-align]').forEach(item=>{const active=item.dataset.certAlign===value;item.setAttribute('aria-pressed',String(active));item.style.background=active?'#c7a15b':'transparent';item.style.color=active?'#14283f':'#64748b'});renderCertificateDesignerPreview();});
 const titleLineSpacingWrap=document.getElementById('certificate-title-line-spacing');const titleLineSpacingBtn=document.getElementById('certificate-title-line-spacing-btn');const titleLineSpacingMenu=document.getElementById('certificate-title-line-spacing-menu');const titleLineSpacingSelect=form.elements.title_line_height;
 titleLineSpacingBtn?.addEventListener('click',event=>{event.stopPropagation();const opening=titleLineSpacingMenu.style.display==='none';titleLineSpacingMenu.style.display=opening?'block':'none';titleLineSpacingBtn.setAttribute('aria-expanded',String(opening));});
 titleLineSpacingMenu?.addEventListener('click',event=>{const option=event.target.closest('[data-title-line-spacing]');if(!option)return;const value=option.dataset.titleLineSpacing;titleLineSpacingSelect.value=value;titleLineSpacingMenu.querySelectorAll('[data-title-line-spacing]').forEach(item=>{const active=item.dataset.titleLineSpacing===value;item.style.background=active?'#f7ecd5':'transparent';item.setAttribute('aria-checked',String(active));if(active){item.innerHTML=item.textContent.trim()+' <span style="color:#b38b3f;font-weight:700">✓</span>';}else item.textContent=item.textContent.trim();});titleLineSpacingMenu.style.display='none';titleLineSpacingBtn.setAttribute('aria-expanded','false');renderCertificateDesignerPreview();});
 document.addEventListener('click',event=>{if(titleLineSpacingWrap&&!titleLineSpacingWrap.contains(event.target)){titleLineSpacingMenu.style.display='none';titleLineSpacingBtn?.setAttribute('aria-expanded','false')}});
 const redactionDataBtn=document.getElementById('certificate-redaction-insert-data');
 const redactionDataMenu=document.getElementById('certificate-redaction-data-menu');
 redactionDataBtn?.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();const opening=redactionDataMenu.style.display!=='block';redactionDataMenu.style.display=opening?'block':'none';});
 redactionDataMenu?.querySelectorAll('[data-redaction-data-token]').forEach(item=>item.addEventListener('click',event=>{
  event.preventDefault();const token='{{'+item.dataset.redactionDataToken+'}}';const editor=document.getElementById('certificate-redaction-editor');if(!editor)return;
  editor.focus();let selection=window.getSelection();let range=selection&&selection.rangeCount?selection.getRangeAt(0):null;
  if(!range||!editor.contains(range.commonAncestorContainer)){range=document.createRange();range.selectNodeContents(editor);range.collapse(false);selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);}
  range.deleteContents();const textNode=document.createTextNode(token);range.insertNode(textNode);range.setStartAfter(textNode);range.collapse(true);selection.removeAllRanges();selection.addRange(range);
  editor.dispatchEvent(new Event('input',{bubbles:true}));redactionDataMenu.style.display='none';
 }));
 document.addEventListener('click',event=>{if(redactionDataMenu&&!redactionDataMenu.contains(event.target)&&event.target!==redactionDataBtn)redactionDataMenu.style.display='none'});
 document.querySelectorAll(".certificate-row-toggle").forEach(toggle=>{const row=toggle.getAttribute("data-row-toggle");const content=document.querySelector("[data-row-content='"+row+"']");toggle.addEventListener("click",()=>{const expanded=content&&content.style.display!=="none";if(content)content.style.display=expanded?"none":"block";toggle.setAttribute("aria-expanded",String(!expanded));toggle.textContent=expanded?"⌄":"⌃";toggle.title=(expanded?"Tampilkan":"Sembunyikan")+" Baris "+row;});});// Normalize per-row typography controls by cloning Baris 1's complete toolbar template.
 const certificateRowDefaults={number:14,recipient_intro:14,recipient:26,school_intro:13,status:22,branch_intro:22};
 const certificateRowPrefixes=['number','recipient_intro','recipient','school_intro','status','branch_intro'];
 const titleToolbarTemplate=document.getElementById('certificate-title-toolbar-controls');
 certificateRowPrefixes.forEach(prefix=>{
  const sizeField=form.elements[prefix+'_size'];
  if(!sizeField||!titleToolbarTemplate)return;
  const oldToolbar=sizeField.closest('label')?.parentElement;
  if(!oldToolbar)return;
  const toolbar=titleToolbarTemplate.cloneNode(true);
  toolbar.removeAttribute('id');
  toolbar.querySelectorAll('[id]').forEach(el=>{el.id=prefix+'-'+el.id.replace(/^certificate-title-/,'').replace(/^title-after-spacing-value$/,'after-spacing-value')});
  toolbar.querySelectorAll('[name]').forEach(el=>{
   const original=el.name;
   const suffix=original.replace(/^title_/,'');
   el.name=prefix+'_'+suffix;
   if(suffix==='font')el.value=saved[prefix+'_font']||'Georgia';
   else if(suffix==='size')el.value=String(saved[prefix+'_size']||certificateRowDefaults[prefix]);
   else if(suffix==='color'){const chosen=saved[prefix+'_color']||saved.primary_color||'#14283f';const radio=toolbar.querySelector('input[name="'+el.name+'"][value="'+chosen+'"]');if(radio)radio.checked=true;}
   else if(['bold','italic','underline'].includes(suffix))el.checked=saved[prefix+'_'+suffix]??(suffix==='bold'&&['number','recipient','status','branch_intro'].includes(prefix));
   else if(suffix==='position')el.value=saved[prefix+'_position']||'center';
   else if(suffix==='line_height')el.value=String(saved[prefix+'_line_height']||1.25);
   else if(suffix==='after_spacing')el.value=String(saved[prefix+'_after_spacing']??(prefix==='number'?18:prefix==='title'?0:8));
  });
  toolbar.querySelectorAll('[data-cert-align]').forEach(btn=>{const value=saved[prefix+'_position']||'center';const active=btn.dataset.certAlign===value;btn.setAttribute('aria-pressed',String(active));btn.style.background=active?'#c7a15b':'transparent';btn.style.color=active?'#14283f':'#64748b'});
  toolbar.querySelectorAll('[data-title-line-spacing]').forEach(btn=>{btn.dataset.rowLineSpacing=btn.dataset.titleLineSpacing;delete btn.dataset.titleLineSpacing;const active=btn.dataset.rowLineSpacing===String(saved[prefix+'_line_height']||1.25);btn.setAttribute('aria-checked',String(active));btn.style.background=active?'#f7ecd5':'transparent'});
  const output=toolbar.querySelector('[id$="after-spacing-value"]');if(output)output.value=String(saved[prefix+'_after_spacing']??(prefix==='number'?18:8));
  const range=toolbar.querySelector('input[type="range"]');if(range)range.value=String(saved[prefix+'_after_spacing']??(prefix==='number'?18:8));
  const wrap=toolbar.querySelector('[id$="line-spacing"]');if(wrap)wrap.style.position='relative';
  oldToolbar.replaceWith(toolbar);
  const alignGroup=toolbar.querySelector('[id$="align-group"]');
  alignGroup?.addEventListener('click',event=>{const btn=event.target.closest('[data-cert-align]');if(!btn)return;const value=btn.dataset.certAlign;form.elements[prefix+'_position'].value=value;alignGroup.querySelectorAll('[data-cert-align]').forEach(item=>{const active=item.dataset.certAlign===value;item.setAttribute('aria-pressed',String(active));item.style.background=active?'#c7a15b':'transparent';item.style.color=active?'#14283f':'#64748b'});renderCertificateDesignerPreview()});
  const spacingBtn=toolbar.querySelector('[id$="line-spacing-btn"]'),spacingMenu=toolbar.querySelector('[id$="line-spacing-menu"]'),spacingSelect=form.elements[prefix+'_line_height'];
  spacingBtn?.addEventListener('click',event=>{event.stopPropagation();const opening=spacingMenu.style.display==='none';spacingMenu.style.display=opening?'block':'none';spacingBtn.setAttribute('aria-expanded',String(opening))});
  spacingMenu?.addEventListener('click',event=>{const option=event.target.closest('[data-row-line-spacing]');if(!option)return;const value=option.dataset.rowLineSpacing;spacingSelect.value=value;spacingMenu.querySelectorAll('[data-row-line-spacing]').forEach(item=>{const active=item.dataset.rowLineSpacing===value;item.style.background=active?'#f7ecd5':'transparent';item.setAttribute('aria-checked',String(active));item.textContent=item.textContent.trim()+(active?' ✓':'')});spacingMenu.style.display='none';spacingBtn.setAttribute('aria-expanded','false');renderCertificateDesignerPreview()});
  const slider=form.elements[prefix+'_after_spacing'],numberOutput=toolbar.querySelector('[id$="after-spacing-value"]');
  slider?.addEventListener('input',()=>{if(numberOutput)numberOutput.value=slider.value;renderCertificateDesignerPreview()});
  numberOutput?.addEventListener('input',()=>{if(numberOutput.value==='')return;const value=Math.max(-50,Math.min(300,Number(numberOutput.value)));if(slider)slider.value=String(value);renderCertificateDesignerPreview()});
  numberOutput?.addEventListener('change',()=>{const value=Math.max(-50,Math.min(300,Number(numberOutput.value)||0));numberOutput.value=String(value);if(slider)slider.value=String(value);renderCertificateDesignerPreview()});
 });
 document.addEventListener('click',event=>{
  document.querySelectorAll('[id$="-line-spacing-menu"]').forEach(menu=>{
   const wrap=menu.parentElement;
   if(wrap&&!wrap.contains(event.target)){
    menu.style.display='none';
    wrap.querySelector('button[aria-haspopup="true"]')?.setAttribute('aria-expanded','false');
   }
  });
 });
 // Add the same insert-data affordance to editable preset text fields, keeping their row-specific token sets.
 const certificateInsertFields=[
  {name:'number_format',tokens:[['urut','Nomor Urut','{urut}'],['bulan','Bulan','{bulan}'],['tahun','Tahun','{tahun}']]},
  {name:'recipient_intro',tokens:[['nama_peserta','Nama Peserta','{{nama_peserta}}'],['nama_sekolah','Nama Sekolah','{{nama_sekolah}}'],['nama_kegiatan','Nama Kegiatan','{{nama_kegiatan}}'],['tahun','Tahun','{{tahun}}'],['tema','Tema','{{tema}}'],['nomor_sertifikat','Nomor Sertifikat','{{nomor_sertifikat}}']]},
  {name:'school_intro',tokens:[['nama_sekolah','Nama Sekolah','{{nama_sekolah}}'],['nama_kegiatan','Nama Kegiatan','{{nama_kegiatan}}'],['tahun','Tahun','{{tahun}}'],['tema','Tema','{{tema}}']]},
  {name:'branch_intro',tokens:[['cabang_lomba','Cabang Lomba','{{cabang_lomba}}'],['nama_kegiatan','Nama Kegiatan','{{nama_kegiatan}}'],['tahun','Tahun','{{tahun}}'],['tema','Tema','{{tema}}']]}
 ];
 certificateInsertFields.forEach(config=>{
  const field=form.elements[config.name];if(!field||!field.parentElement)return;
  const label=field.closest('label');if(!label)return;
  const wrap=document.createElement('div');wrap.style.cssText='display:flex;align-items:center;gap:7px;width:100%;margin-top:6px';
  field.style.marginTop='0';field.style.flex='1';field.style.minWidth='0';field.style.width='100%';
  field.parentElement.insertBefore(wrap,field);wrap.appendChild(field);
  const button=document.createElement('button');button.type='button';button.textContent='＋ Data';button.style.cssText='flex:0 0 auto;border:1px solid #c7a15b;background:#fbf7ec;color:#14283f;border-radius:7px;padding:8px 10px;font-size:11px;font-weight:600;white-space:nowrap;cursor:pointer';
  const menu=document.createElement('div');menu.setAttribute('role','menu');menu.style.cssText='display:none;position:fixed;z-index:10000;min-width:190px;max-width:260px;padding:7px;background:#fff;border:1px solid #e3d2a8;border-radius:10px;box-shadow:0 12px 30px rgba(20,40,63,.18)';
  config.tokens.forEach(([key,labelText,token])=>{const item=document.createElement('button');item.type='button';item.setAttribute('role','menuitem');item.textContent=labelText;item.style.cssText='display:block;width:100%;padding:8px 10px;text-align:left;border:0;border-radius:7px;background:transparent;color:#24364b;font-size:12px;cursor:pointer';item.addEventListener('mouseenter',()=>item.style.background='#f7f4ec');item.addEventListener('mouseleave',()=>item.style.background='transparent');item.addEventListener('click',()=>{const start=field.selectionStart??field.value.length,end=field.selectionEnd??start;field.setRangeText(token,start,end,'end');field.dispatchEvent(new Event('input',{bubbles:true}));menu.style.display='none';field.focus()});menu.appendChild(item)});
  button.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();if(menu.style.display==='block'){menu.style.display='none';return}const rect=button.getBoundingClientRect();menu.style.left=Math.min(rect.left,window.innerWidth-205)+'px';menu.style.top=Math.min(rect.bottom+5,window.innerHeight-220)+'px';menu.style.display='block'});
  wrap.appendChild(button);label.appendChild(menu);
  document.addEventListener('click',event=>{if(!menu.contains(event.target)&&event.target!==button)menu.style.display='none'});
 });
 const titleFrameToggle=document.getElementById('certificate-title-frame-toggle');const titleFrameContent=document.getElementById('certificate-title-frame-content');const titleFrameSummary=document.getElementById('certificate-title-frame-summary');const titleFrameField=form.elements.certificate_title;const updateTitleFrameSummary=()=>{if(titleFrameSummary)titleFrameSummary.textContent=(titleFrameField?.value||'SERTIFIKAT').trim()||'SERTIFIKAT'};updateTitleFrameSummary();titleFrameField?.addEventListener('input',updateTitleFrameSummary);titleFrameToggle?.addEventListener('click',()=>{const isVisible=titleFrameContent.style.display!=='none';titleFrameContent.style.display=isVisible?'none':'block';titleFrameToggle.setAttribute('aria-expanded',String(!isVisible));titleFrameToggle.textContent=isVisible?'⌄':'⌃';titleFrameToggle.title=isVisible?'Tampilkan seluruh frame Baris 1':'Sembunyikan seluruh frame Baris 1';if(titleFrameSummary)titleFrameSummary.style.display=isVisible?'inline-block':'none';}); const titleSpacingSlider=form.elements.title_after_spacing;const titleSpacingOutput=document.getElementById('title-after-spacing-value');titleSpacingSlider?.addEventListener('input',()=>{if(titleSpacingOutput)titleSpacingOutput.value=titleSpacingSlider.value});titleSpacingOutput?.addEventListener('input',()=>{const raw=titleSpacingOutput.value;if(raw==='')return;const value=Math.max(-50,Math.min(300,Number(raw)));titleSpacingSlider.value=String(value);});titleSpacingOutput?.addEventListener('change',()=>{const value=Math.max(-50,Math.min(300,Number(titleSpacingOutput.value)||0));titleSpacingOutput.value=String(value);titleSpacingSlider.value=String(value);titleSpacingOutput.dispatchEvent(new Event('input',{bubbles:true}));});
 // Interactive rich-text editor for the description: inline variable chips, formatting and live preview.
 const redactionEditor=document.getElementById('certificate-redaction-editor');
 const redactionToolbar=document.getElementById('certificate-redaction-toolbar');
 const redactionField=form.elements.redaction;
 const tokenLabels={nama_peserta:'Nama Peserta',nama_sekolah:'Nama Sekolah',cabang_lomba:'Cabang Lomba',peringkat:'Peringkat',nama_kegiatan:'Nama Kegiatan',tahun:'Tahun',tema:'Tema',nomor_sertifikat:'Nomor Sertifikat'};
 function makeRedactionToken(token){
  const key=token.replace(/^\{\{|\}\}$/g,'');
  const span=document.createElement('span');span.className='certificate-redaction-token';span.contentEditable='false';span.draggable=true;span.dataset.token=token;
  span.style.cssText='display:inline-flex;align-items:center;gap:5px;background:#e8f0fb;border:1px solid #9ab8e3;border-radius:7px;padding:2px 6px;color:#1c4d91;font-weight:600;white-space:nowrap';
  span.append(document.createTextNode('🧩 '+(tokenLabels[key]||key)+' '));
  const x=document.createElement('button');x.type='button';x.dataset.removeToken='1';x.title='Hapus variabel';x.textContent='×';x.style.cssText='border:0;background:transparent;color:#64748b;cursor:pointer;padding:0;font-size:16px';span.appendChild(x);return span;
 }
 function ensureRedactionFormatWrapper(){
  if(!redactionEditor)return null;
  let wrapper=redactionEditor.querySelector(':scope > .certificate-redaction-format');
  if(!wrapper){wrapper=document.createElement('div');wrapper.className='certificate-redaction-format';wrapper.style.cssText='font-family:Arial,sans-serif;font-size:12pt;color:#14283f;font-weight:400;font-style:normal;text-decoration:none;text-align:left;line-height:1.6;white-space:pre-wrap;';while(redactionEditor.firstChild)wrapper.appendChild(redactionEditor.firstChild);redactionEditor.appendChild(wrapper)}
  return wrapper;
 }
 function syncRedaction(){
  if(!redactionEditor)return;
  const clone=redactionEditor.cloneNode(true);clone.querySelectorAll('.certificate-redaction-token').forEach(el=>el.replaceWith(document.createTextNode(el.dataset.token||'')));
  clone.querySelectorAll('button').forEach(el=>el.remove());
  redactionField.value=clone.innerText||clone.textContent||'';
  form.dataset.redactionHtml=redactionEditor.innerHTML;
  renderCertificateDesignerPreview();
 }
 function insertRedactionToken(token){
  redactionEditor.focus();const range=window.getSelection()?.getRangeAt(0);
  if(range&&!redactionEditor.contains(range.commonAncestorContainer)){const r=document.createRange();r.selectNodeContents(redactionEditor);r.collapse(false);window.getSelection().removeAllRanges();window.getSelection().addRange(r)}
  const sel=window.getSelection();if(!sel||!sel.rangeCount)return;const r=sel.getRangeAt(0);r.deleteContents();const chip=makeRedactionToken(token);r.insertNode(chip);r.setStartAfter(chip);r.collapse(true);sel.removeAllRanges();sel.addRange(r);syncRedaction();
 }
 if(redactionEditor){
  redactionEditor.addEventListener('input',syncRedaction);
  redactionEditor.addEventListener('click',e=>{if(e.target.closest('[data-remove-token]')){e.target.closest('.certificate-redaction-token').remove();syncRedaction()}});
  redactionEditor.addEventListener('dragover',e=>{e.preventDefault();e.dataTransfer.dropEffect='copy'});
  redactionEditor.addEventListener('drop',e=>{e.preventDefault();const token=e.dataTransfer.getData('text/plain');if(!token||!token.startsWith('{{'))return;redactionEditor.focus();const range=document.caretRangeFromPoint?document.caretRangeFromPoint(e.clientX,e.clientY):null;if(range){const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range)}const movingId=e.dataTransfer.getData('application/x-certificate-token-id');if(movingId){const moving=redactionEditor.querySelector('[data-drag-id="'+movingId+'"]');const sel=window.getSelection();if(moving&&sel&&sel.rangeCount){const r=sel.getRangeAt(0);r.deleteContents();r.insertNode(moving);r.setStartAfter(moving);r.collapse(true);sel.removeAllRanges();sel.addRange(r);syncRedaction()}}else insertRedactionToken(token)});
  redactionEditor.querySelectorAll('.certificate-redaction-token').forEach((chip,index)=>{chip.dataset.dragId='redaction-chip-'+index+'-'+Date.now();chip.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',chip.dataset.token);e.dataTransfer.setData('application/x-certificate-token-id',chip.dataset.dragId);e.dataTransfer.effectAllowed='move'})});
 }
 document.querySelectorAll('#certificate-token-puzzle [data-token]').forEach(chip=>{
  chip.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',chip.dataset.token);e.dataTransfer.effectAllowed='copy'});
  chip.addEventListener('click',()=>insertRedactionToken(chip.dataset.token));
 });
 if(redactionToolbar){
  const redactionFormat=ensureRedactionFormatWrapper();
  const formatButtons=redactionToolbar.querySelectorAll('[data-redaction-cmd]');
  const refreshFormatButtons=()=>formatButtons.forEach(btn=>{const cmd=btn.dataset.redactionCmd;const active=(cmd==='bold'&&redactionFormat.style.fontWeight==='700')||(cmd==='italic'&&redactionFormat.style.fontStyle==='italic')||(cmd==='underline'&&redactionFormat.style.textDecoration.includes('underline'));btn.style.background=active?'#c7a15b':'transparent';btn.style.color=active?'#14283f':'#334155';btn.style.borderColor='transparent';btn.style.boxShadow='none'});
  formatButtons.forEach(btn=>btn.addEventListener('click',()=>{const cmd=btn.dataset.redactionCmd;if(cmd==='bold')redactionFormat.style.fontWeight=redactionFormat.style.fontWeight==='700'?'400':'700';else if(cmd==='italic')redactionFormat.style.fontStyle=redactionFormat.style.fontStyle==='italic'?'normal':'italic';else if(cmd==='underline')redactionFormat.style.textDecoration=redactionFormat.style.textDecoration.includes('underline')?'none':'underline';refreshFormatButtons();syncRedaction()}));
  redactionToolbar.querySelectorAll('[data-redaction-align]').forEach(btn=>btn.addEventListener('click',()=>{redactionFormat.style.textAlign=btn.dataset.redactionAlign;redactionToolbar.querySelectorAll('[data-redaction-align]').forEach(b=>{b.style.background='transparent';b.style.color='#64748b'});btn.style.background='#c7a15b';btn.style.color='#14283f';syncRedaction()}));
  const fontSelect=document.getElementById('redaction-font');fontSelect.value=(redactionFormat.style.fontFamily||'Arial').replace(/['\"]+/g,'').split(',')[0].trim();
  fontSelect.addEventListener('change',e=>{redactionFormat.style.fontFamily=e.target.value;syncRedaction()});
  const sizeSelect=document.getElementById('redaction-size');sizeSelect.value=String(parseFloat(redactionFormat.style.fontSize)||12);
  sizeSelect.addEventListener('change',e=>{redactionFormat.style.fontSize=e.target.value+'pt';syncRedaction()});
  const colorInput=document.getElementById('redaction-color');colorInput.value=redactionFormat.style.color||'#14283f';
  colorInput.addEventListener('input',e=>{redactionFormat.style.color=e.target.value;syncRedaction()});
  const activeAlign=redactionFormat.style.textAlign||'left';redactionToolbar.querySelectorAll('[data-redaction-align]').forEach(btn=>{btn.style.background='transparent';btn.style.color='#64748b';if(btn.dataset.redactionAlign===activeAlign){btn.style.background='#c7a15b';btn.style.color='#14283f'}});refreshFormatButtons();
 }

 // Close color palette after a swatch is chosen and update its compact color chip.
 form.querySelectorAll('details').forEach(details=>{
  details.querySelectorAll('input[type="radio"]').forEach(radio=>radio.addEventListener('change',()=>{
   const chip=details.querySelector('summary span');if(chip)chip.style.background=radio.value;
   details.open=false;
  }));
 });
 // Word-like alignment toolbar linked to existing persisted position fields.
 form.querySelectorAll('select[name$="_position"]').forEach(sel=>{
  const group=document.createElement('div');group.style.cssText='display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:0;border:0;background:transparent;vertical-align:middle';
  const icons={
   left:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 5h16M4 9h11M4 13h16M4 17h11M4 21h16"/></svg>',
   center:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 5h18M6 9h12M3 13h18M6 17h12M3 21h18"/></svg>',
   right:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 5h16M9 9h11M4 13h16M9 17h11M4 21h16"/></svg>',
   justify:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 5h16M4 9h16M4 13h16M4 17h16M4 21h16"/></svg>'
  };
  const choices=[['left','Rata kiri'],['center','Rata tengah'],['right','Rata kanan'],['justify','Rata kiri-kanan']];
  choices.forEach(([value,label])=>{const b=document.createElement('button');b.type='button';b.title=label;b.setAttribute('aria-label',label);b.innerHTML=icons[value];b.style.cssText='display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;padding:0;border:0;border-radius:6px;cursor:pointer;background:'+(sel.value===value?'#c7a15b':'transparent')+';color:'+(sel.value===value?'#14283f':'#64748b')+';transition:background .15s,color .15s';b.onclick=()=>{sel.value=value;group.querySelectorAll('button').forEach(x=>{x.style.background='transparent';x.style.color='#64748b'});b.style.background='#c7a15b';b.style.color='#14283f';sel.dispatchEvent(new Event('change',{bubbles:true}))};group.appendChild(b)});
  sel.style.display='none';sel.parentElement.insertBefore(group,sel);
 });
 // Compact Word-like toolbar: font family first, then size, swatch, alignment and B/I/U.
 form.querySelectorAll('div[style*="display:flex"][style*="align-items:center"][style*="gap:8px"]').forEach(row=>{
  const font=row.querySelector('select[name$="_font"]');
  const size=row.querySelector('input[type="number"][name$="_size"]');
  const color=row.querySelector('details');
  const position=row.querySelector('select[name$="_position"]');
  if(font&&size){row.insertBefore(font,row.firstChild);font.title='Jenis font';font.setAttribute('aria-label','Jenis font');font.style.width='105px';font.style.flex='0 0 105px';size.style.width='48px';size.style.flex='0 0 48px';}
  if(color){color.title='Warna teks';}
  if(position){position.title='Perataan teks';}
 });
 // Word-like font-size dropdown presets, retaining any custom saved size.
 form.querySelectorAll('input[type="number"][name$="_size"]').forEach(inp=>{
  const presets=[8,9,10,11,12,14,16,18,20,22,24,26,28,36,48,72];const current=String(inp.value||12);
  const select=document.createElement('select');select.name=inp.name;select.style.cssText='width:48px;min-width:0;box-sizing:border-box;padding:6px 4px;border:1px solid #d8dee5;border-radius:7px;background:#fff;font:13px Arial,sans-serif';
  const vals=presets.includes(Number(current))?presets:[...presets,Number(current)].sort((a,b)=>a-b);
  vals.forEach(v=>{const o=document.createElement('option');o.value=String(v);o.textContent=String(v);if(String(v)===current)o.selected=true;select.appendChild(o)});
  inp.replaceWith(select);
 });

 window.addEventListener('resize',()=>{certGrid.style.gridTemplateColumns=window.innerWidth<900?'minmax(0,1fr)':'minmax(320px,0.85fr) minmax(0,1.5fr)'});
 certGrid.style.gridTemplateColumns=window.innerWidth<900?'minmax(0,1fr)':'minmax(320px,0.85fr) minmax(0,1.5fr)';

 $('certificate-year-select').onchange=e=>renderCertificateSettings(e.target.value,selectedCertificateType);
 $('certificate-type-select').onchange=e=>renderCertificateSettings(yearId,e.target.value);
 const backgroundLibrary=Array.isArray(saved.backgrounds)?saved.backgrounds.slice():[];
 $('certificate-background-library').onchange=e=>{form.elements.background_url.value=e.target.value||'';};
 $('certificate-background-upload').onclick=async()=>{
  const picker=$('certificate-background-file'),status=$('certificate-background-upload-status'),btn=$('certificate-background-upload'),file=picker.files?.[0];
  if(!file){status.textContent='Pilih file background terlebih dahulu.';return}
  if(!/^image\/(png|jpeg|webp)$/.test(file.type)){status.textContent='Format yang diperbolehkan: PNG, JPG, atau WEBP.';return}
  const endpoint=window.FLS3N_CONFIG.DRIVE_UPLOAD_GAS_URL;if(!endpoint){status.textContent='URL Apps Script belum dikonfigurasi.';return}
  if(file.size>15*1024*1024){status.textContent='Ukuran file maksimal 15 MB.';return}
  btn.disabled=picker.disabled=true;btn.textContent='⏳ Mengunggah…';status.textContent='Mengunggah background ke Google Drive folder SERTIFIKAT…';
  try{
   const base64=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=()=>reject(reader.error);reader.readAsDataURL(file)});
   let iframe=$('drive-upload-frame');if(!iframe){iframe=document.createElement('iframe');iframe.id='drive-upload-frame';iframe.name='drive-upload-frame';iframe.hidden=true;document.body.appendChild(iframe)}iframe.name='drive-upload-frame';iframe.style.display='none';
   const post=document.createElement('form');post.method='POST';post.action=endpoint;post.target=iframe.name;post.enctype='application/x-www-form-urlencoded';post.style.display='none';
   const fields={action:'upload',file_name:file.name,mime_type:file.type,file_size:String(file.size),base64,year:String(yearRec.year),category:'SERTIFIKAT',folder_root:'FLS3N-Wonotirto'};
   Object.entries(fields).forEach(([n,v])=>{const input=document.createElement('input');input.type='hidden';input.name=n;input.value=v;post.appendChild(input)});document.body.appendChild(post);
   const res=await new Promise(resolve=>{const timer=setTimeout(()=>{window.removeEventListener('message',listener);resolve({error:'Waktu tunggu upload habis.'})},180000);const listener=e=>{if(e.data&&e.data.fls3nDriveUpload){clearTimeout(timer);window.removeEventListener('message',listener);resolve(e.data.fls3nDriveUpload)}};window.addEventListener('message',listener);post.submit()});post.remove();
   if(res.error||res.success===false)throw Error(res.error||'Upload gagal.');
   const item={file_name:res.file_name||file.name,url:res.url};
   const found=backgroundLibrary.findIndex(bg=>bg.url===item.url);if(found>=0)backgroundLibrary[found]=item;else backgroundLibrary.push(item);
   form.elements.background_url.value=item.url;
   $('certificate-background-library').innerHTML='<option value="">— Pilih background —</option>'+backgroundLibrary.map((bg,i)=>'<option value="'+esc(bg.url)+'" '+(bg.url===item.url?'selected':'')+'>'+esc(bg.file_name||('Background '+(i+1)))+'</option>').join('');
   status.textContent='Upload berhasil. Background dipilih. Klik Simpan Pengaturan agar masuk daftar pilihan.';
  }catch(err){status.textContent='Gagal upload: '+(err.message||String(err))}
  finally{btn.disabled=picker.disabled=false;btn.textContent='Unggah Background'}
 };
 form.elements.signatory_id.addEventListener('change',()=>{
  const person=committees.find(p=>p.id===form.elements.signatory_id.value);
  $('certificate-signatory-summary').innerHTML=person?'<strong>'+esc(person.full_name)+'</strong><br>'+esc(person.position)+(person.section?'<br>'+esc(person.section):''):'Pilih penandatangan untuk menampilkan nama dan jabatan otomatis.';
 });
 $('certificate-preview-btn').onclick=()=>{
  const sample=form.elements.redaction.value.replace(/\{\{nama_peserta\}\}/g,'Nama Peserta Contoh').replace(/\{\{nama_sekolah\}\}/g,'UPT SD Negeri Wonotirto 01').replace(/\{\{cabang_lomba\}\}/g,'Mendongeng').replace(/\{\{peringkat\}\}/g,'Juara I').replace(/\{\{nama_kegiatan\}\}/g,yearRec.event_name||'FLS3N SD Kecamatan Wonotirto').replace(/\{\{tahun\}\}/g,String(yearRec.year));
  const person=committees.find(p=>p.id===form.elements.signatory_id.value);
  $('certificate-preview-text').textContent=sample;
  $('certificate-preview-signature').innerHTML=person?esc(person.position)+'<br><br><strong>'+esc(person.full_name)+'</strong>':'Penandatangan belum dipilih';
  $('certificate-preview').hidden=false;
 };
 form.onsubmit=async e=>{
  e.preventDefault();
  const person=committees.find(p=>p.id===form.elements.signatory_id.value);
  const payload={certificate_title:form.elements.certificate_title.value.trim()||'SERTIFIKAT',certificate_subtitle:null,title_size:Number(form.elements.title_size.value)||32,title_color:form.elements.title_color.value,title_font:form.elements.title_font.value,title_position:form.elements.title_position.value||'center',title_bold:form.elements.title_bold.checked,title_italic:form.elements.title_italic.checked,title_underline:form.elements.title_underline.checked,title_line_height:Number(form.elements.title_line_height.value)||1.25,title_after_spacing:Number(form.elements.title_after_spacing.value)||0,recipient_intro:form.elements.recipient_intro.value.trim()||'Diberikan kepada:',school_intro:form.elements.school_intro.value.trim()||'Asal Lembaga:',branch_intro:form.elements.branch_intro.value.trim()||'CABANG LOMBA',recipient_intro_size:Number(form.elements.recipient_intro_size.value)||14,recipient_intro_color:form.elements.recipient_intro_color.value,recipient_intro_font:form.elements.recipient_intro_font.value,recipient_intro_bold:form.elements.recipient_intro_bold.checked,recipient_intro_italic:form.elements.recipient_intro_italic.checked,recipient_intro_underline:form.elements.recipient_intro_underline.checked,school_intro_size:Number(form.elements.school_intro_size.value)||13,school_intro_color:form.elements.school_intro_color.value,school_intro_font:form.elements.school_intro_font.value,school_intro_bold:form.elements.school_intro_bold.checked,school_intro_italic:form.elements.school_intro_italic.checked,school_intro_underline:form.elements.school_intro_underline.checked,branch_intro_size:Number(form.elements.branch_intro_size.value)||22,branch_intro_color:form.elements.branch_intro_color.value,branch_intro_font:form.elements.branch_intro_font.value,branch_intro_bold:form.elements.branch_intro_bold.checked,branch_intro_italic:form.elements.branch_intro_italic.checked,branch_intro_underline:form.elements.branch_intro_underline.checked,number_size:Number(form.elements.number_size.value)||14,number_color:form.elements.number_color.value,number_font:form.elements.number_font.value,number_position:'center',number_bold:form.elements.number_bold.checked,number_italic:form.elements.number_italic.checked,number_underline:form.elements.number_underline.checked,recipient_size:Number(form.elements.recipient_size.value)||26,recipient_color:form.elements.recipient_color.value,recipient_font:form.elements.recipient_font.value,recipient_position:'center',recipient_bold:form.elements.recipient_bold.checked,recipient_italic:form.elements.recipient_italic.checked,recipient_underline:form.elements.recipient_underline.checked,status_size:Number(form.elements.status_size.value)||22,status_color:form.elements.status_color.value,status_font:form.elements.status_font.value,status_position:'center',status_bold:form.elements.status_bold.checked,status_italic:form.elements.status_italic.checked,status_underline:form.elements.status_underline.checked,number_format:form.elements.number_format.value.trim()||'NO. {urut}/FLS3N-WNT/{bulan}/{tahun}',certificate_type:selectedCertificateType,frame_url:form.elements.frame_url.value||null,frame_primary_color:form.elements.frame_primary_color.value||'#14283f',frame_accent_color:form.elements.frame_accent_color.value||'#c7a15b',frame_secondary_color:form.elements.frame_secondary_color.value||'#6ba7c8',frame_tertiary_color:form.elements.frame_tertiary_color.value||'#0596cc',frame_quaternary_color:form.elements.frame_quaternary_color.value||'#78b20b',frame_quinary_color:form.elements.frame_quinary_color.value||'#fb8bb4',paper_size:form.elements.paper_size.value,orientation:form.elements.orientation.value,margin_top:Number(form.elements.margin_top.value)||0,margin_bottom:Number(form.elements.margin_bottom.value)||0,margin_left:Number(form.elements.margin_left.value)||0,margin_right:Number(form.elements.margin_right.value)||0,signatory_left:form.elements.signatory_left.value||null,signatory_center:form.elements.signatory_center.value||null,signatory_right:form.elements.signatory_right.value||null,background_url:form.elements.background_url.value.trim()||null,backgrounds:backgroundLibrary,logos:[0,1,2,3].map(i=>form.elements['logo_'+i].value.trim()).filter(Boolean),kop_lines:Array.from({length:5},(_,i)=>({text:form.elements['kop_text_'+i].value.trim(),size:Number(form.elements['kop_size_'+i].value)||12,bold:form.elements['kop_bold_'+i].checked,italic:form.elements['kop_italic_'+i].checked,underline:form.elements['kop_underline_'+i].checked})),kop_line_enabled:form.elements.kop_line_enabled.checked,kop_line_style:form.elements.kop_line_style.value,kop_line_width:Number(form.elements.kop_line_width.value)||1,redaction:form.elements.redaction.value.trim(),redaction_html:form.dataset.redactionHtml||document.getElementById('certificate-redaction-editor')?.innerHTML||null,signatory_id:person?.id||null,signatory_name:person?.full_name||null,signatory_position:person?.position||null,signatory_section:person?.section||null,signatory_photo_url:person?.photo_url||null,signature_url:form.elements.signature_url.value.trim()||null,stamp_url:form.elements.stamp_url.value.trim()||null};
  ['number','recipient_intro','recipient','school_intro','status','branch_intro'].forEach(prefix=>{payload[prefix+'_position']=form.elements[prefix+'_position']?.value||'center';payload[prefix+'_line_height']=Number(form.elements[prefix+'_line_height']?.value)||1.25;payload[prefix+'_after_spacing']=Number(form.elements[prefix+'_after_spacing']?.value)??(prefix==='number'?18:8)});
  showAdminLoading('Menyimpan pengaturan sertifikat…');
  try{
   let result;
   if(settingRows?.[0]?.id)result=await sb.from('site_settings').update({setting_key:(selectedCertificateType==='winner'?'certificate_settings':'certificate_settings_'+selectedCertificateType),setting_value:payload}).eq('id',settingRows[0].id);
   else result=await sb.from('site_settings').insert({event_year_id:yearId,setting_key:'certificate_settings_'+selectedCertificateType,setting_value:payload});
   if(result.error){$('certificate-settings-message').textContent='Gagal menyimpan: '+result.error.message;return}
   $('certificate-settings-message').textContent='Pengaturan sertifikat berhasil disimpan.';
   toast('Pengaturan sertifikat tersimpan.');
  }finally{hideAdminLoading()}
 };
}

/* Build a colored, self-contained SVG frame for preview and print. Cache the original SVG source per asset URL. */
const certificateFrameSvgSourceCache=new Map();
async function certificateFrameDataUri(frameUrl,colors={}){
 if(!frameUrl)return '';
 let sourcePromise=certificateFrameSvgSourceCache.get(frameUrl);
 if(!sourcePromise){sourcePromise=fetch(frameUrl).then(response=>{if(!response.ok)throw new Error('HTTP '+response.status+' saat mengambil frame SVG');return response.text()});certificateFrameSvgSourceCache.set(frameUrl,sourcePromise)}
 let svg=await sourcePromise;
 const palette={primary:colors.primary||'#14283f',accent:colors.accent||'#c7a15b',secondary:colors.secondary||'#6ba7c8',tertiary:colors.tertiary||'#0596cc',quaternary:colors.quaternary||'#78b20b',quinary:colors.quinary||'#fb8bb4'};
 Object.entries(palette).forEach(([key,color])=>{const safeColor=/^#[0-9a-f]{6}$/i.test(color)?color:'#14283f';const property='--frame-'+key;const pattern=new RegExp('('+property+'\\s*:\\s*)#[0-9a-f]{6}','i');svg=svg.replace(pattern,'$1'+safeColor)});
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
/* Generate a print-ready individual winner certificate; browser print dialog lets admin save PDF. */
async function downloadWinnerCertificate(winner){
 const yearId=winner.event_year_id||currentYear;
 const [{data:yearRec},{data:settings},{data:branch},{data:school},{data:participant},{data:committeeRows}]=await Promise.all([
  sb.from('event_years').select('year,event_name,theme').eq('id',yearId).maybeSingle(),
  sb.from('site_settings').select('setting_value').eq('event_year_id',yearId).eq('setting_key','certificate_settings').limit(1),
  sb.from('branches').select('name').eq('id',winner.branch_id).maybeSingle(),
  sb.from('schools').select('school_name').eq('id',winner.school_id).maybeSingle(),
  winner.participant_id?sb.from('participants').select('full_name').eq('id',winner.participant_id).maybeSingle():Promise.resolve({data:null}),
  sb.from('committees').select('id,full_name,position,section').eq('event_year_id',yearId)
 ]);
 const cfg=settings?.[0]?.setting_value||{};
 const person=cfg.signatory_name?{full_name:cfg.signatory_name,position:cfg.signatory_position,section:cfg.signatory_section}:null;
 const signerSlots=[['left',cfg.signatory_left,'Ketua KKKS'],['center',cfg.signatory_center,'Mengetahui'],['right',cfg.signatory_right,'Ketua KPMP']];
 const signaturesHtml=signerSlots.map(([slot,id,label])=>{const p=(committeeRows||[]).find(x=>String(x.id)===String(id));if(!p)return '<div class="sign-slot"></div>';const extra=slot==='center'?'Mengetahui,<br>':'';const sig=String(id)===String(cfg.signatory_id||'')?signature:'';const seal=String(id)===String(cfg.signatory_id||'')?stamp:'';return '<div class="sign-slot">'+extra+esc(p.position||label)+(p.section?'<br>'+esc(p.section):'')+sig+seal+'<div class="sign-name">'+esc(p.full_name)+'</div></div>'}).join('');
 if(!yearRec){toast('Data tahun kegiatan tidak ditemukan.');return}
 const fill=(s)=>String(s||'').replace(/\{\{nama_peserta\}\}/g,participant?.full_name||winner.student_name||'').replace(/\{\{nama_sekolah\}\}/g,school?.school_name||winner.school_name||'').replace(/\{\{cabang_lomba\}\}/g,branch?.name||'').replace(/\{\{peringkat\}\}/g,winner.rank_label||({'1':'Juara I','2':'Juara II','3':'Juara III','4':'Juara Harapan I','5':'Juara Harapan II','6':'Juara Harapan III'}[String(winner.rank)]||String(winner.rank||''))).replace(/\{\{nama_kegiatan\}\}/g,yearRec.event_name||'FLS3N SD Kecamatan Wonotirto').replace(/\{\{tahun\}\}/g,String(yearRec.year||''));
 const logos=(cfg.logos||[]).filter(Boolean).map(url=>'<img class="logo" src="'+esc(url)+'">').join('');
 const background=cfg.background_url?'background-image:url('+JSON.stringify(cfg.background_url)+');':'';
 const frameDataUri=cfg.frame_url?await certificateFrameDataUri(cfg.frame_url,{primary:cfg.frame_primary_color,accent:cfg.frame_accent_color,secondary:cfg.frame_secondary_color,tertiary:cfg.frame_tertiary_color,quaternary:cfg.frame_quaternary_color,quinary:cfg.frame_quinary_color}):'';const frameOverlay=frameDataUri?'<img class="frame-overlay" src="'+esc(frameDataUri)+'">':'';
 const signature=cfg.signature_url?'<img class="signature" src="'+esc(cfg.signature_url)+'">':'';
 const stamp=cfg.stamp_url?'<img class="stamp" src="'+esc(cfg.stamp_url)+'">':'';
 const rank=winner.rank_label||({'1':'Juara I','2':'Juara II','3':'Juara III','4':'Juara Harapan I','5':'Juara Harapan II','6':'Juara Harapan III'}[String(winner.rank)]||String(winner.rank||''));
 const number=(cfg.number_format||'NO. {urut}/FLS3N-WNT/{bulan}/{tahun}').replace('{urut}','001').replace('{bulan}','I').replace('{tahun}',String(yearRec.year||''));
 const redaction=fill(String(cfg.redaction||'Diberikan kepada {{nama_peserta}} dari {{nama_sekolah}} pada cabang lomba {{cabang_lomba}} dalam kegiatan {{nama_kegiatan}} Tahun {{tahun}}.').replace(/\{\{nomor_sertifikat\}\}/g,number).replace(/\{\{tema\}\}/g,yearRec.theme||''));
 const textStyle=(prefix,defaults)=>'font-family:'+(cfg[prefix+'_font']||'Georgia')+',serif;font-size:'+Math.max(1,Math.min(100,Number(cfg[prefix+'_size'])||defaults.size))+'pt;font-weight:'+(cfg[prefix+'_bold']!==false?'700':'400')+';font-style:'+(cfg[prefix+'_italic']?'italic':'normal')+';text-decoration:'+(cfg[prefix+'_underline']?'underline':'none')+';text-align:'+(cfg[prefix+'_position']||'center')+';color:'+(cfg[prefix+'_color']||'#14283f')+';line-height:'+(Number(cfg[prefix+'_line_height'])||(prefix==='title'?1.25:1.25))+';';
 const win=window.open('','_blank');
 if(!win){toast('Popup diblokir browser. Izinkan popup untuk mengunduh sertifikat.');return}
 win.document.write('<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Sertifikat FLS3N</title><style>@page{size:A4 landscape;margin:0}*{box-sizing:border-box}.frame-overlay{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none;z-index:0}.certificate>*:not(.frame-overlay){position:relative;z-index:1}.certificate>.signatures{position:absolute;z-index:1}body{margin:0;font-family:Arial,sans-serif;color:#14283f}.certificate{width:297mm;height:210mm;padding:15mm 18mm;position:relative;background:#f5f3ed '+background+' center/cover no-repeat;border:0;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center}.logos{display:flex;align-items:center;justify-content:center;gap:12mm;margin-bottom:8mm}.logo{max-width:28mm;max-height:28mm;object-fit:contain}.title{font-size:30pt;letter-spacing:2px;color:#14283f;margin:0 0 6mm}.intro{font-size:14pt}.recipient{font-size:26pt;font-weight:bold;margin:5mm 0;color:#14283f}.school-intro,.status-intro{font-size:13pt;margin:2mm 0}.school-name{font-size:16pt;margin:1mm 0 3mm}.branch-title{font-size:22pt;font-weight:bold;margin:3mm 0}.bodycopy{font-size:14pt;line-height:1.5;max-width:240mm}.signatures{position:absolute;left:15mm;right:15mm;bottom:12mm;display:flex;justify-content:space-between;align-items:flex-end;gap:8mm}.sign-slot{flex:1;min-width:0;text-align:center;font-size:11pt;line-height:1.35}.signature{display:block;max-width:35mm;max-height:18mm;object-fit:contain;margin:1mm auto}.stamp{display:block;max-width:22mm;max-height:22mm;object-fit:contain;margin:0 auto}.sign-name{font-weight:bold;text-decoration:underline;margin-top:2mm}.print{position:fixed;top:10px;right:10px;padding:10px 16px;background:#14283f;color:white;border:0;border-radius:6px;cursor:pointer}@media print{.print{display:none}}</style></head><body><button class="print" onclick="window.print()">Cetak / Simpan PDF</button><section class="certificate">'+frameOverlay+'<div class="logos">'+logos+'</div><h1 class="title" style="' + textStyle('title',{size:32}) + ';margin-bottom:'+(Number(cfg.title_after_spacing)||0)+'pt">' + esc(cfg.certificate_title||'SERTIFIKAT') + '</h1><p class="intro" style="' + textStyle('recipient_intro',{size:14}) + ';margin-bottom:'+(Number(cfg.recipient_intro_after_spacing)||8)+'pt">' + esc(fill(String(cfg.recipient_intro||'Diberikan kepada:').replace(/\{\{nomor_sertifikat\}\}/g,number).replace(/\{\{tema\}\}/g,yearRec.theme||''))) + '</p><div class="recipient" style="' + textStyle('recipient',{size:26}) + ';margin-bottom:'+(Number(cfg.recipient_after_spacing)||8)+'pt">' + esc(participant?.full_name||winner.student_name||'') + '</div><p class="school-intro" style="' + textStyle('school_intro',{size:13}) + ';margin-bottom:'+(Number(cfg.school_intro_after_spacing)||4)+'pt">' + esc(fill(String(cfg.school_intro||'Asal Lembaga:').replace(/\{\{nomor_sertifikat\}\}/g,number).replace(/\{\{tema\}\}/g,yearRec.theme||''))) + '</p><div class="school-name">' + esc(school?.school_name||winner.school_name||'') + '</div><div class="number" style="' + textStyle('number',{size:14}) + ';margin-bottom:'+(Number(cfg.number_after_spacing)||18)+'pt">' + esc(number) + '</div><p class="status-intro">Sebagai</p><div class="status" style="' + textStyle('status',{size:22}) + ';margin-bottom:'+(Number(cfg.status_after_spacing)||8)+'pt">' + esc(rank) + '</div><h2 class="branch-title" style="' + textStyle('branch_intro',{size:22}) + ';margin-bottom:'+(Number(cfg.branch_intro_after_spacing)||8)+'pt">' + esc(fill(String(cfg.branch_intro||'CABANG LOMBA').replace(/\{\{nomor_sertifikat\}\}/g,number).replace(/\{\{tema\}\}/g,yearRec.theme||''))) + ' ' + esc(branch?.name||'') + '</h2><div class="bodycopy">' + esc(redaction) + '</div><div class="signatures">'+signaturesHtml+'</div></section><script>window.onload=()=>setTimeout(()=>window.print(),500)<\/script></body></html>');
 win.document.close();
}
