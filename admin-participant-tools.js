/* FLS3N admin participant tools — isolated enhancement for the Peserta module */
(() => {
  const cfg=window.FLS3N_CONFIG;
  if(!cfg?.SUPABASE_URL||!cfg?.SUPABASE_PUBLISHABLE_KEY)return;
  const client=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_PUBLISHABLE_KEY);
  const $=id=>document.getElementById(id);
  let yearRows=[],rows=[],activeYear=null;
  const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const nav=document.querySelector('[data-module="participants"]');
  if(!nav)return;

  document.addEventListener('click',async e=>{
    if(!e.target.closest('[data-module="participants"]'))return;
    e.preventDefault();e.stopImmediatePropagation();
    await render();
  },true);

  async function render(){
    const {data:years,error}=await client.from('event_years').select('id,year,event_name').order('year',{ascending:false});
    if(error){$('admin-content').innerHTML='<div class="panel error-box">Gagal memuat tahun kegiatan: '+esc(error.message)+'</div>';return}
    yearRows=years||[];
    if(!activeYear)activeYear=yearRows.find(y=>y.year===2027)?.id||yearRows[0]?.id||null;
    const selected=yearRows.find(y=>y.id===activeYear)||yearRows[0];
    if(!selected){$('admin-content').innerHTML='<div class="panel">Belum ada tahun kegiatan. Tambahkan melalui menu Tahun Kegiatan.</div>';return}
    activeYear=selected.id;
    $('admin-content').innerHTML=`
      <div class="workspace-heading"><div><span class="eyebrow">PENGELOLAAN DATA</span><h2>Peserta</h2><p>Kelola data peserta berdasarkan tahun kegiatan.</p></div></div>
      <div class="participant-tools-panel panel">
        <div class="participant-tools-row">
          <label>Tahun Kegiatan<select id="pt-year">${yearRows.map(y=>'<option value="'+esc(y.id)+'" '+(y.id===activeYear?'selected':'')+'>'+esc(y.year+' — '+y.event_name)+'</option>').join('')}</select></label>
          <label>Pencarian<input id="pt-search" type="search" placeholder="Nama, nomor pendaftaran, sekolah…"></label>
          <label>Sekolah<select id="pt-school"><option value="">Semua Sekolah</option></select></label>
          <label>Cabang Lomba<select id="pt-branch"><option value="">Semua Cabang</option></select></label>
          <div class="participant-actions">
            <button class="btn outline" id="pt-csv">Unduh Excel (.xlsx)</button>
            <button class="btn outline" id="pt-print">Cetak / PDF</button>
            <button class="btn danger" id="pt-reset">Reset Peserta</button>
          </div>
        </div>
        <div class="participant-stats" id="pt-stats"></div>
      </div>
      <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Nomor Pendaftaran</th><th>Nama Peserta</th><th>Kelas</th><th>Sekolah</th><th>Cabang</th><th>Jenis Kelamin</th></tr></thead><tbody id="pt-rows"><tr><td colspan="6">Memuat data…</td></tr></tbody></table></div>`;
    $('pt-year').onchange=async e=>{activeYear=e.target.value;await render()};
    $('pt-search').oninput=applyFilters;$('pt-school').onchange=applyFilters;$('pt-branch').onchange=applyFilters;
    $('pt-csv').onclick=downloadCsv;$('pt-print').onclick=printGrouped;$('pt-reset').onclick=resetYear;
    await loadRows();
  }
  async function loadRows(){
    const {data:participants,error}=await client.from('participants').select('id,event_year_id,registration_id,school_id,branch_id,full_name,class_level,gender,student_number').eq('event_year_id',activeYear).order('full_name');
    if(error){$('pt-rows').innerHTML='<tr><td colspan="6">Tidak dapat memuat: '+esc(error.message)+'</td></tr>';return}
    rows=participants||[];
    const ids=(key)=>[...new Set(rows.map(r=>r[key]).filter(Boolean))];
    const [schools,branches,regs]=await Promise.all([
      ids('school_id').length?client.from('schools').select('id,school_name').in('id',ids('school_id')):Promise.resolve({data:[]}),
      ids('branch_id').length?client.from('branches').select('id,name').in('id',ids('branch_id')):Promise.resolve({data:[]}),
      ids('registration_id').length?client.from('registrations').select('id,registration_number').in('id',ids('registration_id')):Promise.resolve({data:[]})
    ]);
    const map=(data,key,value)=>Object.fromEntries((data||[]).map(x=>[x[key],x[value]]));
    rows.forEach(r=>{r._school=map(schools.data,'id','school_name')[r.school_id]||'—';r._branch=map(branches.data,'id','name')[r.branch_id]||'—';r._reg=map(regs.data,'id','registration_number')[r.registration_id]||'—'});
    const fill=(id,key)=>{const select=$(id),current=select.value;const vals=[...new Set(rows.map(r=>r[key]).filter(x=>x&&x!=='—'))].sort();select.innerHTML='<option value="">Semua</option>'+vals.map(v=>'<option>'+esc(v)+'</option>').join('');select.value=vals.includes(current)?current:''};
    fill('pt-school','_school');fill('pt-branch','_branch');applyFilters();
  }
  function filtered(){const q=$('pt-search').value.toLowerCase(),school=$('pt-school').value,branch=$('pt-branch').value;return rows.filter(r=>(!q||[r.full_name,r._reg,r._school,r._branch,r.student_number].some(v=>String(v||'').toLowerCase().includes(q)))&&(!school||r._school===school)&&(!branch||r._branch===branch))}
  function applyFilters(){const data=filtered();$('pt-rows').innerHTML=data.length?data.map(r=>'<tr><td><strong>'+esc(r._reg)+'</strong></td><td>'+esc(r.full_name)+'</td><td>'+esc(r.class_level)+'</td><td>'+esc(r._school)+'</td><td>'+esc(r._branch)+'</td><td>'+esc(r.gender)+'</td></tr>').join(''):'<tr><td colspan="6">Tidak ada data sesuai filter.</td></tr>';$('pt-stats').innerHTML='<span>Total peserta: <strong>'+rows.length+'</strong></span><span>Ditampilkan: <strong>'+data.length+'</strong></span><span>Sekolah: <strong>'+new Set(data.map(r=>r._school)).size+'</strong></span><span>Cabang: <strong>'+new Set(data.map(r=>r._branch)).size+'</strong></span>'}
  function downloadCsv(){
    if(!window.XLSX){alert('Pustaka Excel belum termuat. Silakan muat ulang halaman.');return}
    const data=filtered();
    const includeStudentNumber=data.some(r=>String(r.student_number||'').trim()!=='');
    const headers=['Nomor Pendaftaran','Nama Peserta','Kelas','Sekolah','Cabang','Jenis Kelamin',...(includeStudentNumber?['NISN/NIS']:[])];
    const year=yearRows.find(y=>y.id===activeYear)?.year||'';
    const book=window.XLSX.utils.book_new();
    const widths=[{wch:24},{wch:28},{wch:10},{wch:30},{wch:20},{wch:16},...(includeStudentNumber?[{wch:18}]:[])];
    const makeSheet=(items)=>{const sh=window.XLSX.utils.aoa_to_sheet([headers,...items.map(r=>[r._reg,r.full_name,r.class_level,r._school,r._branch,r.gender,...(includeStudentNumber?[r.student_number]:[])])]);sh['!cols']=widths;return sh};
    window.XLSX.utils.book_append_sheet(book,makeSheet(data),'Semua');
    const branches=[...new Set(data.map(r=>r._branch).filter(v=>v&&v!=='—'))].sort((a,b)=>a.localeCompare(b,'id'));
    branches.forEach(branch=>{let name=branch.replace(/[\\\\/?*:[\\]]/g,' ').trim().slice(0,31)||'Cabang';let base=name,n=2;while(book.SheetNames.includes(name)){name=(base.slice(0,27)+' '+n++).slice(0,31)}window.XLSX.utils.book_append_sheet(book,makeSheet(data.filter(r=>r._branch===branch)),name)});
    window.XLSX.writeFile(book,'Peserta-FLS3N-'+year+'.xlsx')
  }
  function printGrouped(){
    const data=filtered();if(!data.length){alert('Tidak ada data untuk dicetak.');return}
    const year=yearRows.find(y=>y.id===activeYear)?.year||'';
    const branches=[...new Set(data.map(r=>r._branch))].sort((a,b)=>a.localeCompare(b,'id'));
    const includeStudentNumber=data.some(r=>String(r.student_number||'').trim()!=='');
    const headers=['Nomor Pendaftaran','Nama Peserta','Kelas','Sekolah','Cabang','Jenis Kelamin',...(includeStudentNumber?['NISN/NIS']:[])];
    const rowsHtml=(items)=>items.map(r=>'<tr>'+[r._reg,r.full_name,r.class_level,r._school,r._branch,r.gender,...(includeStudentNumber?[r.student_number]:[])].map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('');
    const pages=branches.map((branch,i)=>'<section class="branch-page '+(i?'new-page':'')+'"><h2>'+esc(branch)+'</h2><p class="meta">FLS3N SD Kecamatan Wonotirto Tahun '+esc(year)+' · '+itemsCount(data,branch)+' peserta</p><table><thead><tr>'+headers.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+rowsHtml(data.filter(r=>r._branch===branch))+'</tbody></table></section>').join('');
    const win=window.open('','_blank');if(!win){alert('Pop-up diblokir. Izinkan pop-up untuk mencetak.');return}
    win.document.write('<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Daftar Peserta FLS3N '+esc(year)+'</title><style>@page{size:A4 landscape;margin:12mm}body{font:10pt Arial,sans-serif;color:#222}h1{text-align:center;font-size:16pt;margin:0 0 5mm}h2{font-size:13pt;margin:0 0 2mm}p.meta{margin:0 0 4mm;font-size:9pt}.branch-page{page-break-after:always;break-after:page}.branch-page:last-child{page-break-after:auto;break-after:auto}table{border-collapse:collapse;width:100%;table-layout:auto}th,td{border:1px solid #777;padding:5px 6px;text-align:left;vertical-align:top}th{background:#eee;font-weight:bold}tr{break-inside:avoid}thead{display:table-header-group}@media screen{body{padding:12mm}.branch-page{margin-bottom:15mm;border-bottom:1px dashed #aaa}}</style></head><body><h1>DAFTAR PESERTA FLS3N SD KECAMATAN WONOTIRTO TAHUN '+esc(year)+'</h1>'+pages+'</body></html>');
    win.document.close();win.focus();setTimeout(()=>win.print(),400)
  }
  function itemsCount(data,branch){return data.filter(r=>r._branch===branch).length}
  async function resetYear(){const year=yearRows.find(y=>y.id===activeYear)?.year;if(!year)return;const count=rows.length;if(!confirm('Reset seluruh pendaftaran dan peserta tahun '+year+'?\n\nData tahun lain tidak akan terpengaruh. Data yang dihapus tidak dapat dipulihkan.'))return;const phrase='RESET FLS3N '+year;if(prompt('Konfirmasi lanjutan: ketik persis '+phrase)!==phrase){alert('Frasa konfirmasi tidak sesuai. Reset dibatalkan.');return}const {data,error}=await client.rpc('admin_reset_participants_for_year',{p_event_year_id:activeYear});if(error){alert('Reset gagal: '+error.message);return}alert('Reset berhasil untuk tahun '+year+'.\nPendaftaran dihapus: '+data.registrations_deleted+'\nPeserta dihapus: '+data.participants_deleted);await loadRows()}
})();
