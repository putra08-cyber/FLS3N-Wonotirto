const client=window.supabase.createClient(window.FLS3N_CONFIG.SUPABASE_URL,window.FLS3N_CONFIG.SUPABASE_PUBLISHABLE_KEY);
const tbody=document.getElementById('registrations-table'),msg=document.getElementById('list-message');
const search=document.getElementById('registration-search'),branchFilter=document.getElementById('branch-filter'),sortSelect=document.getElementById('registration-sort'),resultCount=document.getElementById('filter-result-count');
const esc=s=>String(s??'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const statusText=s=>({submitted:'Terdaftar',verified:'Terdaftar',accepted:'Terdaftar',revision:'Perlu Perbaikan',rejected:'Tidak Diterima'})[s]||'Terdaftar';
let allRows=[];
const render=()=>{
 const q=(search.value||'').trim().toLocaleLowerCase('id-ID'),branch=branchFilter.value,sort=sortSelect.value;
 let rows=allRows.filter(r=>(branch==='all'||r.branch_name===branch)&&String(r.school_name||'').toLocaleLowerCase('id-ID').includes(q));
 const coll=new Intl.Collator('id',{sensitivity:'base',numeric:true});
 rows.sort((a,b)=>{
  switch(sort){
   case 'school-desc':return coll.compare(b.school_name||'',a.school_name||'');
   case 'branch-asc':return coll.compare(a.branch_name||'',b.branch_name||'');
   case 'branch-desc':return coll.compare(b.branch_name||'',a.branch_name||'');
   case 'date-desc':return new Date(b.submitted_at||0)-new Date(a.submitted_at||0);
   case 'date-asc':return new Date(a.submitted_at||0)-new Date(b.submitted_at||0);
   case 'count-desc':return Number(b.participant_count||0)-Number(a.participant_count||0);
   case 'count-asc':return Number(a.participant_count||0)-Number(b.participant_count||0);
   case 'status-asc':return coll.compare(statusText(a.status),statusText(b.status));
   default:return coll.compare(a.school_name||'',b.school_name||'');
  }
 });
 resultCount.textContent='Menampilkan '+rows.length+' dari '+allRows.length+' pendaftaran.';
 if(!rows.length){tbody.innerHTML='<tr><td colspan="6">Tidak ada data yang sesuai dengan filter atau pencarian.</td></tr>';return;}
 tbody.innerHTML=rows.map((r,i)=>'<tr><td>'+ (i+1)+'</td><td><strong>'+esc(r.school_name)+'</strong></td><td>'+esc(r.branch_name)+'</td><td>'+esc(r.participant_count??0)+'</td><td>'+esc(r.submitted_at?new Date(r.submitted_at).toLocaleDateString('id-ID',{day:'2-digit',month:'long',year:'numeric'}):'—')+'</td><td><span class="status-pill">'+esc(statusText(r.status))+'</span></td><td><button type="button" class="detail-trigger" data-registration-id="'+esc(r.id)+'">Lihat Detail</button></td></tr>').join('')
};
[search,branchFilter,sortSelect].forEach(el=>el.addEventListener('input',render));
const detailModal=document.getElementById('detail-modal'),detailForm=document.getElementById('detail-form'),detailCode=document.getElementById('detail-code'),detailFeedback=document.getElementById('detail-feedback'),detailContent=document.getElementById('detail-content'),detailSubmit=document.getElementById('detail-submit');
let activeRegistrationId='';
const closeDetail=()=>{detailModal.hidden=true;detailCode.value='';detailFeedback.textContent='';detailContent.hidden=true;detailContent.innerHTML='';activeRegistrationId='';};
tbody.addEventListener('click',e=>{const btn=e.target.closest('.detail-trigger');if(!btn)return;activeRegistrationId=btn.dataset.registrationId;detailModal.hidden=false;detailCode.focus();});
document.getElementById('detail-close').addEventListener('click',closeDetail);
detailModal.addEventListener('click',e=>{if(e.target===detailModal)closeDetail();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!detailModal.hidden)closeDetail();});
detailForm.addEventListener('submit',async e=>{
 e.preventDefault();const code=detailCode.value.trim();
 detailFeedback.textContent='Memverifikasi kode dan memuat data…';detailFeedback.className='detail-feedback';detailContent.hidden=true;detailSubmit.disabled=true;
 try{
  const {data,error}=await client.functions.invoke('public-registration-detail',{body:{registration_id:activeRegistrationId,registration_code:code}});
  if(error||!data||data.success!==true)throw new Error(data?.message||'Kode Pendaftaran tidak valid. Pastikan kode yang dimasukkan sudah benar.');
  const d=data.detail;detailFeedback.textContent=d.school_name+' • '+d.branch_name+' • Status: '+statusText(d.status);detailFeedback.className='detail-feedback detail-success';
  const people=d.participants||[];
  detailContent.innerHTML='<h3>Data Peserta ('+people.length+')</h3><div class="detail-table-wrap"><table><thead><tr><th>No.</th><th>Nama Peserta</th><th>Kelas</th><th>Guru Pendamping</th></tr></thead><tbody>'+people.map((p,i)=>'<tr><td>'+(i+1)+'</td><td><strong>'+esc(p.full_name)+'</strong></td><td>'+esc(p.class_level)+'</td><td>'+esc(p.companion_name)+'</td></tr>').join('')+'</tbody></table></div>';
  detailContent.hidden=false;
 }catch(err){detailFeedback.textContent=err.message||'Kode Pendaftaran tidak valid. Pastikan kode yang dimasukkan sudah benar.';detailFeedback.className='detail-feedback detail-error';}
 finally{detailSubmit.disabled=false;}
});
(async()=>{
try{
 const {data,error}=await client.functions.invoke('public-registration-list',{method:'GET'});
 if(error)throw error;
 if(!data||data.success!==true)throw new Error(data?.message||'Endpoint belum tersedia.');
 allRows=data.rows||[];
 document.getElementById('total-registration').textContent=allRows.length;
 document.getElementById('total-schools').textContent=new Set(allRows.map(r=>r.school_name).filter(Boolean)).size;
 if(!allRows.length){tbody.innerHTML='<tr><td colspan="6">Belum ada pendaftaran yang masuk.</td></tr>';resultCount.textContent='Belum ada data pendaftaran.';return;}
 render();
}catch(e){console.error(e);tbody.innerHTML='<tr><td colspan="6">Data pendaftar belum dapat dimuat. Silakan coba kembali nanti.</td></tr>';msg.textContent='Data ringkasan belum dapat dimuat. Admin dapat memeriksa log Edge Function public-registration-list.'}
})();