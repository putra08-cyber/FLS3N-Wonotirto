const sb=window.supabase.createClient(window.FLS3N_CONFIG.SUPABASE_URL,window.FLS3N_CONFIG.SUPABASE_PUBLISHABLE_KEY);
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dateFmt=d=>d?new Date(String(d).slice(0,10)+'T00:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}):'Tanggal menyusul';
const timeFmt=t=>t?String(t).slice(0,5):'';
// Ubah URL berbagi Google Drive menjadi URL thumbnail yang dapat dipakai pada elemen <img>.
function galleryImageUrl(raw){
  const value=String(raw??'').trim();
  if(!value)return '';
  try{
    const url=new URL(value);
    if(url.hostname==='drive.google.com'||url.hostname==='www.drive.google.com'){
      let fileId='';
      const pathMatch=url.pathname.match(/\/file\/d\/([^/]+)/);
      if(pathMatch)fileId=pathMatch[1];
      if(!fileId)fileId=url.searchParams.get('id')||'';
      if(fileId)return `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w1600`;
    }
  }catch(e){/* URL bukan format lengkap; biarkan nilai asli */}
  return value;
}
let activeYear=null,activeYearData=null,branchCache=[];
async function getActiveYear(){const {data,error}=await sb.from('event_years').select('*').eq('status','active').order('year',{ascending:false}).limit(1);if(!error&&data?.length){activeYearData=data[0];activeYear=data[0].id; if($('hero-year'))$('hero-year').textContent=data[0].year;return}const {data:all}=await sb.from('event_years').select('*').order('year',{ascending:false}).limit(1);if(all?.length){activeYearData=all[0];activeYear=all[0].id;$('hero-year').textContent=all[0].year}}
async function rows(table,columns,order='created_at',ascending=false,yearFilter=true){let q=sb.from(table).select(columns).eq('status','published');if(yearFilter&&activeYear)q=q.eq('event_year_id',activeYear);if(order)q=q.order(order,{ascending});const {data,error}=await q; if(error){console.error('Supabase '+table,error);return {data:null,error}}return {data:data||[],error:null}}
function empty(msg='Informasi akan segera diumumkan.'){return `<div class="panel empty">${esc(msg)}</div>`}
async function loadProfilePage(){const section=$('profil');if(!section)return;section.hidden=true;const {data,error}=await sb.from('pages').select('slug,title,content,seo_title,seo_description,status').eq('status','published').eq('slug','profil').eq('event_year_id',activeYear).order('sort_order',{ascending:true}).limit(1);if(error){console.error('Supabase pages/profile',error);return}const page=data?.[0];if(!page)return;if(page.title)$('profile-page-title').textContent=page.title;if(page.content!==null&&page.content!==undefined&&String(page.content).trim())$('profile-page-content').innerHTML=formatText(page.content);if(page.seo_title)document.title=page.seo_title;if(page.seo_description){const meta=document.querySelector('meta[name="description"]');if(meta)meta.content=page.seo_description;$('profile-page-summary').textContent=page.seo_description;}section.hidden=false;}
async function loadBranches(){const el=$('branches');const {data,error}=await rows('branches','id,name,description,slug,technical_guideline,participant_count,icon_url,sort_order','sort_order',true);if(error){el.innerHTML=empty('Cabang lomba belum dapat dimuat.');return}branchCache=data||[];$('stat-branches').textContent=branchCache.length;el.innerHTML=branchCache.length?branchCache.map((x,i)=>`<article class="branch-card" tabindex="0" role="button" data-branch="${i}"><div class="branch-card-top">${x.icon_url?`<img class="branch-icon" src="${esc(x.icon_url)}" alt="${esc(x.name)}" loading="lazy" onerror="this.style.display='none'">`:`<div class="branch-icon-placeholder">${String(i+1).padStart(2,'0')}</div>`}<span class="branch-count">${x.participant_count!=null?`${esc(x.participant_count)} peserta`:'Peserta'}</span></div><h3>${esc(x.name)}</h3><p>${esc(x.description||'Informasi cabang lomba dan ketentuan pelaksanaan.')}</p><span class="branch-more">Lihat gambaran lomba <b>↗</b></span></article>`).join(''):empty();el.querySelectorAll('[data-branch]').forEach(card=>{const fn=()=>openBranch(branchCache[+card.dataset.branch]);card.addEventListener('click',fn);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn()}})})}
function openBranch(x){if(!x)return;$('detail-content').innerHTML=`<span class="eyebrow">CABANG LOMBA</span><h2>${esc(x.name)}</h2>${x.icon_url?`<img class="detail-icon" src="${esc(x.icon_url)}" alt="${esc(x.name)}">`:''}<div class="detail-meta">${x.participant_count!=null?`<span>Jumlah peserta: <strong>${esc(x.participant_count)}</strong></span>`:''}${x.slug?`<span>Slug: <code>${esc(x.slug)}</code></span>`:''}</div><h3>Deskripsi</h3><p>${esc(x.description||'Belum ada deskripsi yang diterbitkan.')}</p><h3>Gambaran Umum Lomba</h3><div class="technical-content">${formatText(x.technical_guideline||'Gambaran umum lomba belum tersedia.')}</div>`;$('detail-modal').hidden=false;document.body.classList.add('modal-open')}
function formatText(t){
  const inline=(raw)=>{
    let s=esc(raw);
    s=s.replace(/\*([^*]+)\*/g,'<strong>$1</strong>');
    s=s.replace(/_([^_]+)_/g,'<em>$1</em>');
    s=s.replace(/~([^~]+)~/g,'<del>$1</del>');
    return s;
  };
  const lines=String(t||'').replace(/\r\n?/g,'\n').split('\n');
  let out='',listType=null;
  const closeList=()=>{if(listType){out+=listType==='ul'?'</ul>':'</ol>';listType=null;}};
  for(const rawLine of lines){
    const line=rawLine.trim();
    if(!line){closeList();continue;}
    if(/^[-_━─═]{4,}$/.test(line)){closeList();out+='<hr>';continue;}
    const bullet=line.match(/^[-*]\s+(.+)$/);
    const numbered=line.match(/^\d+[.)]\s+(.+)$/);
    if(bullet||numbered){
      const nextType=bullet?'ul':'ol';
      if(listType!==nextType){closeList();out+=nextType==='ul'?'<ul>':'<ol>';listType=nextType;}
      out+='<li>'+inline((bullet||numbered)[1])+'</li>';
    }else{
      closeList();
      out+='<p>'+inline(line)+'</p>';
    }
  }
  closeList();
  return out;
}
async function loadSchedules(){const el=$('schedules');let q=sb.from('schedules').select('id,title,schedule_date,start_time,end_time,place,notes,status,branch_id,branches(name)').eq('status','published');if(activeYear)q=q.eq('event_year_id',activeYear);q=q.order('schedule_date',{ascending:true});const {data,error}=await q;if(error){console.error(error);el.innerHTML=empty('Jadwal belum dapat dimuat.');$('stat-schedules').textContent='—';return}const items=data||[];$('stat-schedules').textContent=items.length;el.innerHTML=items.length?items.map(x=>`<article class="schedule-item"><div class="date-chip"><strong>${x.schedule_date?new Date(x.schedule_date+'T00:00:00').getDate():'—'}</strong><span>${x.schedule_date?new Date(x.schedule_date+'T00:00:00').toLocaleDateString('id-ID',{month:'short'}):'TBA'}</span></div><div class="schedule-info"><span class="eyebrow">${esc(x.branches?.name||'AGENDA KEGIATAN')}</span><h3>${esc(x.title)}</h3><p class="schedule-datetime">${esc(dateFmt(x.schedule_date))} · ${esc(timeFmt(x.start_time)||'Waktu menyusul')}${x.end_time?`–${esc(timeFmt(x.end_time))}`:''} WIB</p><p class="schedule-place">⌖ ${esc(x.place||'Tempat menyusul')}</p>${x.notes?`<small>${esc(x.notes)}</small>`:''}</div></article>`).join(''):empty('Jadwal akan segera diumumkan.')}
async function loadDocuments(){const el=$('documents');const {data,error}=await rows('documents','id,title,category,description,file_url,file_name,file_size,sort_order','sort_order',true);if(error){el.innerHTML=empty('Dokumen belum dapat dimuat.');$('stat-documents').textContent='—';return}$('stat-documents').textContent=data.length;const docs=data||[];const categoryOrder=['Juknis','Presentasi','Dokumen Lainnya'];const groups=categoryOrder.map(cat=>({cat,items:docs.filter(x=>(x.category||'Dokumen Lainnya')===cat)})).filter(g=>g.items.length);const other=docs.filter(x=>!categoryOrder.includes(x.category||'Dokumen Lainnya'));if(other.length)groups.push({cat:'Dokumen Pendukung',items:other});el.innerHTML=docs.length?groups.map(g=>`<div class="document-group"><div class="document-group-heading"><span class="eyebrow">PUSAT DOKUMEN</span><h3>${esc(g.cat)}</h3></div><div class="document-group-cards">${g.items.map(x=>{const ext=(x.file_name||x.file_url||'').split('.').pop().toUpperCase().slice(0,5);const size=x.file_size?x.file_size>=1048576?(x.file_size/1048576).toFixed(2)+' MB':Math.round(x.file_size/1024)+' KB':'';return `<article class="document-card"><div class="doc-symbol">${esc(ext||'FILE')}</div><div class="doc-content"><span class="eyebrow">${esc(x.category||'DOKUMEN')}</span><h3>${esc(x.title)}</h3><p>${esc(x.description||'Dokumen resmi kegiatan.')}</p>${x.file_name?`<small>${esc(x.file_name)}${size?` · ${size}`:''}</small>`:''}<a class="text-link" href="${esc(x.file_url)}" target="_blank" rel="noopener">Lihat / Unduh ↗</a></div></article>`}).join('')}</div></div>`).join(''):empty()}
async function loadCommittees(){const section=$('panitia'),el=$('committees');if(!section||!el)return;section.hidden=true;const {data,error}=await sb.from('committees').select('full_name,position,section,photo_url,sort_order,visible').eq('event_year_id',activeYear).eq('visible',true).order('sort_order',{ascending:true});if(error){console.error('Supabase committees',error);return}if(!data?.length)return;el.innerHTML=data.map(x=>`<article class="panel committee-card" style="padding:1.25rem;text-align:center">${x.photo_url?`<img src="${esc(x.photo_url)}" alt="${esc(x.full_name)}" style="width:96px;height:96px;object-fit:cover;border-radius:50%;margin:0 auto 1rem">`:''}<h3>${esc(x.full_name)}</h3><p>${esc(x.position||'')}</p>${x.section?`<span class="eyebrow">${esc(x.section)}</span>`:''}</article>`).join('');section.hidden=false;}
async function loadAnnouncements(){const el=$('announcements');const {data,error}=await rows('announcements','id,title,content,announcement_date,pinned','announcement_date',false);if(error){el.innerHTML=empty('Pengumuman belum dapat dimuat.');return}if(!data?.length){el.innerHTML=empty();return}let active=0;const render=()=>{const x=data[active];const summaryRaw=String(x.content||'').replace(/\\r?\\n/g,' ').replace(/<[^>]*>/g,' ').replace(/\\s+/g,' ').trim();const summary=esc(summaryRaw.replace(/\\*([^*]+)\\*/g,'$1').replace(/_([^_]+)_/g,'$1').replace(/~([^~]+)~/g,'$1').length>150?summaryRaw.replace(/\\*([^*]+)\\*/g,'$1').replace(/_([^_]+)_/g,'$1').replace(/~([^~]+)~/g,'$1').slice(0,147)+'…':summaryRaw.replace(/\\*([^*]+)\\*/g,'$1').replace(/_([^_]+)_/g,'$1').replace(/~([^~]+)~/g,'$1'));el.innerHTML=`<div class="announcement-slider"><article class="announcement-card notification-card ${x.pinned?'pinned':''}" tabindex="0" role="button" aria-label="Buka pengumuman: ${esc(x.title)}"><span class="notification-icon" aria-hidden="true">📣</span><div class="notification-copy"><span class="eyebrow">${x.pinned?'✦ PENGUMUMAN PENTING':'INFORMASI PANITIA'}</span><h3>${esc(x.title)}</h3><p class="notification-summary">${summary}</p><small>${esc(dateFmt(x.announcement_date))} <span class="notification-more">Baca selengkapnya ↗</span></small></div><span class="notification-arrow" aria-hidden="true">›</span></article><div class="announcement-slider-controls"><button type="button" class="announcement-prev" aria-label="Pengumuman sebelumnya" ${data.length<2?'disabled':''}>‹</button><span class="announcement-position">${active+1} / ${data.length}</span><div class="announcement-dots" aria-label="Pilih pengumuman">${data.map((_,i)=>`<button type="button" class="announcement-dot ${i===active?'active':''}" data-slide="${i}" aria-label="Pengumuman ${i+1}" ${i===active?'aria-current="true"':''}></button>`).join('')}</div><button type="button" class="announcement-next" aria-label="Pengumuman berikutnya" ${data.length<2?'disabled':''}>›</button></div></div>`;const card=el.querySelector('.notification-card');const open=()=>{$('detail-content').innerHTML=`<span class="eyebrow">${x.pinned?'✦ PENGUMUMAN PENTING':'INFORMASI PANITIA'}</span><h2>${esc(x.title)}</h2><small>${esc(dateFmt(x.announcement_date))}</small><div class="announcement-full-content">${formatText(x.content||'')}</div>`;$('detail-modal').hidden=false;document.body.classList.add('modal-open')};card.addEventListener('click',open);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});el.querySelector('.announcement-prev').addEventListener('click',()=>{active=(active-1+data.length)%data.length;render()});el.querySelector('.announcement-next').addEventListener('click',()=>{active=(active+1)%data.length;render()});el.querySelectorAll('[data-slide]').forEach(btn=>btn.addEventListener('click',()=>{active=+btn.dataset.slide;render()}));};render()}async function loadWinners(){
 const el=$('winners');
 let q=sb.from('winners').select('id,rank,rank_label,student_name,school_name,notes,status,branches(name)').eq('status','published');
 if(activeYear)q=q.eq('event_year_id',activeYear);
 q=q.order('rank',{ascending:true});
 const {data,error}=await q;
 if(error){console.error(error);el.innerHTML=empty('Hasil lomba belum dapat dimuat.');return}
 const winners=data||[];
 if(!winners.length){el.innerHTML=empty('Pemenang akan diumumkan setelah lomba selesai.');return}
 const groups=new Map();
 winners.forEach(x=>{const name=x.branches?.name||'Cabang Lomba';if(!groups.has(name))groups.set(name,[]);groups.get(name).push(x)});
 const medalFor=rank=>Number(rank)===1?'🥇':Number(rank)===2?'🥈':Number(rank)===3?'🥉':'🏅';
 el.innerHTML=[...groups.entries()].map(([branchName,items])=>`<section class="winner-branch-group">
 <header class="winner-branch-heading"><span class="eyebrow">CABANG LOMBA</span><h3>${esc(branchName)}</h3></header>
 <div class="winner-branch-items">${items.map(x=>{const names=String(x.student_name||'').split(',').map(name=>name.trim()).filter(Boolean);const participantMarkup=names.map(name=>{const match=name.match(/^(.+?)(?:\s*\(\s*Kelas\s*(I{1,3}|IV|V|VI|[1-6])\s*\))?$/i);const student=(match?.[1]||name).trim().toUpperCase();const rawGrade=(match?.[2]||'').toUpperCase();const gradeMap={'1':'I','2':'II','3':'III','4':'IV','5':'V','6':'VI'};const grade=gradeMap[rawGrade]||rawGrade;const badge=grade?`<span class="winner-grade grade-${grade}">KELAS ${grade}</span>`:'';return `<div class="winner-participant">${names.length>1?'• ':''}<span class="winner-student-name">${esc(student)}</span>${badge}</div>`}).join('');const hasLongName=names.some(name=>name.length>=18);return `<article class="winner-card${hasLongName?' winner-card-wide':''}"><div class="winner-medal">${medalFor(x.rank)}</div>`;<div class="winner-card-content"><h4>${esc(x.rank_label||('Peringkat '+x.rank))}</h4><p>${esc(x.school_name)}</p><div class="winner-participants">${participantMarkup}</div>${x.notes?`<small class="winner-note">${esc(x.notes)}</small>`:''}</div></article>`}).join('')}</div>
 </section>`).join('');
}
async function loadArchives(){const el=$('archives');const {data,error}=await sb.from('event_years').select('id,year,event_name,theme,status,start_date,end_date').order('year',{ascending:false});if(error){el.innerHTML=empty('Arsip belum dapat dimuat.');return}el.innerHTML=data?.length?data.map(x=>`<article class="archive-card ${x.id===activeYear?'current':''}"><span class="archive-year">${esc(x.year)}</span><h3>${esc(x.event_name||'FLS3N SD Kecamatan Wonotirto')}</h3><p>${esc(x.theme||'Kreasi Seni, Inspirasi Negeri')}</p><span class="archive-state">${x.id===activeYear?'Tahun aktif':esc(x.status||'Arsip')}</span></article>`).join(''):empty('Arsip kegiatan belum tersedia.')}
async function loadGalleryAlbums(){const el=$('gallery-albums');if(!el)return;let q=sb.from('gallery_albums').select('id,title,description,cover_url,sort_order,status').eq('status','published');if(activeYear)q=q.eq('event_year_id',activeYear);q=q.order('sort_order',{ascending:true});const {data,error}=await q;if(error){console.error('Supabase gallery_albums',error);el.innerHTML=empty('Album galeri belum dapat dimuat.');return}const albums=data||[];if(!albums.length){el.innerHTML=empty('Dokumentasi foto akan segera ditampilkan.');return}const ids=albums.map(a=>a.id);const {data:photos, error:photoError}=await sb.from('gallery').select('id,album_id,image_url,image_alt,caption,sort_order,status').in('album_id',ids).eq('status','published').order('sort_order',{ascending:true});if(photoError){console.error('Supabase gallery',photoError)}const photoRows=photos||[];el.innerHTML=albums.map(a=>{const albumPhotos=photoRows.filter(p=>p.album_id===a.id);const cover=a.cover_url||albumPhotos[0]?.image_url||'';return `<article class="gallery-album-card" tabindex="0" role="button" data-gallery-album="${esc(a.id)}"><div class="gallery-album-cover">${cover?`<img src="${esc(galleryImageUrl(cover))}" alt="${esc(a.title)}" loading="lazy" onerror="this.style.display='none'">`:`<div class="gallery-cover-placeholder">FLS3N</div>`}<span class="gallery-photo-count">${albumPhotos.length} foto</span></div><div class="gallery-album-info"><h3>${esc(a.title)}</h3><p>${esc(a.description||'Dokumentasi kegiatan FLS3N.')}</p><span class="branch-more">Buka album <b>↗</b></span></div></article>`}).join('');el.querySelectorAll('[data-gallery-album]').forEach(card=>{const fn=()=>openGalleryAlbum(card.dataset.galleryAlbum,albums,photoRows);card.addEventListener('click',fn);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn()}})})}
let galleryLightboxItems=[],galleryLightboxIndex=0;
function renderGalleryLightbox(){
  const item=galleryLightboxItems[galleryLightboxIndex];
  if(!item)return;
  const img=$('gallery-lightbox-image');
  img.src=item.src;
  img.alt=item.alt||'Foto galeri';
  const counter=$('gallery-lightbox-counter');
  if(counter)counter.textContent=`${galleryLightboxIndex+1} / ${galleryLightboxItems.length}`;
  const caption=$('gallery-lightbox-caption');
  if(caption)caption.textContent=item.caption||item.alt||'';
}
function moveGalleryLightbox(step){
  if(!galleryLightboxItems.length)return;
  galleryLightboxIndex=(galleryLightboxIndex+step+galleryLightboxItems.length)%galleryLightboxItems.length;
  renderGalleryLightbox();
}
function openGalleryLightbox(items,index){
  galleryLightboxItems=items;
  galleryLightboxIndex=index;
  const lb=$('gallery-lightbox');
  const content=lb.querySelector('.gallery-lightbox-content');
  content.innerHTML=`<button type="button" class="gallery-lightbox-nav gallery-lightbox-prev" aria-label="Foto sebelumnya">‹</button><img id="gallery-lightbox-image" src="" alt="Foto galeri diperbesar"><button type="button" class="gallery-lightbox-nav gallery-lightbox-next" aria-label="Foto berikutnya">›</button><div id="gallery-lightbox-counter" class="gallery-lightbox-counter"></div><div id="gallery-lightbox-caption" class="gallery-lightbox-caption"></div>`;
  content.querySelector('.gallery-lightbox-prev').addEventListener('click',()=>moveGalleryLightbox(-1));
  content.querySelector('.gallery-lightbox-next').addEventListener('click',()=>moveGalleryLightbox(1));
  lb.hidden=false;
  renderGalleryLightbox();
}
function openGalleryAlbum(albumId,albums,photos){
  const album=albums.find(a=>a.id===albumId);
  const items=photos.filter(p=>p.album_id===albumId);
  const lightboxItems=items.map(p=>({src:galleryImageUrl(p.image_url),alt:p.image_alt||p.caption||album?.title||'Foto galeri',caption:p.caption||''}));
  $('detail-content').innerHTML=`<span class="eyebrow">ALBUM GALERI · ${items.length} FOTO</span><h2>${esc(album?.title||'Album')}</h2>${album?.description?`<p>${esc(album.description)}</p>`:''}<div class="gallery-photo-grid">${items.length?items.map((p,i)=>`<figure class="gallery-photo-card"><button type="button" class="gallery-photo-open" data-gallery-index="${i}"><img src="${esc(galleryImageUrl(p.image_url))}" alt="${esc(p.image_alt||p.caption||album.title)}" loading="lazy" onerror="this.style.display='none'"><span class="gallery-photo-zoom">Perbesar ↗</span></button>${p.caption?`<figcaption>${esc(p.caption)}</figcaption>`:''}</figure>`).join(''):`<div class="empty">Foto pada album ini belum dipublikasikan.</div>`}</div>`;
  $('detail-modal').hidden=false;
  document.body.classList.add('modal-open');
  $('detail-content').querySelectorAll('[data-gallery-index]').forEach(btn=>btn.addEventListener('click',()=>openGalleryLightbox(lightboxItems,Number(btn.dataset.galleryIndex))));
}
document.querySelectorAll('[data-gallery-close]').forEach(el=>el.addEventListener('click',()=>{$('gallery-lightbox').hidden=true;$('gallery-lightbox-image')?.removeAttribute('src');galleryLightboxItems=[];}));
document.addEventListener('keydown',e=>{
  if($('gallery-lightbox')?.hidden===false){
    if(e.key==='ArrowRight'){e.preventDefault();moveGalleryLightbox(1);}
    else if(e.key==='ArrowLeft'){e.preventDefault();moveGalleryLightbox(-1);}
    else if(e.key==='Escape'){$('gallery-lightbox').hidden=true;galleryLightboxItems=[];}
  }
});
function closeModal(){ $('detail-modal').hidden=true;document.body.classList.remove('modal-open')}
document.querySelectorAll('[data-close]').forEach(x=>x.addEventListener('click',closeModal));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
async function init(){try{await getActiveYear();await Promise.all([loadProfilePage(),loadBranches(),loadSchedules(),loadCommittees(),loadDocuments(),loadAnnouncements(),loadWinners(),loadArchives(),loadGalleryAlbums()])}catch(e){console.error(e)}}
init();

/* FLS3N hero choreography: autonomous subtle idle motion + pointer response */
(function initFlsHeroParallax(){
 const art=document.querySelector('.fls-parallax');
 const section=art?.closest('.hero');
 if(!art||!section||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const layers=[...art.querySelectorAll('.parallax-layer[data-depth]')];
 const profiles={
  'layer-hero-background':{px:.10,py:.08,ix:1.0,iy:.7,speed:.16,phase:.4},
  'layer-cloud-one':      {px:.42,py:-.18,ix:3.8,iy:1.4,speed:.28,phase:1.2},
  'layer-cloud-two':      {px:-.34,py:.22,ix:3.2,iy:1.6,speed:.24,phase:2.1},
  'layer-candi':          {px:-.30,py:.34,ix:1.8,iy:2.4,speed:.48,phase:1.8},
  'layer-dancer':         {px:.62,py:.42,ix:4.4,iy:3.2,speed:.36,phase:0},
  'layer-pantomime':      {px:-.48,py:.62,ix:2.6,iy:3.8,speed:.52,phase:1.2},
  'layer-storyteller':    {px:.34,py:-.44,ix:2.8,iy:2.6,speed:.42,phase:2.4},
  'layer-craft':          {px:.44,py:-.28,ix:3.4,iy:2.8,speed:.32,phase:2.8},
  'layer-writing':        {px:-.40,py:.26,ix:2.3,iy:2.1,speed:.44,phase:3.3}
 };
 let pointerX=0,pointerY=0,scrollDrift=0,raf=0,startTime=performance.now();
 const paint=now=>{
  const t=(now-startTime)/1000;
  layers.forEach(layer=>{
   const depth=Math.max(0,Math.min(1,Number(layer.dataset.depth)||0));
   const name=Object.keys(profiles).find(k=>layer.classList.contains(k));
   const p=profiles[name]||{px:.25,py:.25,ix:2,iy:2,speed:.6,phase:0};
   // Idle movement is gentle, organic and individualized; pointer adds a restrained nudge.
   const idleX=Math.sin(t*p.speed+p.phase)*p.ix;
   const idleY=Math.cos(t*p.speed*.82+p.phase)*p.iy;
   const x=idleX+(pointerX*14*depth*p.px);
   const y=idleY+(pointerY*11*depth*p.py);
   layer.style.setProperty('--layer-x',x.toFixed(2)+'px');
   layer.style.setProperty('--layer-y',y.toFixed(2)+'px');
  });
  art.style.setProperty('--tilt-x',(-pointerY*1.2).toFixed(2)+'deg');
  art.style.setProperty('--tilt-y',(pointerX*1.7).toFixed(2)+'deg');
  art.style.setProperty('--spot-x',((pointerX+1)*50).toFixed(1)+'%');
  art.style.setProperty('--spot-y',((pointerY+1)*50).toFixed(1)+'%');
  art.style.setProperty('--scroll-drift',scrollDrift.toFixed(2)+'px');
  raf=requestAnimationFrame(paint);
 };
 section.addEventListener('pointermove',e=>{
  const rect=section.getBoundingClientRect();
  if(!rect.width||!rect.height)return;
  pointerX=Math.max(-1,Math.min(1,((e.clientX-rect.left)/rect.width-.5)*2));
  pointerY=Math.max(-1,Math.min(1,((e.clientY-rect.top)/rect.height-.5)*2));
 });
 section.addEventListener('pointerleave',()=>{pointerX=0;pointerY=0});
 const onScroll=()=>{
  const rect=section.getBoundingClientRect();
  scrollDrift=Math.max(-9,Math.min(9,-rect.top*.015));
 };
 window.addEventListener('scroll',onScroll,{passive:true});
 window.addEventListener('resize',onScroll,{passive:true});
 onScroll();
 raf=requestAnimationFrame(paint);
})();

/* MOBILE HERO: randomize each artwork's floating rhythm independently on every page load */
(function randomizeMobileHeroFloat(){
 if(!window.matchMedia('(max-width:560px) and (prefers-reduced-motion:no-preference)').matches)return;
 const layers=[...document.querySelectorAll('.fls-parallax-scene .parallax-layer:not(.layer-hero-background):not(.layer-frame)')];
 layers.forEach(layer=>{
  const duration=(3.1+Math.random()*4.2).toFixed(2);
  const delay=(-Math.random()*Number(duration)).toFixed(2);
  layer.style.setProperty('animation-duration',duration+'s','important');
  layer.style.setProperty('animation-delay',delay+'s','important');
 });
})();
