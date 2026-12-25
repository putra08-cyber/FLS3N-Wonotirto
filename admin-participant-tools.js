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

  function setParticipantsNavActive(){
    document.querySelectorAll('.admin-nav').forEach(button=>{
      button.classList.toggle('active',button.dataset.module==='participants');
    });
  }

  document.addEventListener('click',async e=>{
    if(!e.target.closest('[data-module="participants"]'))return;
    e.preventDefault();e.stopImmediatePropagation();
    setParticipantsNavActive();
    await render();
  },true);

  async function render(){
    setParticipantsNavActive();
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
            <button class="btn outline" id="pt-print">Unduh PDF</button>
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
    const headers=['Nomor Pendaftaran','Nama Peserta','Kelas','Sekolah','Cabang','Jenis Kelamin'];
    const year=yearRows.find(y=>y.id===activeYear)?.year||'';
    const book=window.XLSX.utils.book_new();
    const widths=[{wch:24},{wch:28},{wch:10},{wch:30},{wch:20},{wch:16}];
    const makeSheet=(items)=>{const sh=window.XLSX.utils.aoa_to_sheet([headers,...items.map(r=>[r._reg,r.full_name,r.class_level,r._school,r._branch,r.gender])]);sh['!cols']=widths;return sh};
    const selectedBranch=$('pt-branch').value;
    const selectedSchool=$('pt-school').value;
    const searchText=$('pt-search').value.trim();
    const hasAnyFilter=Boolean(selectedBranch||selectedSchool||searchText);
    const branches=[...new Set(data.map(r=>r._branch).filter(v=>v&&v!=='—'))].sort((a,b)=>a.localeCompare(b,'id'));
    const addBranchSheet=(branch,items)=>{
      let name=branch.replace(/[\\\\/?*:[\\]]/g,' ').trim().slice(0,31)||'Cabang';
      let base=name,n=2;
      while(book.SheetNames.includes(name)){name=(base.slice(0,27)+' '+n++).slice(0,31)}
      window.XLSX.utils.book_append_sheet(book,makeSheet(items),name);
    };
    if(!hasAnyFilter){
      window.XLSX.utils.book_append_sheet(book,makeSheet(data),'Semua');
      branches.forEach(branch=>addBranchSheet(branch,data.filter(r=>r._branch===branch)));
    }else if(selectedBranch){
      addBranchSheet(selectedBranch,data);
    }else if(branches.length){
      branches.forEach(branch=>addBranchSheet(branch,data.filter(r=>r._branch===branch)));
    }else{
      window.XLSX.utils.book_append_sheet(book,makeSheet(data),'Hasil Filter');
    }
    window.XLSX.writeFile(book,'Peserta-FLS3N-'+year+'.xlsx')
  }
  function printGrouped(){
    const data=filtered();if(!data.length){alert('Tidak ada data untuk diunduh.');return}
    const JsPDF=window.jspdf?.jsPDF;
    if(!JsPDF||!JsPDF.API.autoTable){alert('Pustaka PDF belum termuat. Silakan muat ulang halaman.');return}
    const year=yearRows.find(y=>y.id===activeYear)?.year||'';
    const branches=[...new Set(data.map(r=>r._branch))].sort((a,b)=>a.localeCompare(b,'id'));
    const headers=['Nomor Pendaftaran','Nama Peserta','Kelas','Sekolah','Cabang','Jenis Kelamin'];
    const doc=new JsPDF({orientation:'landscape',unit:'mm',format:'a4'});
    branches.forEach((branch,i)=>{
      if(i>0)doc.addPage('a4','landscape');
      doc.setFont('helvetica','bold');doc.setFontSize(15);
      doc.text('DAFTAR PESERTA FLS3N SD KECAMATAN WONOTIRTO TAHUN '+year,148.5,14,{align:'center'});
      doc.setFontSize(12);doc.text(branch,14,23);
      doc.setFont('helvetica','normal');doc.setFontSize(9);
      doc.text('FLS3N SD Kecamatan Wonotirto Tahun '+year+' · '+itemsCount(data,branch)+' peserta',14,28);
      doc.autoTable({
        startY:32,
        head:[headers],
        body:data.filter(r=>r._branch===branch).map(r=>[r._reg,r.full_name,r.class_level,r._school,r._branch,r.gender]),
        theme:'grid',
        styles:{font:'helvetica',fontSize:8,cellPadding:2,overflow:'linebreak',valign:'middle'},
        headStyles:{fillColor:[238,238,238],textColor:[34,34,34],fontStyle:'bold'},
        margin:{left:14,right:14,bottom:12},
        rowPageBreak:'avoid'
      });
    });
    doc.save('Peserta-FLS3N-'+year+'.pdf');
  }
  function itemsCount(data,branch){return data.filter(r=>r._branch===branch).length}
  async function resetYear(){const year=yearRows.find(y=>y.id===activeYear)?.year;if(!year)return;const count=rows.length;if(!confirm('Reset seluruh pendaftaran dan peserta tahun '+year+'?\n\nData tahun lain tidak akan terpengaruh. Data yang dihapus tidak dapat dipulihkan.'))return;const phrase='RESET FLS3N '+year;if(prompt('Konfirmasi lanjutan: ketik persis '+phrase)!==phrase){alert('Frasa konfirmasi tidak sesuai. Reset dibatalkan.');return}const {data,error}=await client.rpc('admin_reset_participants_for_year',{p_event_year_id:activeYear});if(error){alert('Reset gagal: '+error.message);return}alert('Reset berhasil untuk tahun '+year+'.\nPendaftaran dihapus: '+data.registrations_deleted+'\nPeserta dihapus: '+data.participants_deleted);await loadRows()}
})();
