const client=window.supabase.createClient(window.FLS3N_CONFIG.SUPABASE_URL,window.FLS3N_CONFIG.SUPABASE_PUBLISHABLE_KEY);
const tbody=document.getElementById('registrations-table'),msg=document.getElementById('list-message');
const esc=s=>String(s??'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const statusText=s=>({submitted:'Terdaftar',verified:'Terdaftar',accepted:'Terdaftar',revision:'Perlu Perbaikan',rejected:'Tidak Diterima'})[s]||'Terdaftar';
(async()=>{
try{
 const {data:year,error:yearErr}=await client.from('event_years').select('id').eq('year',2027).order('created_at',{ascending:false}).limit(1).maybeSingle();
 if(yearErr||!year)throw new Error('Tahun kegiatan belum ditemukan.');
 const {data,error}=await client.from('registrations').select('id,submitted_at,status,schools(school_name),branches(name)').eq('event_year_id',year.id).not('status','in','(rejected)').order('submitted_at',{ascending:false});
 if(error)throw error;
 const rows=data||[];
 document.getElementById('total-registration').textContent=rows.length;
 document.getElementById('total-schools').textContent=new Set(rows.map(r=>r.schools?.school_name).filter(Boolean)).size;
 if(!rows.length){tbody.innerHTML='<tr><td colspan="5">Belum ada pendaftaran yang masuk.</td></tr>';return;}
 tbody.innerHTML=rows.map((r,i)=>'<tr><td>'+ (i+1)+'</td><td><strong>'+esc(r.schools?.school_name)+'</strong></td><td>'+esc(r.branches?.name)+'</td><td>'+esc(r.submitted_at?new Date(r.submitted_at).toLocaleDateString('id-ID',{day:'2-digit',month:'long',year:'numeric'}):'—')+'</td><td><span class="status-pill">'+esc(statusText(r.status))+'</span></td></tr>').join('');
}catch(e){console.error(e);tbody.innerHTML='<tr><td colspan="5">Data pendaftar belum dapat dimuat. Pastikan akses baca publik Supabase untuk ringkasan pendaftaran telah diatur.</td></tr>';msg.textContent='Jika pendaftaran sudah aktif, admin perlu menyiapkan policy RLS agar ringkasan yang aman dapat dibaca publik.'}
})();