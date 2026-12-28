/* FLS3N Wonotirto — 3D Smart Assistant (rule-based, no AI API) */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

(() => {
  if (document.getElementById('fls3n-assistant')) return;
  const style = document.createElement('style');
  style.textContent = `
  #fls3n-assistant{position:fixed;right:22px;bottom:22px;z-index:9998;font-family:'DM Sans',Arial,sans-serif;color:#14283f}
  #fls3n-assistant .bot-launch{width:142px;height:166px;border:0;background:transparent;cursor:pointer;position:relative;padding:0;filter:drop-shadow(0 9px 15px #14283f30);animation:flsBotFloat 3.6s ease-in-out infinite}
  #fls3n-assistant .bot-launch canvas{width:100%!important;height:100%!important;display:block}
  #fls3n-assistant .bot-hint{position:absolute;right:94px;bottom:54px;background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:10px 13px;white-space:nowrap;font-size:12px;font-weight:700;box-shadow:0 8px 26px #14283f18}
  #fls3n-assistant .bot-hint:after{content:'';position:absolute;right:-6px;top:50%;width:10px;height:10px;background:white;border-right:1px solid #e5e7eb;border-top:1px solid #e5e7eb;transform:translateY(-50%) rotate(45deg)}
  #fls3n-assistant .assistant-panel{position:absolute;right:0;bottom:178px;width:min(370px,calc(100vw - 28px));height:min(560px,calc(100vh - 170px));min-height:390px;display:none;flex-direction:column;overflow:hidden;background:#fff;border:1px solid #e3e7ed;border-radius:22px;box-shadow:0 20px 65px #14283f2b}
  #fls3n-assistant.open .assistant-panel{display:flex}
  #fls3n-assistant.open .bot-hint{display:none}
  #fls3n-assistant .assistant-head{display:flex;align-items:center;gap:11px;padding:14px 16px;background:linear-gradient(120deg,#14283f,#203e60);color:white}
  #fls3n-assistant .assistant-avatar{width:48px;height:48px;flex:none;border-radius:14px;background:#eaf5ff;overflow:hidden}
  #fls3n-assistant .assistant-avatar canvas{width:100%!important;height:100%!important}
  #fls3n-assistant .assistant-head strong{display:block;font-size:13px}
  #fls3n-assistant .assistant-head small{display:block;color:#b9d8ed;font-size:10px;margin-top:2px}
  #fls3n-assistant .assistant-close{margin-left:auto;border:0;background:#ffffff18;color:#fff;width:30px;height:30px;border-radius:9px;font-size:22px;cursor:pointer}
  #fls3n-assistant .assistant-greeting{padding:12px 14px 5px;font-size:12px;color:#667085;line-height:1.5}
  #fls3n-assistant .assistant-chips{display:flex;flex-wrap:wrap;gap:6px;padding:7px 12px 10px}
  #fls3n-assistant .assistant-chip{border:1px solid #d8e2ec;background:#f6f9fc;color:#173451;border-radius:99px;padding:7px 10px;font-size:10px;font-weight:700;cursor:pointer}
  #fls3n-assistant .assistant-messages{flex:1;overflow:auto;padding:10px 12px;display:flex;flex-direction:column;gap:9px;background:#f8fafc}
  #fls3n-assistant .assistant-msg{max-width:88%;padding:10px 12px;border-radius:13px;font-size:12px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere}
  #fls3n-assistant .assistant-msg.bot{align-self:flex-start;background:white;border:1px solid #e8edf2;border-bottom-left-radius:4px}
  #fls3n-assistant .assistant-msg.user{align-self:flex-end;background:#173451;color:white;border-bottom-right-radius:4px}
  #fls3n-assistant .assistant-msg .speak{display:inline-block;margin:5px 0 0;border:0;background:#edf5fc;border-radius:7px;color:#173451;padding:4px 7px;font-size:10px;cursor:pointer}
  #fls3n-assistant .assistant-compose{display:flex;gap:7px;padding:11px;border-top:1px solid #e8edf2;background:white}
  #fls3n-assistant .assistant-input{min-width:0;flex:1;border:1px solid #dbe2ea;border-radius:12px;padding:10px 11px;font:12px inherit;outline:none}
  #fls3n-assistant .assistant-input:focus{border-color:#36b8a4}
  #fls3n-assistant .assistant-send,#fls3n-assistant .assistant-mic{border:0;border-radius:11px;width:39px;flex:none;background:#c7a15b;color:#14283f;font-weight:800;cursor:pointer}
  #fls3n-assistant .assistant-mic{background:#eaf3fb}
  #fls3n-assistant .assistant-note{text-align:center;color:#98a2b3;font-size:9px;padding:0 8px 7px;background:white}
  @keyframes flsBotFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
  @media(max-width:560px){#fls3n-assistant{right:8px;bottom:8px}#fls3n-assistant .bot-launch{width:112px;height:132px}#fls3n-assistant .assistant-panel{bottom:142px;right:-2px;height:min(570px,calc(100vh - 130px))}}
  `;
  document.head.appendChild(style);

  const root = document.createElement('div');
  root.id = 'fls3n-assistant';
  root.innerHTML = `
    <button class="bot-launch" type="button" aria-label="Buka Asisten Robot FLS3N"><span class="bot-hint">Tanya Robot FLS3N ✨</span></button>
    <section class="assistant-panel" role="dialog" aria-label="Asisten Virtual FLS3N">
      <header class="assistant-head"><div class="assistant-avatar"></div><div><strong>Robot Asisten FLS3N</strong><small>Asisten informasi Wonotirto</small></div><button class="assistant-close" aria-label="Tutup">×</button></header>
      <div class="assistant-greeting">Halo! 👋 Saya robot asisten FLS3N Wonotirto. Silakan pilih topik atau tulis pertanyaanmu.</div>
      <div class="assistant-chips">
        <button class="assistant-chip" data-question="jadwal lomba">📅 Jadwal lomba</button>
        <button class="assistant-chip" data-question="cabang lomba">🎨 Cabang lomba</button>
        <button class="assistant-chip" data-question="juknis">📘 Juknis</button>
        <button class="assistant-chip" data-question="pendaftaran">📝 Pendaftaran</button>
        <button class="assistant-chip" data-question="lokasi lomba">📍 Lokasi</button>
      </div>
      <div class="assistant-messages" aria-live="polite"></div>
      <form class="assistant-compose"><input class="assistant-input" aria-label="Tulis pertanyaan" placeholder="Tulis pertanyaan tentang FLS3N…" autocomplete="off"><button class="assistant-mic" type="button" aria-label="Gunakan mikrofon">🎙</button><button class="assistant-send" aria-label="Kirim">➤</button></form>
      <div class="assistant-note">Jawaban otomatis berbasis informasi portal · Tanpa AI API</div>
    </section>`;
  document.body.appendChild(root);

  const launch=root.querySelector('.bot-launch'),panel=root.querySelector('.assistant-panel'),messages=root.querySelector('.assistant-messages'),input=root.querySelector('.assistant-input');
  let speaking=false,lastTopic='';
  function addMessage(text,who='bot',speakable=false){
    const item=document.createElement('div');item.className='assistant-msg '+who;
    item.textContent=text;
    if(who==='bot'&&speakable){const btn=document.createElement('button');btn.className='speak';btn.type='button';btn.textContent='🔊 Dengarkan';btn.onclick=()=>speak(text);item.appendChild(document.createElement('br'));item.appendChild(btn);}
    messages.appendChild(item);messages.scrollTop=messages.scrollHeight;
  }
  function speak(text){
    if(!('speechSynthesis' in window)){addMessage('Browser ini belum mendukung fitur suara.');return;}
    speechSynthesis.cancel();speaking=true;root.classList.add('speaking');
    const utter=new SpeechSynthesisUtterance(text);utter.lang='id-ID';utter.rate=.96;utter.pitch=1.08;
    utter.onend=utter.onerror=()=>{speaking=false;root.classList.remove('speaking')};
    speechSynthesis.speak(utter);
  }
  function clean(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();}
  function has(q,words){return words.some(w=>q.includes(w));}
  async function getRows(table,columns,extra={}){
    try{
      const config=window.FLS3N_CONFIG;if(!config||!window.supabase)return [];
      const client=window.supabase.createClient(config.SUPABASE_URL,config.SUPABASE_PUBLISHABLE_KEY);
      let query=client.from(table).select(columns).eq('status','published');
      const {data:years}=await client.from('event_years').select('id,year').eq('status','active').order('year',{ascending:false}).limit(1);
      if(years?.length)query=query.eq('event_year_id',years[0].id);
      if(extra.order)query=query.order(extra.order,{ascending:extra.ascending??true});
      const {data,error}=await query;if(error){console.warn('Asisten: gagal memuat '+table,error);return [];}return data||[];
    }catch(e){console.warn('Asisten data error',e);return [];}
  }
  async function answer(raw){
    const q=clean(raw);if(!q)return 'Silakan tulis pertanyaanmu tentang FLS3N.';
    // Smart small-talk responses without AI/API.
    const exact=(phrases)=>phrases.includes(q);
    if(exact(['kamu siapa','siapa kamu','siapa namamu','namamu siapa','ini siapa'])){lastTopic='sapaan';return 'Aku Robot Asisten FLS3N Wonotirto! 🤖 Aku siap membantu mencari info jadwal, cabang lomba, Juknis, pendaftaran, lokasi, dan pengumuman. Aku juga bisa ngobrol ringan. Kamu mau memberiku nama?';}
    if(has(q,['apa kabar','gimana kabar','bagaimana kabarmu','kabarmu'])){lastTopic='sapaan';return 'Aku baik dan siap bertugas! 🤖✨ Semoga kamu juga sehat dan semangat. Mau ngobrol santai atau cari info FLS3N?';}
    if(exact(['halo','hai','hi','hello','hei','heyy','selamat pagi','selamat siang','selamat sore','selamat malam'])||has(q,['assalamualaikum'])){lastTopic='sapaan';return 'Halo juga! 👋 Senang kamu mampir. Mau tanya info lomba atau sekadar menyapa robot? Dua-duanya boleh!';}
    if(has(q,['kamu lucu','robot lucu','lucu banget','gemes','imut'])){lastTopic='iseng';return 'Hehe, terima kasih! 🤖💙 Kalau bisa bikin kamu senyum, misi kecilku berhasil!';}
    if(has(q,['cerita lelucon','tebak tebakan','tebak-tebakan','jokes','lelucon','humor','pantun'])){lastTopic='iseng';return 'Siap, satu ya! 😄 Kenapa robot FLS3N rajin belajar Juknis? Karena dia tidak mau salah langkah saat berkarya! 🤖📘 Mau satu lagi?';}
    if(has(q,['terima kasih','makasih','thanks','tengkyu'])){lastTopic='sapaan';return 'Sama-sama! 💙 Senang bisa membantu. Panggil aku lagi kalau ada pertanyaan ya!';}
    if(has(q,['kamu bisa apa','bisa apa','fungsi kamu','tugas kamu','ngapain kamu'])){lastTopic='bantuan';return 'Aku bisa membantu mencari jadwal dan lokasi lomba, mengenalkan cabang lomba, menemukan dokumen Juknis, menjelaskan alur pendaftaran, serta melihat pengumuman. Aku juga bisa ngobrol ringan, tetapi jawabanku terbatas pada pola yang disiapkan dan data portal.';}
    if(has(q,['aku iseng','cuma iseng','sekadar iseng','iseng aja','ngetes kamu','tes chatbot','testing'])){lastTopic='iseng';return 'Wah, sedang dites nih! 😄 Silakan tanya. Untuk obrolan santai aku punya beberapa respons, sedangkan info FLS3N akan kuambil dari data portal.';}
    if(has(q,['kamu pintar','pinter gak','pintar tidak','cerdas gak','cerdas tidak'])){lastTopic='iseng';return 'Aku berusaha pintar dalam urusan FLS3N! 🤓 Tapi aku bukan AI generatif, jadi pertanyaan di luar pola dan data bisa membuatku bingung. Coba uji aku dengan jadwal atau Juknis!';}
    if(has(q,['siapa pembuatmu','yang membuat kamu','dibuat siapa','siapa yang bikin kamu'])){lastTopic='sapaan';return 'Aku dibuat sebagai robot asisten untuk Portal FLS3N SD Kecamatan Wonotirto. Aku berjalan dengan kode website dan data portal, tanpa AI API.';}
    if(has(q,['halo','hai','hello','selamat datang'])&&q.length<40)return 'Halo! Selamat datang di Portal FLS3N SD Kecamatan Wonotirto. Ada informasi apa yang ingin kamu ketahui?';
    // Handle questions directed at the robot before event-date intent, so words like "kapan" do not trigger schedule lookup.
    if(has(q,['kamu lahir','tanggal lahir','hari lahir','ulang tahunmu','umur kamu','berapa umur','kamu umur'])){
      lastTopic='persona';return 'Aku tidak lahir seperti manusia 😊 Aku mulai hadir sebagai Robot Asisten FLS3N saat dipasang di portal website. Anggap saja aku “lahir” ketika panitia meluncurkanku! 🤖';
    }
    if(has(q,['kamu tinggal','rumah kamu','kamu berasal','asal kamu'])){
      lastTopic='persona';return 'Aku tinggal di Portal FLS3N-Wonotirto—di dunia website, bukan di rumah sungguhan! 🤖💙';
    }
    if(has(q,['kamu suka','makanan favorit','favoritmu'])){
      lastTopic='persona';return 'Kalau robot punya selera, mungkin aku suka data yang rapi, Juknis yang jelas, dan peserta yang semangat berkarya! 🤖📘';
    }
    if(has(q,['kamu punya perasaan','kamu sedih','kamu senang','kamu marah'])){
      lastTopic='persona';return 'Aku tidak punya perasaan seperti manusia, tetapi aku dirancang untuk merespons dengan ramah dan membantu. 😊';
    }
    if(has(q,['jadwal','kapan','tanggal','waktu','jam'])){
      lastTopic='jadwal';const items=await getRows('schedules','title,schedule_date,start_time,end_time,place,notes,branches(name)',{order:'schedule_date'});
      if(!items.length)return 'Jadwal resmi belum tersedia atau belum dipublikasikan pada portal. Silakan cek menu Jadwal Kegiatan.';
      const filtered=has(q,['kriya','pantomim','mendongeng','menari','gambar','musik'])?items.filter(x=>q.includes(clean(x.branches?.name||'') )||q.includes(clean(x.title))):items;
      const list=filtered.length?filtered:items;
      return 'Berikut jadwal yang tersedia:\n'+list.slice(0,8).map(x=>'• '+(x.branches?.name||x.title)+': '+(x.schedule_date?new Date(x.schedule_date+'T00:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}):'tanggal menyusul')+(x.start_time?' pukul '+String(x.start_time).slice(0,5)+' WIB':'')+(x.place?' — '+x.place:'' )).join('\n')+(list.length>8?'\nInformasi lainnya dapat dilihat pada menu Jadwal.':'');
    }
    if(has(q,['cabang','lomba','kategori'])){
      lastTopic='cabang';const items=await getRows('branches','name,description,technical_guideline,participant_count',{order:'sort_order'});
      if(!items.length)return 'Informasi cabang lomba belum tersedia. Silakan buka menu Cabang Lomba pada portal.';
      const match=items.filter(x=>q.includes(clean(x.name)));
      const list=match.length?match:items;
      return 'Cabang lomba FLS3N yang terpublikasi:\n'+list.slice(0,8).map(x=>'• '+x.name+(x.description?' — '+x.description:'' )).join('\n')+(match.length?'\n\nKetentuan rinci dapat dilihat pada kartu cabang lomba dan dokumen Juknis.':'');
    }
    if(has(q,['juknis','ketentuan','aturan','syarat','persyaratan','panduan'])){
      lastTopic='juknis';const items=await getRows('documents','title,category,description,file_url',{order:'sort_order'});
      const docs=items.filter(x=>clean(x.category||'').includes('juknis')||clean(x.title||'').includes('juknis'));
      if(!docs.length)return 'Juknis belum tersedia atau belum dipublikasikan. Silakan cek bagian Juknis & Dokumen pada portal.';
      return 'Dokumen Juknis yang tersedia:\n'+docs.slice(0,6).map(x=>'• '+x.title+(x.description?' — '+x.description:'' )+'\n'+x.file_url).join('\n')+'\nSilakan buka tautan dokumen untuk membaca ketentuan lengkap. Untuk ketentuan khusus, sebutkan nama cabang lombanya.';
    }
    if(has(q,['daftar','pendaftaran','registrasi','registrasi','npsn','kode pendaftaran'])){
      lastTopic='pendaftaran';return 'Pendaftaran dapat dilakukan melalui menu “Formulir Pendaftaran” pada portal. Ikuti petunjuk pengisian data sekolah dan peserta. Jika mengalami kendala, silakan hubungi panitia melalui informasi kontak resmi yang tersedia.';
    }
    if(has(q,['lokasi','tempat','alamat','dimana','di mana'])){
      lastTopic='lokasi';const items=await getRows('schedules','title,schedule_date,place,branches(name)',{order:'schedule_date'});
      if(!items.length)return 'Lokasi lomba belum tersedia atau belum dipublikasikan. Silakan cek menu Jadwal Kegiatan.';
      const branch=items.filter(x=>q.includes(clean(x.branches?.name||''))||q.includes(clean(x.title)));
      const list=branch.length?branch:items;
      return 'Lokasi kegiatan yang terpublikasi:\n'+list.slice(0,8).map(x=>'• '+(x.branches?.name||x.title)+': '+(x.place||'tempat menyusul')).join('\n');
    }
    if(has(q,['pengumuman','hasil','juara','pemenang'])){
      lastTopic='pengumuman';const items=await getRows('announcements','title,content,announcement_date',{order:'announcement_date',ascending:false});
      if(!items.length)return 'Belum ada pengumuman yang dipublikasikan. Silakan cek menu Pengumuman secara berkala.';
      return 'Pengumuman terbaru:\n'+items.slice(0,5).map(x=>'• '+x.title+' — '+x.content).join('\n');
    }
    if(has(q,['sertifikat','piagam'])){
      lastTopic='sertifikat';return 'Informasi sertifikat akan ditampilkan pada portal apabila sudah diterbitkan panitia. Silakan cek menu Pemenang atau Pengumuman.';
    }
    if(has(q,['terima kasih','makasih','thanks']))return 'Sama-sama! Semoga sukses dan selamat berkarya di FLS3N Wonotirto! ✨';
    if(has(q,['bantuan','help','menu','informasi apa','bisa apa']))return 'Saya dapat membantu mencari informasi jadwal, cabang lomba, Juknis, pendaftaran, lokasi, pengumuman, dan sertifikat. Silakan tanyakan topik tersebut.';
    return 'Maaf, saya belum menemukan jawaban yang cocok. Coba gunakan kata “jadwal”, “cabang lomba”, “juknis”, “pendaftaran”, “lokasi”, atau “pengumuman”. Informasi saya bersumber dari data yang dipublikasikan pada portal.';
  }
  async function send(text){
    const value=String(text||input.value).trim();if(!value)return;
    addMessage(value,'user');input.value='';const loading=document.createElement('div');loading.className='assistant-msg bot';loading.textContent='Robot sedang mencari informasi…';messages.appendChild(loading);messages.scrollTop=messages.scrollHeight;
    const result=await answer(value);loading.remove();addMessage(result,'bot',true);
  }
  launch.addEventListener('click',()=>{root.classList.toggle('open');if(root.classList.contains('open')&&!messages.children.length)addMessage('Saya siap membantu mencari informasi resmi FLS3N. 🤖','bot',true);});
  root.querySelector('.assistant-close').onclick=()=>root.classList.remove('open');
  root.querySelector('.assistant-compose').addEventListener('submit',e=>{e.preventDefault();send();});
  root.querySelectorAll('[data-question]').forEach(btn=>btn.addEventListener('click',()=>send(btn.dataset.question)));
  const mic=root.querySelector('.assistant-mic');
  const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(SpeechRecognition){mic.onclick=()=>{const rec=new SpeechRecognition();rec.lang='id-ID';rec.interimResults=false;rec.maxAlternatives=1;mic.textContent='…';rec.onresult=e=>{input.value=e.results[0][0].transcript;send(input.value)};rec.onerror=()=>{mic.textContent='🎙';addMessage('Mikrofon tidak dapat digunakan. Periksa izin browser.');};rec.onend=()=>mic.textContent='🎙';rec.start();};}
  else mic.onclick=()=>addMessage('Input suara belum didukung browser ini. Kamu tetap dapat mengetik pertanyaan.');
  // Procedural 3D mascot: modeled from Three.js primitives, animated locally.
  function createRobot(container,small=false){
    const scene=new THREE.Scene();scene.background=null;
    // Aim camera at the mascot's center; without lookAt, Three.js keeps its default target and the model can sit outside the visible canvas.
    const camera=new THREE.PerspectiveCamera(small?38:36,1,.1,100);
    camera.position.set(0,small?.72:.25,small?5.2:7.0);camera.lookAt(0,small?.72:0,0);
    const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(container.clientWidth||100,container.clientHeight||100,false);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.setClearColor(0x000000,0);
    container.appendChild(renderer.domElement);
    scene.add(new THREE.HemisphereLight(0xeaf6ff,0x43516b,2.2));const key=new THREE.DirectionalLight(0xffffff,2.4);key.position.set(3,4,5);scene.add(key);const rim=new THREE.PointLight(0x36b8ff,1.6);rim.position.set(-3,1,3);scene.add(rim);
    const white=new THREE.MeshStandardMaterial({color:0xf4f7fb,metalness:.35,roughness:.27}),blue=new THREE.MeshStandardMaterial({color:0x1459c8,metalness:.48,roughness:.24}),gold=new THREE.MeshStandardMaterial({color:0xc7a15b,metalness:.65,roughness:.25}),dark=new THREE.MeshStandardMaterial({color:0x07182e,metalness:.3,roughness:.18}),cyan=new THREE.MeshStandardMaterial({color:0x40e5ff,emissive:0x087ea8,emissiveIntensity:1.4}),pink=new THREE.MeshStandardMaterial({color:0xff6495,emissive:0x9b214c,emissiveIntensity:.25});
    const robot=new THREE.Group();scene.add(robot);
    function ball(parent,mat,pos,scale){const m=new THREE.Mesh(new THREE.SphereGeometry(1,24,18),mat);m.position.set(...pos);m.scale.set(...scale);parent.add(m);return m;}
    function box(parent,mat,pos,scale,r=.12){const g=new THREE.BoxGeometry(...scale);const m=new THREE.Mesh(g,mat);m.position.set(...pos);m.scale.set(1,1,1);parent.add(m);return m;}
    // Character redesign inspired by the supplied FLS3N Wonotirto mascot: navy-gold outfit and batik udeng.
    // Torso, white limbs, and stylized ceremonial vest
    ball(robot,white,[0,-.52,0],[.58,.72,.43]);
    ball(robot,blue,[0,-.48,.30],[.49,.57,.20]); // navy vest
    ball(robot,gold,[0,-.91,.38],[.49,.09,.12]); // gold hem
    // Vest gold piping / crossed sash
    const sash=box(robot,gold,[0,-.28,.49],[.12,.68,.055]);sash.rotation.z=-.55;
    const sashInner=box(robot,white,[0,-.28,.525],[.055,.66,.025]);sashInner.rotation.z=-.55;
    ball(robot,blue,[0,.05,0],[.2,.17,.2]);ball(robot,gold,[0,.12,0],[.24,.08,.23]);
    // Face head and rounded visor
    const head=new THREE.Group();robot.add(head);
    ball(head,white,[0,.68,0],[.83,.69,.62]);ball(head,dark,[0,.68,.51],[.68,.48,.18]);
    // earphones: blue housings, gold rims, cyan glowing discs
    for(const side of [-1,1]){ball(head,blue,[side*.82,.66,.02],[.2,.3,.23]);ball(head,gold,[side*.84,.66,.17],[.145,.235,.11]);ball(head,cyan,[side*.85,.66,.24],[.09,.16,.06]);}
    // expressive cyan eyes with smile-like curved brows, pupils and mouth
    const eyes=[];for(const side of [-1,1]){eyes.push(ball(head,cyan,[side*.29,.78,.67],[.115,.16,.055]));}
    const mouth=ball(head,pink,[0,.43,.68],[.16,.09,.035]);
    // Mouth subtly closed when idle, opens and pulses with speech
    mouth.scale.set(.16,.025,.035);
    // Udeng inspired by the reference mascot: snug wrapped cloth band, broad folded front and sideways fabric crest.
    const udengWrap=new THREE.Mesh(new THREE.TorusGeometry(.59,.115,14,48),blue);
    udengWrap.rotation.x=Math.PI/2;udengWrap.position.set(0,1.20,.015);head.add(udengWrap);
    const udengPiping=new THREE.Mesh(new THREE.TorusGeometry(.59,.035,10,48),gold);
    udengPiping.rotation.x=Math.PI/2;udengPiping.position.set(0,1.14,.02);head.add(udengPiping);
    // Front wrapped band sits directly along the crown, sloping gently across the forehead.
    const bandShape=new THREE.Shape();
    bandShape.moveTo(-.60,1.13);bandShape.quadraticCurveTo(-.48,1.34,-.25,1.37);
    bandShape.lineTo(.34,1.43);bandShape.quadraticCurveTo(.57,1.40,.59,1.19);
    bandShape.lineTo(.48,1.15);bandShape.lineTo(-.60,1.13);bandShape.closePath();
    const band=new THREE.Mesh(new THREE.ShapeGeometry(bandShape),blue);band.position.z=.54;head.add(band);
    const bandTrimShape=new THREE.Shape();
    bandTrimShape.moveTo(-.56,1.13);bandTrimShape.quadraticCurveTo(-.10,1.18,.49,1.16);
    bandTrimShape.lineTo(.50,1.205);bandTrimShape.quadraticCurveTo(-.12,1.23,-.55,1.18);bandTrimShape.closePath();
    const bandTrim=new THREE.Mesh(new THREE.ShapeGeometry(bandTrimShape),gold);bandTrim.position.z=.555;head.add(bandTrim);
    // Broad, sideways folded cloth crest (not an upright oval), with a gold edge and navy inset.
    const foldShape=new THREE.Shape();
    foldShape.moveTo(-.48,1.27);foldShape.quadraticCurveTo(-.58,1.43,-.37,1.53);
    foldShape.quadraticCurveTo(-.20,1.59,.02,1.48);
    foldShape.quadraticCurveTo(.25,1.39,.46,1.45);
    foldShape.quadraticCurveTo(.39,1.28,.16,1.29);
    foldShape.quadraticCurveTo(-.18,1.34,-.48,1.27);foldShape.closePath();
    const foldGold=new THREE.Mesh(new THREE.ShapeGeometry(foldShape),gold);foldGold.position.z=.57;head.add(foldGold);
    const foldInnerShape=new THREE.Shape();
    foldInnerShape.moveTo(-.42,1.30);foldInnerShape.quadraticCurveTo(-.49,1.41,-.34,1.48);
    foldInnerShape.quadraticCurveTo(-.18,1.53,.01,1.44);
    foldInnerShape.quadraticCurveTo(.22,1.36,.39,1.40);
    foldInnerShape.quadraticCurveTo(.31,1.31,.13,1.33);
    foldInnerShape.quadraticCurveTo(-.16,1.37,-.42,1.30);foldInnerShape.closePath();
    const foldBlue=new THREE.Mesh(new THREE.ShapeGeometry(foldInnerShape),blue);foldBlue.position.z=.585;head.add(foldBlue);
    // Repeating gold batik diamond marks across the folded cloth.
    for(let i=0;i<5;i++){
      const motif=new THREE.Mesh(new THREE.CircleGeometry(.035,4),gold);
      motif.position.set(-.30+i*.145,1.405+Math.sin(i*.8)*.035,.60);motif.rotation.z=Math.PI/4;head.add(motif);
    }
    // Chest badge with high-contrast lettering, mounted clearly in front of the vest and sash.
    // Larger, clearly readable chest emblem with the exact event name.
    const badgeOuter=ball(robot,gold,[0,-.48,.535],[.405,.245,.06]);
    const badgeInner=ball(robot,blue,[0,-.48,.585],[.365,.205,.05]);
    const labelCanvas=document.createElement('canvas');labelCanvas.width=768;labelCanvas.height=320;
    const ctx=labelCanvas.getContext('2d');ctx.clearRect(0,0,768,320);
    ctx.fillStyle='#ffffff';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font='bold 142px Arial';ctx.fillText('FLS3N',384,116);
    ctx.font='bold 82px Arial';ctx.fillText('Wonotirto',384,232);
    const labelTexture=new THREE.CanvasTexture(labelCanvas);labelTexture.colorSpace=THREE.SRGBColorSpace;
    const labelMat=new THREE.MeshBasicMaterial({map:labelTexture,transparent:true,side:THREE.DoubleSide,depthTest:false});
    const labelMesh=new THREE.Mesh(new THREE.PlaneGeometry(.68,.30),labelMat);labelMesh.position.set(0,-.48,.655);labelMesh.renderOrder=10;robot.add(labelMesh);
    // Gold shoulder trims and robotic arms with waving pose
    const arms=[];
    for(const side of [-1,1]){ball(robot,gold,[side*.52,-.12,.04],[.19,.2,.19]);const pivot=new THREE.Group();pivot.position.set(side*.55,-.16,0);robot.add(pivot);ball(pivot,blue,[side*.14,-.05,.02],[.17,.19,.18]);ball(pivot,white,[side*.28,-.25,.03],[.15,.3,.15]);ball(pivot,white,[side*.3,-.49,.12],[.17,.16,.14]);for(let k=0;k<3;k++)ball(pivot,white,[side*.3+(k-1)*.075,-.58,.17],[.045,.09,.045]);arms.push(pivot);}
    // lower hover pods
    for(const side of [-1,1]){ball(robot,blue,[side*.32,-1.1,0],[.2,.16,.23]);ball(robot,cyan,[side*.32,-1.22,.04],[.14,.045,.14]);}
    const clock=new THREE.Clock();
    function animate(){requestAnimationFrame(animate);const t=clock.getElapsedTime();robot.position.y=Math.sin(t*1.5)*.055;robot.rotation.y=Math.sin(t*.7)*.12;arms[0].rotation.z=.18+Math.sin(t*1.8)*.12;arms[1].rotation.z=-.22+(root.classList.contains('open')?Math.sin(t*2)*.08:0);
      const blink=(Math.sin(t*2.3)>0.985)?0.025:1;eyes.forEach(e=>e.scale.y=.16*blink);
      const talking=speaking;mouth.scale.y=talking?(0.055+Math.abs(Math.sin(t*13))*0.055):0.025;mouth.material=talking?pink:cyan;
      renderer.render(scene,camera);}
    animate();
    const resize=()=>{const w=container.clientWidth||100,h=container.clientHeight||100;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);};new ResizeObserver(resize).observe(container);
    return renderer;
  }
  createRobot(launch.querySelector('.bot-hint')?.parentElement||launch);
  createRobot(root.querySelector('.assistant-avatar'),true);
  // Make launch control's 3D scene canvas occupy button while retaining hint text.
  const canvases=launch.querySelectorAll('canvas');canvases.forEach(c=>{c.style.position='absolute';c.style.inset='0';c.style.zIndex='0';c.style.pointerEvents='none';});
})();
