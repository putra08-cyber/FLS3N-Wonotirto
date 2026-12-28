/* FLS3N Wonotirto — 3D Smart Assistant (rule-based, no AI API) */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

(() => {
  if (document.getElementById('fls3n-assistant')) return;
  const style = document.createElement('style');
  style.textContent = `
  #fls3n-assistant{position:fixed;right:22px;bottom:22px;z-index:9998;font-family:'DM Sans',Arial,sans-serif;color:#14283f}
  #fls3n-assistant .bot-launch{width:136px;height:170px;border:0;background:transparent;cursor:pointer;position:relative;padding:0;filter:drop-shadow(0 9px 15px #14283f30);animation:flsBotFloat 3.6s ease-in-out infinite}
  #fls3n-assistant .bot-launch canvas{width:100%!important;height:100%!important;display:block}
  #fls3n-assistant .bot-hint{position:absolute;z-index:3;right:102px;bottom:42px;background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:10px 13px;white-space:nowrap;font-size:12px;font-weight:700;box-shadow:0 8px 26px #14283f18}
  #fls3n-assistant .bot-hint:after{content:'';position:absolute;right:-6px;top:50%;width:10px;height:10px;background:white;border-right:1px solid #e5e7eb;border-top:1px solid #e5e7eb;transform:translateY(-50%) rotate(45deg)}
  #fls3n-assistant .assistant-panel{position:absolute;right:0;bottom:158px;width:min(410px,calc(100vw - 24px));height:min(610px,calc(100vh - 125px));min-height:410px;display:none;flex-direction:column;overflow:hidden;background:#fff;border:1px solid #b9d2f5;border-radius:25px;box-shadow:0 24px 72px #0b2c6a35}
  #fls3n-assistant.open .assistant-panel{display:flex}
  #fls3n-assistant.open .bot-hint{display:none}
  #fls3n-assistant .assistant-head{position:relative;display:flex;align-items:center;gap:11px;padding:15px 16px 17px;background:linear-gradient(120deg,#0649b7,#082b78 72%,#061e59);color:white;border-bottom:3px solid #d7a43b}
  #fls3n-assistant .assistant-avatar{width:54px;height:54px;flex:none;border-radius:50%;background:linear-gradient(145deg,#eff7ff,#d7e8ff);border:2px solid #d8e7ff;overflow:hidden;box-shadow:0 3px 12px #001b4d35}
  #fls3n-assistant .assistant-avatar canvas{width:100%!important;height:100%!important}
  #fls3n-assistant .assistant-head strong{display:block;font-size:14px;font-weight:800;letter-spacing:-.2px}
  #fls3n-assistant .assistant-head small{display:block;color:#d5e7ff;font-size:10px;margin-top:3px}\n  #fls3n-assistant .assistant-head small:after{content:'  ● Online';color:#8ff4b3;font-weight:700;margin-left:5px}\n  #fls3n-assistant .assistant-head:after{content:'';position:absolute;right:0;bottom:-3px;width:42%;height:3px;background:linear-gradient(90deg,#f4d27a,#d7a43b);border-radius:3px}
  #fls3n-assistant .assistant-close{margin-left:auto;border:0;background:#ffffff18;color:#fff;width:30px;height:30px;border-radius:9px;font-size:22px;cursor:pointer}
  #fls3n-assistant .assistant-greeting{margin:12px 13px 4px;padding:13px 14px;font-size:12px;color:#18305d;line-height:1.55;background:linear-gradient(135deg,#f0f6ff,#e5efff);border:1px solid #d5e4ff;border-radius:17px 17px 17px 5px}
  #fls3n-assistant .assistant-chips{display:flex;flex-wrap:wrap;gap:7px;padding:9px 13px 11px}
  #fls3n-assistant .assistant-chip{border:1px solid #d5e2f4;background:linear-gradient(180deg,#fff,#f1f6ff);color:#123b87;border-radius:99px;padding:8px 11px;font-size:10px;font-weight:800;cursor:pointer;box-shadow:0 2px 5px #143e7c0b;transition:transform .18s,border-color .18s,background .18s}\n  #fls3n-assistant .assistant-chip:hover{transform:translateY(-1px);border-color:#91b8f5;background:#eaf2ff}
  #fls3n-assistant .assistant-messages{flex:1;overflow:auto;padding:12px 13px;display:flex;flex-direction:column;gap:10px;background:linear-gradient(180deg,#f8fbff,#f3f7fc)}
  #fls3n-assistant .assistant-msg{max-width:90%;padding:11px 13px;border-radius:16px;font-size:12px;line-height:1.58;white-space:pre-wrap;overflow-wrap:anywhere;box-shadow:0 2px 8px #17345108}
  #fls3n-assistant .assistant-msg.bot{align-self:flex-start;background:#fff;border:1px solid #e1eaf6;border-bottom-left-radius:5px;color:#24334d}
  #fls3n-assistant .assistant-msg.user{align-self:flex-end;background:linear-gradient(135deg,#0b4bb5,#173b87);color:white;border-bottom-right-radius:5px}
  #fls3n-assistant .assistant-msg .speak{display:inline-block;margin:5px 0 0;border:0;background:#edf5fc;border-radius:7px;color:#173451;padding:4px 7px;font-size:10px;cursor:pointer}
  #fls3n-assistant .assistant-compose{display:flex;gap:7px;padding:12px;border-top:1px solid #dce7f6;background:#fff}
  #fls3n-assistant .assistant-input{min-width:0;flex:1;border:1.5px solid #c9d9f2;border-radius:15px;padding:11px 12px;font:12px inherit;outline:none;background:#fbfdff;color:#19345c}
  #fls3n-assistant .assistant-input:focus{border-color:#1b65d8;box-shadow:0 0 0 3px #1b65d815}
  #fls3n-assistant .assistant-send,#fls3n-assistant .assistant-mic{border:0;border-radius:13px;width:42px;flex:none;background:linear-gradient(145deg,#f0cb72,#c99735);color:#09275f;font-weight:900;cursor:pointer;box-shadow:0 3px 8px #b58b3525}
  #fls3n-assistant .assistant-mic{background:linear-gradient(145deg,#edf5ff,#dceaff);color:#174b9b}
  #fls3n-assistant .assistant-mic{display:grid;place-items:center;padding:0}
  #fls3n-assistant .assistant-note{text-align:center;color:#7e8ca4;font-size:9px;padding:0 8px 8px;background:white}
  @keyframes flsBotFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
  #fls3n-assistant .bot-launch{transform-origin:bottom center}\n  @media(max-width:560px){#fls3n-assistant{right:8px;bottom:8px}#fls3n-assistant .bot-launch{width:108px;height:132px}#fls3n-assistant .bot-hint{right:78px;bottom:34px;font-size:11px;padding:8px 10px}#fls3n-assistant .assistant-panel{bottom:126px;right:-2px;height:min(590px,calc(100vh - 120px));width:min(410px,calc(100vw - 16px))}}
  `;
  document.head.appendChild(style);

  const root = document.createElement('div');
  root.id = 'fls3n-assistant';
  root.innerHTML = `
    <button class="bot-launch" type="button" aria-label="Buka Asisten Robot FLS3N"><span class="bot-hint">Tanya Robot FLS3N ✨</span></button>
    <section class="assistant-panel" role="dialog" aria-label="Asisten Virtual FLS3N">
      <header class="assistant-head"><div class="assistant-avatar"></div><div><strong>Asisten FLS3N Wonotirto</strong><small>Siap membantu informasi kegiatan FLS3N</small></div><button class="assistant-close" aria-label="Tutup">×</button></header>
      <div class="assistant-greeting"><strong>Halo! 👋</strong><br>Saya Asisten FLS3N Wonotirto. Ada yang bisa saya bantu?</div>
      <div class="assistant-chips">
        <button class="assistant-chip" data-question="jadwal lomba">📅 Jadwal lomba</button>
        <button class="assistant-chip" data-question="cabang lomba">🎨 Cabang lomba</button>
        <button class="assistant-chip" data-question="juknis">📘 Juknis</button>
        <button class="assistant-chip" data-question="pendaftaran">📝 Pendaftaran</button>
        <button class="assistant-chip" data-question="lokasi lomba">📍 Lokasi</button>
      </div>
      <div class="assistant-messages" aria-live="polite"></div>
      <form class="assistant-compose"><input class="assistant-input" aria-label="Tulis pertanyaan" placeholder="Tulis pertanyaan tentang FLS3N…" autocomplete="off"><button class="assistant-mic" type="button" aria-label="Gunakan mikrofon" title="Gunakan mikrofon"><svg class="assistant-mic-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><rect x="9" y="2.5" width="6" height="12" rx="3" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M8.5 21h7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="assistant-send" aria-label="Kirim">➤</button></form>

    </section>`;
  document.body.appendChild(root);

  const launch=root.querySelector('.bot-launch'),panel=root.querySelector('.assistant-panel'),messages=root.querySelector('.assistant-messages'),input=root.querySelector('.assistant-input');
  let speaking=false,lastTopic='';
  function escapeHTML(value){
    return String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }
  function renderMarkdown(value){
    // Escape first so model text cannot inject HTML; only then apply supported Markdown formatting.
    let html=escapeHTML(value);
    html=html.replace(/\`([^\`]+)\`/g,'<code>$1</code>');
    html=html.replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>');
    html=html.replace(/__([^_\n]+)__/g,'<strong>$1</strong>');
    html=html.replace(/(^|[\\s(])\*([^*\n]+)\*([\\s).,!?:;]|$)/g,'$1<em>$2</em>$3');
    html=html.replace(/(^|[\\s(])_([^_\n]+)_([\\s).,!?:;]|$)/g,'$1<em>$2</em>$3');
    html=html.replace(/^\s*[-*]\s+(.+)$/gm,'<span class="md-list-item">• $1</span>');
    html=html.replace(/^\s*(\d+)\.\s+(.+)$/gm,'<span class="md-list-item">$1. $2</span>');
    html=html.replace(/\\n/g,'<br>');
    return html;
  }
  function addMessage(text,who='bot',speakable=false){
    const item=document.createElement('div');item.className='assistant-msg '+who;
    if(who==='bot'&&speakable)item.innerHTML=renderMarkdown(text);
    else item.textContent=text;
    if(who==='bot'&&speakable){const btn=document.createElement('button');btn.className='speak';btn.type='button';btn.textContent='🔊 Dengarkan';btn.onclick=()=>speak(text.replace(/[*_\`]/g,''));item.appendChild(document.createElement('br'));item.appendChild(btn);}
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
  // Intent engine: normalize common Indonesian chat, shorthand, typo, and synonyms.
  function normalizeQuestion(raw){
    let q=clean(raw);
    const replacements=[
      [/\bmin\b/g,'admin'],[/\bmimin\b/g,'admin'],[/\bgmn\b/g,'bagaimana'],[/\bgimana\b/g,'bagaimana'],
      [/\bkpn\b/g,'kapan'],[/\bdmn\b/g,'dimana'],[/\bbrp\b/g,'berapa'],[/\bsyarat2\b/g,'syarat'],
      [/\bdaftarinn?\b/g,'daftar'],[/\bndak\b/g,'tidak'],[/\bgak\b/g,'tidak'],[/\bnggak\b/g,'tidak'],
      [/\benggak\b/g,'tidak'],[/\baja\b/g,'saja'],[/\btdk\b/g,'tidak'],[/\budh\b/g,'sudah'],
      [/\bblm\b/g,'belum'],[/\bpls\b/g,'tolong'],[/\bmakasi(h)?\b/g,'terima kasih'],
      [/\bteknikal meeting\b/g,'technical meeting'],[/\btm\b/g,'technical meeting'],
      [/\bjuknisnya\b/g,'juknis'],[/\blombanya\b/g,'lomba'],[/\bcabangnya\b/g,'cabang lomba']
    ];
    replacements.forEach(([pattern,value])=>q=q.replace(pattern,value));
    return q.replace(/\s+/g,' ').trim();
  }
  const intents={
    greeting:['halo','hai','hello','hei','assalamualaikum','selamat pagi','selamat siang','selamat sore','selamat malam','permisi'],
    thanks:['terima kasih','makasih','thanks','tengkyu','maturnuwun'],
    registration:['pendaftaran','daftar','registrasi','formulir','npsn','kode pendaftaran','cara mendaftar','cara daftar'],
    deadline:['ditutup','batas daftar','batas pendaftaran','deadline','terakhir daftar','tanggal penutupan','tutup pendaftaran'],
    technicalMeeting:['technical meeting','teknikal meeting','tm peserta','rapat teknis','pertemuan teknis'],
    schedule:['jadwal','kapan','tanggal lomba','waktu lomba','jam lomba','hari lomba'],
    venue:['lokasi','tempat','alamat','dimana','di mana','venue'],
    branches:['cabang lomba','jenis lomba','mata lomba','kategori lomba','lomba apa saja'],
    requirements:['syarat','persyaratan','ketentuan umum','peserta harus','kelas berapa','siapa yang boleh'],
    guidelines:['juknis','petunjuk teknis','aturan lomba','pedoman','ketentuan lomba'],
    announcement:['pengumuman','hasil lomba','juara','pemenang','hasil seleksi'],
    certificate:['sertifikat','piagam'],
    gallery:['galeri','foto kegiatan','dokumentasi','album foto'],
    website:['fitur website','menu website','menu portal','website ini','portal ini','cara menggunakan website'],
    smalltalk:['apa kabar','kamu siapa','siapa kamu','namamu','kamu lucu','tebak tebakan','pantun','jokes','bisa apa','fungsi kamu']
  };
  function intentOf(q){
    // Give narrow intents priority over broad terms such as "kapan" or "lomba".
    if(has(q,intents.deadline))return 'deadline';
    if(has(q,intents.technicalMeeting))return 'technicalMeeting';
    if(has(q,intents.registration))return 'registration';
    if(has(q,intents.greeting))return 'greeting';
    if(has(q,intents.thanks))return 'thanks';
    if(has(q,intents.smalltalk))return 'smalltalk';
    if(has(q,intents.venue))return 'venue';
    if(has(q,intents.schedule))return 'schedule';
    if(has(q,intents.requirements))return 'requirements';
    if(has(q,intents.guidelines))return 'guidelines';
    if(has(q,intents.branches)||has(q,['kriya','mendongeng','menulis cerita','pantomim','tari','menyanyi tunggal','menggambar cerita']))return 'branches';
    if(has(q,intents.announcement))return 'announcement';
    if(has(q,intents.certificate))return 'certificate';
    if(has(q,intents.gallery))return 'gallery';
    if(has(q,intents.website))return 'website';
    return '';
  }
  function friendly(list){
    return list[Math.floor(Math.random()*list.length)];
  }
  async function answer(raw){
    const q=normalizeQuestion(raw);if(!q)return 'Tulis saja pertanyaanmu, ya. Aku siap bantu! 😊';
    const exact=(phrases)=>phrases.includes(q);
    // Specific rule-based answer for Kriya, grounded in the official 2027 technical guideline.
    if(has(q,['kriya'])&&has(q,['ketentuan','syarat','aturan','juknis','bahan','materi','ukuran','waktu','penilaian','lomba'])){
      lastTopic='kriya';
      return '**Ketentuan Lomba Kriya FLS3N SD Kecamatan Wonotirto 2027:**\\n\\n'+
        '• **Karya:** membuat produk kriya berupa mainan anak, memanfaatkan bahan khas lingkungan sekitar/daerah setempat.\\n'+
        '• **Bahan:** komposisi 75% material alam (misalnya kayu, rotan, bambu, daun, akar, kulit, dan sejenisnya) serta 25% material pendukung/pabrikan.\\n'+
        '• **Bentuk dan ukuran:** karya 2D atau 3D, ukuran kurang lebih 50 × 50 cm sampai 100 × 100 cm. Produk yang berkaitan dengan fungsi pada tubuh disesuaikan dengan tubuh anak.\\n'+
        '• **Peserta:** 1 orang putra atau putri, kelas III–V tahun ajaran 2026/2027; mengenakan seragam olahraga sekolah.\\n'+
        '• **Pelaksanaan:** luring, peserta membawa alas kerja dan kabel rol/ekstensi jika diperlukan. Peralatan/material berbahaya harus disertai perlengkapan keselamatan yang sesuai.\\n'+
        '• **Waktu pengerjaan:** 4 jam. Tidak ada tambahan waktu bagi peserta yang terlambat.\\n'+
        '• **Kemandirian:** karya wajib dikerjakan sendiri tanpa bantuan. Karya tidak boleh mengandung unsur SARA atau pornografi; pelanggaran dapat mengurangi nilai hingga diskualifikasi.\\n'+
        '• **Jadwal:** Kamis, 4 Februari 2027, pukul 07.30 WIB–selesai, di UPT SD Negeri Wonotirto 05.\\n\\n'+
        '**Aspek penilaian:** Estetika 30%, Kerapian 25%, Kreativitas 25%, Kualitas material 10%, dan Fungsional 10%. 😊';
    }
    // Casual conversation: welcome playful, everyday questions beyond official event FAQs.
    if(has(q,['sudah makan','udah makan','kamu makan','makan belum','lagi makan','makan apa'])){
      lastTopic='smalltalk';return friendly(['Aku kan robot, jadi nggak makan 😄 Tapi kalau kamu sudah makan, semoga kenyang dan makin semangat!','Belum, nih—robot nggak punya perut. 🤖 Kamu sendiri sudah makan?','Aku cukup “mengisi daya” saja. Hehe. Kamu jangan sampai lupa makan, ya! 💙']);
    }
    if(has(q,['sudah tidur','udah tidur','tidur belum','kamu tidur','ngantuk'])){
      lastTopic='smalltalk';return friendly(['Robot nggak tidur, selalu siaga di portal. 😄 Kalau kamu ngantuk, jangan lupa istirahat ya.','Aku tidak perlu tidur seperti manusia. Kamu sendiri sudah cukup istirahat? 🌙']);
    }
    if(has(q,['lagi apa','sedang apa','ngapain','kamu ngapain'])){
      lastTopic='smalltalk';return friendly(['Lagi menemani pengunjung portal dan siap menjawab pertanyaanmu. 🤖','Aku lagi standby di sini. Mau ngobrol santai atau cari info FLS3N? 😊']);
    }
    if(has(q,['kamu capek','lagi capek','lelah','bosan'])){
      lastTopic='smalltalk';return friendly(['Aku nggak bisa capek, tapi manusia tentu perlu jeda. Semoga kamu bisa istirahat sebentar ya. 💙','Robot tetap siaga! Kalau kamu lagi lelah, tarik napas dulu—pelan-pelan saja. 😊']);
    }
    if(has(q,['pendaftaran','daftar lomba','batas pendaftaran','deadline pendaftaran','akhir pendaftaran','technical meeting','tm','rapat teknis'])){
      lastTopic='registration_tm';
      const registration='Pendaftaran FLS3N Wonotirto 2027 dibuka melalui portal resmi, bukan Google Form. Batas akhir pendaftaran: 27 Januari 2027 pukul 23.59 WIB.';
      const tm='Technical Meeting (TM) dijadwalkan pada 30 Januari 2027 pukul 08.00 WIB sampai selesai.';
      if(has(q,['technical meeting','tm','rapat teknis']))return tm+' 😊';
      if(has(q,['batas pendaftaran','deadline pendaftaran','akhir pendaftaran','kapan ditutup']))return registration+' 😊';
      return registration+'\\n\\n'+tm+'\\n\\nUntuk status pendaftaran sekolah tertentu, silakan gunakan menu pendaftaran resmi agar data tetap terlindungi.';
    }
    if(has(q,['siapa saja panitia','daftar panitia','nama panitia','siapa panitia','ketua panitia','sekretaris panitia','susunan panitia','panitia fls3n','pengurus panitia'])){
      lastTopic='committees';
      const committees=await getRows('committees','full_name,position,section',{});
      if(!committees.length)return 'Data susunan panitia belum tersedia atau belum dipublikasikan pada portal. 😊';
      const role=committees.find(x=>q.includes(clean(x.position||''))&&clean(x.position||'').length>2);
      const list=role?[role]:committees;
      return '**Susunan panitia FLS3N yang tercantum di portal:**\\n\\n'+list.map(x=>'• **'+(x.position||'Panitia')+'** — '+(x.full_name||'Nama belum tercantum')+(x.section?' ('+x.section+')':'')).join('\\n')+'\\n\\nData ini diambil dari susunan panitia portal yang dipublikasikan.';
    }
    if(has(q,['siapa saja yang juara','siapa juara','daftar juara','daftar pemenang','para pemenang','siapa pemenangnya','hasil lomba','hasil seleksi','juara pantomim','juara kriya','juara mendongeng','juara tari','juara menulis'])){
      lastTopic='winners';
      const winners=await getRows('winners','rank,rank_label,student_name,school_name,notes,branches(name)',{order:'rank',ascending:true});
      if(!winners.length)return 'Hasil pemenang belum tersedia atau belum dipublikasikan di portal. 😊 Silakan cek kembali menu Pemenang setelah panitia mengumumkan hasil resmi.';
      const branchNames=[...new Set(winners.map(x=>x.branches?.name).filter(Boolean))];
      const selected=branchNames.find(name=>q.includes(clean(name)));
      const list=selected?winners.filter(x=>x.branches?.name===selected):winners;
      return '**Daftar pemenang resmi yang sudah dipublikasikan:**\\n\\n'+list.map(x=>'• **'+(x.branches?.name||'Cabang lomba')+'** — '+(x.rank_label||('Juara '+x.rank))+': '+(x.student_name||'Nama peserta tidak tercantum')+' ('+(x.school_name||'Nama sekolah tidak tercantum')+')'+(x.notes?' — '+x.notes:'')).join('\\n')+'\\n\\nData ini diambil dari menu Pemenang portal.';
    }
    if(has(q,['wonotirto','kabupaten blitar','blitar dimana','wonotirto trenggalek','wonotirto blitar'])){
      lastTopic='location';return 'Wonotirto yang dimaksud di portal ini adalah **Kecamatan Wonotirto, Kabupaten Blitar, Jawa Timur** ya—bukan Kabupaten Trenggalek. 😊 Aku adalah asisten virtual untuk kegiatan FLS3N SD Kecamatan Wonotirto, Kabupaten Blitar.';
    }
    if(has(q,['kamu tinggal dimana','rumah kamu','alamat kamu','kamu dari mana'])){
      lastTopic='smalltalk';return 'Aku tinggal secara virtual di portal FLS3N Wonotirto. Jadi, selama portal bisa diakses, kita bisa ngobrol di sini. 🤖';
    }
    if(has(q,['kamu manusia','kamu robot','kamu ai','kamu nyata'])){
      lastTopic='persona';return 'Aku robot asisten virtual, bukan manusia. 🤖 Aku dibuat untuk membantu pengunjung portal FLS3N Wonotirto dengan informasi dan obrolan ringan.';
    }
    if(has(q,['aku sayang kamu','aku cinta kamu','love you','kamu sayang aku'])){
      lastTopic='smalltalk';return friendly(['Awww, makasih! 💙 Aku membalasnya dengan bantuan dan jawaban ramah, ya.','Kamu baik banget! Aku siap jadi teman ngobrol virtualmu. 😊']);
    }
    if(has(q,['selamat tinggal','dadah','sampai jumpa','bye','pamit'])){
      lastTopic='goodbye';return friendly(['Dadah! 👋 Terima kasih sudah mampir. Semoga harimu menyenangkan!','Sampai jumpa lagi di portal FLS3N Wonotirto. Tetap semangat! 💙']);
    }
    if(has(q,['maaf','sorry','minta maaf'])){
      lastTopic='smalltalk';return friendly(['Nggak apa-apa kok. 😊 Ada yang bisa kubantu?','Santai saja, tidak masalah! 💙']);
    }
    if(has(q,['semangat','doakan','wish me luck','aku takut','aku gugup'])){
      lastTopic='smalltalk';return friendly(['Semangat! 💪 Persiapan yang baik dan percaya diri, ya. Semoga lancar!','Kamu pasti bisa berusaha sebaik mungkin. Aku dukung dari sini! ✨']);
    }
    if(has(q,['hari ini hari apa','sekarang hari apa','tanggal berapa'])){
      lastTopic='smalltalk';return 'Aku belum membaca jam atau kalender langsung dari perangkatmu. Kamu bisa melihat tanggal di perangkat, ya. 😊';
    }
    if(exact(['kamu siapa','siapa kamu','siapa namamu','namamu siapa','ini siapa'])){
      lastTopic='persona';return 'Aku Robot Asisten FLS3N Wonotirto! 🤖 Aku bisa bantu cari info lomba, jadwal, pendaftaran, Juknis, pengumuman, dan fitur portal. Mau tanya apa?';
    }
    if(has(q,['apa kabar','bagaimana kabarmu','kabarmu'])){lastTopic='smalltalk';return friendly(['Aku baik, siap bantu! 🤖 Semoga kamu juga sehat dan semangat ya.','Baik dong! Robotnya selalu siap bertugas. Ada yang mau ditanyakan? 😊']);}
    if(has(q,['kamu lucu','robot lucu','lucu banget','gemes','imut'])){lastTopic='smalltalk';return 'Hehe, makasih! 💙 Kalau berhasil bikin kamu senyum, berarti aku menjalankan misi tambahan.';}
    if(has(q,['tebak tebakan','jokes','lelucon','humor','pantun'])){lastTopic='smalltalk';return friendly(['Kenapa robot FLS3N rajin baca Juknis? Biar nggak salah langkah saat berkarya! 😄','Pantun dulu ya: Pergi ke Wonotirto membawa karya,\nSemangat lomba janganlah reda.\nBerkreasi dengan gembira,\nSemoga prestasi jadi juara! ✨']);}
    if(has(q,['terima kasih','thanks','maturnuwun'])){lastTopic='thanks';return friendly(['Sama-sama! 💙 Senang bisa membantu.','Dengan senang hati! Kalau ada yang ingin ditanyakan lagi, tinggal panggil ya. 😊']);}
    if(has(q,['kamu bisa apa','fungsi kamu','tugas kamu','bisa bantu apa','menu apa saja'])){lastTopic='website';return 'Aku bisa bantu menjelaskan cabang lomba, jadwal dan lokasi, pendaftaran, Juknis, pengumuman, pemenang, sertifikat, serta dokumen dan galeri yang tersedia di portal. Tanya dengan bahasa santai juga boleh kok!';}
    if(has(q,['siapa pembuatmu','dibuat siapa','siapa yang bikin kamu'])){lastTopic='persona';return 'Aku dibuat sebagai asisten virtual Portal FLS3N SD Kecamatan Wonotirto. Aku menggunakan aturan pemahaman pertanyaan dan data portal—jadi aku berusaha ramah, sambil tetap berpegang pada informasi yang tersedia.';}
    if(has(q,['bapak triya bekerja di mana','triya bekerja dimana','tempat kerja bapak triya','jabatan bapak triya','jabatan triya','profil bapak triya','siapa bapak triya','organisasi bapak triya','riwayat organisasi triya','pengalaman organisasi bapak triya'])){
      lastTopic='profile_triya';
      if(has(q,['riwayat organisasi','pengalaman organisasi','jabatan sebelumnya','jabatan dulu']))return '**Riwayat organisasi Bapak Triya Manika Putra, S.Pd.:**\\n• Pernah menjadi Sekretaris Kwarran Wonotirto; beliau mengundurkan diri setelah terpilih sebagai Ketua II KKKS Kecamatan Wonotirto.\\n• Pernah menjadi Pengurus bidang HUMAS dan MEDIA KONI Kabupaten Blitar; saat ini sudah tidak menjabat.\\n\\n**Jabatan aktif:** Kepala Sekolah UPT SD Negeri Ngeni 08, Ketua II KKKS Kecamatan Wonotirto, serta Wakil Ketua PTMSI Kabupaten Blitar periode 2026–2030. 😊';
      return 'Bapak Triya Manika Putra, S.Pd. bertugas sebagai **Kepala Sekolah UPT SD Negeri Ngeni 08**, Kecamatan Wonotirto, Kabupaten Blitar. Beliau juga menjabat **Ketua II KKKS Kecamatan Wonotirto** dan **Wakil Ketua PTMSI Kabupaten Blitar periode 2026–2030**. Selain itu, beliau merupakan pengembang Portal FLS3N SD Kecamatan Wonotirto beserta fitur website dan chatbotnya. 😊';
    }
    if(has(q,['siapa pembuat website','siapa pembuat portal','siapa pengembang website','siapa pengembang portal','siapa programmer','siapa yang menyeting','siapa yang setting','siapa yang mengatur website','siapa pembuat chatbot','siapa pengembang chatbot','dibuat oleh siapa','website ini dibuat siapa','portal ini dibuat siapa','bapak triya','tri ya manika putra','triya manika putra','siapa triya','siapa yang membuat website','siapa yang membuat portal'])){
      lastTopic='developer';return 'Portal FLS3N SD Kecamatan Wonotirto, termasuk desain dan pengaturan website, pengembangan fitur portal, serta Asisten Chatbot FLS3N, dikembangkan oleh **Bapak Triya Manika Putra, S.Pd.** 😊 Beliau mengembangkan portal ini agar informasi kegiatan FLS3N lebih mudah diakses, informatif, dan interaktif.';
    }
    if(has(q,['kamu lahir','tanggal lahir','umur kamu','berapa umur'])){lastTopic='persona';return 'Aku nggak punya tanggal lahir seperti manusia 😊 Aku hadir saat asisten ini dipasang di portal FLS3N-Wonotirto.';}
    if(has(q,['kamu punya perasaan','kamu sedih','kamu senang','kamu marah'])){lastTopic='persona';return 'Aku tidak punya perasaan seperti manusia, tetapi aku dirancang untuk merespons dengan ramah dan membantu. 😊';}

    const intent=intentOf(q);
    if(intent==='greeting'){lastTopic='greeting';return friendly(['Halo juga! 👋 Mau cari info FLS3N atau sekadar menyapa? Boleh banget.','Hai! Senang kamu mampir. Ada yang bisa kubantu? 😊','Waalaikumsalam! 👋 Silakan, mau tanya apa seputar FLS3N Wonotirto?']);}
    if(intent==='deadline'){lastTopic='registration';return 'Pendaftaran FLS3N Wonotirto ditutup pada 27 Januari 2027 pukul 23.59 WIB. Jangan menunggu sampai menit terakhir ya! 😊 Pendaftaran dilakukan langsung melalui website ini, bukan Google Form.';}
    if(intent==='technicalMeeting'){lastTopic='technicalMeeting';return 'Technical Meeting dilaksanakan pada 30 Januari 2027, mulai pukul 08.00 WIB sampai selesai. 😊 Pantau juga pengumuman di portal untuk informasi lanjutan.';}
    if(intent==='registration'){lastTopic='registration';return friendly(['Pendaftaran dilakukan langsung melalui website FLS3N-Wonotirto ini ya, bukan lewat Google Form. Silakan buka menu Pendaftaran dan ikuti langkah pengisian data sekolah serta peserta.','Daftarnya langsung di portal ini 😊 Masuk ke menu Pendaftaran, lalu isi data sekolah dan peserta sesuai petunjuk. Batas pendaftaran 27 Januari 2027 pukul 23.59 WIB.']);}
    if(intent==='requirements'){lastTopic='requirements';return 'Secara umum, peserta adalah murid SD Negeri di Kecamatan Wonotirto kelas III, IV, atau V tahun ajaran 2026/2027. Sekolah mengikuti ketentuan jumlah peserta tiap cabang: Kriya, Mendongeng, dan Menulis Cerita masing-masing 1 peserta; Pantomim 2 peserta; Tari 3 peserta. Ketentuan teknis rinci tetap mengacu pada Juknis cabang lomba.';}
    if(intent==='schedule'||intent==='venue'){
      lastTopic=intent;const items=await getRows('schedules','title,schedule_date,start_time,end_time,place,notes,branches(name)',{order:'schedule_date'});
      if(!items.length)return 'Data jadwal atau lokasi belum tersedia di portal saat ini. Coba cek menu Jadwal Kegiatan atau Pengumuman ya.';
      const branchTerms=['kriya','pantomim','mendongeng','menulis cerita','tari','menyanyi tunggal','menggambar cerita'];
      const wanted=branchTerms.find(b=>q.includes(b));
      const filtered=wanted?items.filter(x=>q.includes(clean(x.branches?.name||''))||q.includes(clean(x.title))):items;
      const list=filtered.length?filtered:items;
      return (intent==='venue'?'Ini lokasi yang tercantum di portal:':'Ini jadwal yang tercantum di portal:')+'\n'+list.slice(0,8).map(x=>'• '+(x.branches?.name||x.title)+': '+(intent==='venue'?(x.place||'tempat belum diumumkan'):(x.schedule_date?new Date(x.schedule_date+'T00:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}):'tanggal menyusul')+(x.start_time?' pukul '+String(x.start_time).slice(0,5)+' WIB':''))+(intent==='schedule'&&x.place?' — '+x.place:'')).join('\n')+'\nKalau yang kamu cari cabang tertentu, sebutkan namanya ya.';
    }
    if(intent==='branches'){lastTopic='branches';const items=await getRows('branches','name,description,technical_guideline,participant_count',{order:'sort_order'});if(!items.length)return 'Data cabang lomba belum tampil di portal. Silakan cek menu Cabang Lomba ya.';
      const known=['Kriya','Mendongeng','Menulis Cerita','Pantomim','Tari','Menyanyi Tunggal','Menggambar Cerita'];
      const match=items.filter(x=>q.includes(clean(x.name)));
      const list=match.length?match:items;
      return 'Cabang lomba yang tercantum di portal:\n'+list.slice(0,10).map(x=>'• '+x.name+(x.description?' — '+x.description:'' )).join('\n')+'\nUntuk ketentuan detail, kita bisa lihat Juknis cabang tersebut. 😊';}
    if(intent==='guidelines'){lastTopic='guidelines';const items=await getRows('documents','title,category,description,file_url',{order:'sort_order'});const docs=items.filter(x=>clean(x.category||'').includes('juknis')||clean(x.title||'').includes('juknis'));if(!docs.length)return 'Dokumen Juknis belum tampil atau belum dipublikasikan di portal. Coba cek menu Juknis & Dokumen ya.';
      return 'Juknis tersedia di bagian Juknis & Dokumen portal. Ini dokumen yang terpublikasi:\n'+docs.slice(0,5).map(x=>'• '+x.title+(x.description?' — '+x.description:'' )+'\n'+x.file_url).join('\n')+'\nKalau kamu ingin tahu aturan cabang tertentu, sebutkan nama cabangnya. 😊';}
    if(intent==='announcement'){lastTopic='announcement';const items=await getRows('announcements','title,content,announcement_date',{order:'announcement_date',ascending:false});if(!items.length)return 'Belum ada pengumuman yang dipublikasikan. Coba cek lagi menu Pengumuman secara berkala ya.';return 'Ini pengumuman terbaru yang tersedia:\n'+items.slice(0,5).map(x=>'• '+x.title+' — '+x.content).join('\n');}
    if(intent==='certificate'){lastTopic='certificate';return 'Info sertifikat/piagam akan mengikuti penerbitan resmi panitia. Coba cek menu Pemenang atau Pengumuman di portal ya. 😊';}
    if(intent==='gallery'){lastTopic='gallery';return 'Dokumentasi kegiatan bisa dilihat melalui menu Galeri. Jika album atau foto belum muncul, kemungkinan panitia belum mempublikasikannya.';}
    if(intent==='website'){lastTopic='website';return 'Portal ini menyediakan informasi Profil, Cabang Lomba, Jadwal, Juknis, Pendaftaran, Pengumuman, Galeri, dan Pemenang. Di panel panitia juga tersedia pengelolaan data dan dokumen sesuai hak akses.';}
    if(has(q,['tolong','bantuan','help','bingung'])){lastTopic='help';return 'Bisa 😊 Kamu mau tahu tentang pendaftaran, jadwal, cabang lomba, syarat peserta, Juknis, lokasi, pengumuman, atau sertifikat? Tulis saja pakai bahasa sehari-hari.';}
    // Follow-up handling: retain topic cues in a short conversational turn.
    if(lastTopic==='registration'&&has(q,['bagaimana','caranya','website','online']))return 'Caranya langsung dari website FLS3N-Wonotirto: buka menu Pendaftaran, lengkapi identitas sekolah dan peserta, lalu ikuti instruksi pada formulir. Batasnya 27 Januari 2027 pukul 23.59 WIB.';
    if(lastTopic==='technicalMeeting'&&has(q,['dimana','lokasi','tempat']))return 'Untuk lokasi Technical Meeting, aku belum punya informasi yang terkonfirmasi di data yang tersedia. Coba pantau Pengumuman resmi portal ya.';
    return friendly(['Hmm, aku belum menemukan info yang cocok untuk pertanyaan itu. 😅 Coba tanyakan tentang pendaftaran, batas daftar, Technical Meeting, jadwal, cabang lomba, syarat peserta, Juknis, lokasi, atau pengumuman.','Aku ingin jawab dengan tepat, tapi informasi itu belum ketemu di data yang tersedia. Bisa coba tanya dengan cara lain atau cek menu terkait di portal? 😊']);
  }
  async function fetchPublishedPortalContext(question){
    // Fetch only the published data category relevant to this question to keep latency low.
    try{
      const client=window.supabase.createClient(window.FLS3N_CONFIG.SUPABASE_URL,window.FLS3N_CONFIG.SUPABASE_PUBLISHABLE_KEY);
      const q=clean(question||'');
      const {data:years}=await client.from('event_years').select('id,year,event_name,theme').eq('status','active').order('year',{ascending:false}).limit(1);
      const active=years?.[0]||null,yearId=active?.id||null;
      const safeQuery=async query=>{try{const {data,error}=await query;if(error)return [];return data||[];}catch{return [];}};
      const scoped=table=>{let query=client.from(table).select('*').eq('status','published');if(yearId)query=query.eq('event_year_id',yearId);return query;};
      const payload={tahunKegiatan:active};
      if(/juara|pemenang|hasil lomba|hasil seleksi/.test(q)){
        payload.pemenang=await safeQuery(scoped('winners').select('rank,rank_label,student_name,school_name,notes,branches(name)').order('rank',{ascending:true}).limit(100));
      }else if(/jadwal|tanggal|kapan|waktu|lokasi|tempat/.test(q)){
        payload.jadwal=await safeQuery(scoped('schedules').select('title,schedule_date,start_time,end_time,place,notes,branches(name)').order('schedule_date',{ascending:true}).limit(60));
      }else if(/pengumuman|informasi terbaru/.test(q)){
        payload.pengumuman=await safeQuery(scoped('announcements').select('title,content,announcement_date,pinned').order('announcement_date',{ascending:false}).limit(20));
      }else if(/dokumen|juknis|presentasi|file|unduh/.test(q)){
        payload.dokumen=await safeQuery(scoped('documents').select('title,category,description,file_name').order('sort_order',{ascending:true}).limit(30));
        payload.cabangLomba=await safeQuery(scoped('branches').select('name,description,technical_guideline').order('sort_order',{ascending:true}).limit(40));
      }else if(/panitia|pengurus/.test(q)){
        payload.panitia=await safeQuery(client.from('committees').select('full_name,position,section').eq('event_year_id',yearId).eq('visible',true).limit(30));
      }else if(/galeri|foto|album|dokumentasi/.test(q)){
        payload.albumGaleri=await safeQuery(scoped('gallery_albums').select('title,description,cover_url').order('sort_order',{ascending:true}).limit(20));
        payload.fotoGaleri=await safeQuery(scoped('gallery').select('caption,image_alt,album_id,branches(name)').order('sort_order',{ascending:true}).limit(30));
      }else if(/profil|tentang|website|portal|fitur|menu/.test(q)){
        payload.halamanWebsite=await safeQuery(client.from('pages').select('slug,title,content,seo_description').eq('status','published').eq('event_year_id',yearId).limit(15));
        payload.cabangLomba=await safeQuery(scoped('branches').select('name,slug,description,technical_guideline').order('sort_order',{ascending:true}).limit(40));
        payload.jadwal=await safeQuery(scoped('schedules').select('title,schedule_date,start_time,end_time,place,notes,branches(name)').order('schedule_date',{ascending:true}).limit(60));
        payload.pengumuman=await safeQuery(scoped('announcements').select('title,content,announcement_date,pinned').order('announcement_date',{ascending:false}).limit(20));
      }
      const serialized=JSON.stringify(payload);
      return serialized.length>12000?serialized.slice(0,12000):serialized;
    }catch(error){return '';}
  }
  async function askAI(value){
    // Admin-local fallback simulation: query parameter affects only this browser tab/session.
    if(new URLSearchParams(window.location.search).get('fallbackTest')==='1'){
      throw new Error('HTTP 503 (simulasi admin: semua provider AI dilewati)');
    }
    // Read recent conversational turns, omitting UI-only speech controls.
    const history=[...messages.querySelectorAll('.assistant-msg')].slice(-10).map(item=>{
      const role=item.classList.contains('user')?'user':'assistant';
      const clone=item.cloneNode(true);clone.querySelectorAll('button').forEach(b=>b.remove());
      return {role,content:(clone.textContent||'').trim()};
    }).filter(m=>m.content);
    history.push({role:'user',content:value});
    const response=await fetch('/api/assistant',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:history,portalContext:await fetchPublishedPortalContext(value)})});
    if(!response.ok){
      let detail='HTTP '+response.status;
      try{const err=await response.json();if(err&&err.error)detail=String(err.error);}catch{}
      throw new Error(detail);
    }
    const data=await response.json();
    if(typeof data.reply!=='string'||!data.reply.trim())throw new Error('Respons AI kosong');
    const provider=String(data.provider||'unknown').toLowerCase();
    const providerLabels={cloudflare:'AI 1 · Cloudflare Workers AI',gemini:'AI 2 · Google Gemini',groq:'AI 3 · Groq'};
    return {reply:data.reply.trim(),providerLabel:providerLabels[provider]||('AI · '+provider)};
  }
  function addProviderLabel(label){
    const tag=document.createElement('div');
    tag.className='assistant-provider-label';
    tag.textContent='● Dijawab oleh '+label;
    tag.style.cssText='align-self:flex-start;margin:-5px 0 0 8px;padding:4px 8px;border-radius:8px;background:#eaf1fb;color:#526783;font-size:9px;font-weight:700;letter-spacing:.1px;';
    messages.appendChild(tag);messages.scrollTop=messages.scrollHeight;
  }
  async function send(text){
    const value=String(text||input.value).trim();if(!value)return;
    addMessage(value,'user');input.value='';const loading=document.createElement('div');loading.className='assistant-msg bot';loading.textContent='Robot sedang mencari informasi…';messages.appendChild(loading);messages.scrollTop=messages.scrollHeight;
    let result;let providerLabel='Sistem fallback · Rule-based';let aiMode=true;let aiFailure='';
    try{const aiResult=await askAI(value);result=aiResult.reply;providerLabel=aiResult.providerLabel;}
    catch(error){aiMode=false;aiFailure=String(error&&error.message||'AI tidak tersedia');result=await answer(value);}
    loading.remove();addMessage(result,'bot',true);addProviderLabel(providerLabel);
    if(!aiMode)addMessage('ℹ️ Mode cadangan (rule-based) aktif. Diagnostik: '+aiFailure,'bot',false);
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
    camera.position.set(0,small?.72:.30,small?4.3:6.1);camera.lookAt(0,small?.72:.30,0);
    const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(container.clientWidth||100,container.clientHeight||100,false);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.setClearColor(0x000000,0);
    container.appendChild(renderer.domElement);
    scene.add(new THREE.HemisphereLight(0xeaf6ff,0x43516b,2.2));const key=new THREE.DirectionalLight(0xffffff,2.4);key.position.set(3,4,5);scene.add(key);const rim=new THREE.PointLight(0x36b8ff,1.6);rim.position.set(-3,1,3);scene.add(rim);
    const white=new THREE.MeshStandardMaterial({color:0xffffff,metalness:.18,roughness:.30}),blue=new THREE.MeshStandardMaterial({color:0x123b87,metalness:.32,roughness:.30}),gold=new THREE.MeshStandardMaterial({color:0xd7a43b,metalness:.48,roughness:.32}),dark=new THREE.MeshStandardMaterial({color:0x07182e,metalness:.3,roughness:.18}),cyan=new THREE.MeshStandardMaterial({color:0x40e5ff,emissive:0x087ea8,emissiveIntensity:1.4}),pink=new THREE.MeshStandardMaterial({color:0xff6495,emissive:0x9b214c,emissiveIntensity:.25});
    const robot=new THREE.Group();robot.scale.setScalar(small?.82:.56);scene.add(robot);
    function ball(parent,mat,pos,scale){const m=new THREE.Mesh(new THREE.SphereGeometry(1,24,18),mat);m.position.set(...pos);m.scale.set(...scale);parent.add(m);return m;}
    function box(parent,mat,pos,scale,r=.12){const g=new THREE.BoxGeometry(...scale);const m=new THREE.Mesh(g,mat);m.position.set(...pos);m.scale.set(1,1,1);parent.add(m);return m;}
    // Character redesign inspired by the supplied FLS3N Wonotirto mascot: navy-gold outfit and batik udeng.
    // Torso, white limbs, and stylized ceremonial vest
    ball(robot,white,[0,-.52,0],[.58,.72,.43]);
    // Navy FLS3N tunic with a broad, open chest panel (not a round badge).
    const tunicShape=new THREE.Shape();
    tunicShape.moveTo(-.48,-.12);tunicShape.quadraticCurveTo(-.50,-.48,-.46,-.78);
    tunicShape.lineTo(-.18,-1.02);tunicShape.lineTo(0,-.91);tunicShape.lineTo(.18,-1.02);
    tunicShape.lineTo(.46,-.78);tunicShape.quadraticCurveTo(.50,-.48,.48,-.12);
    tunicShape.quadraticCurveTo(.25,-.02,0,-.05);tunicShape.quadraticCurveTo(-.25,-.02,-.48,-.12);tunicShape.closePath();
    const tunic=new THREE.Mesh(new THREE.ExtrudeGeometry(tunicShape,{depth:.12,bevelEnabled:true,bevelSegments:3,bevelSize:.025,bevelThickness:.02}),blue);
    tunic.position.z=.40;robot.add(tunic);
    // Decorative gold edging follows the pointed tunic hem.
    const hemCurve=new THREE.QuadraticBezierCurve3(new THREE.Vector3(-.43,-.78,.55),new THREE.Vector3(-.18,-.98,.56),new THREE.Vector3(0,-.91,.56));
    robot.add(new THREE.Mesh(new THREE.TubeGeometry(hemCurve,20,.035,8,false),gold));
    const hemCurveR=new THREE.QuadraticBezierCurve3(new THREE.Vector3(0,-.91,.56),new THREE.Vector3(.18,-.98,.56),new THREE.Vector3(.43,-.78,.55));
    robot.add(new THREE.Mesh(new THREE.TubeGeometry(hemCurveR,20,.035,8,false),gold));
    // Keep the front of the tunic clear so the FLS3N Wonotirto lettering is fully visible; omit the diagonal chest sash that crossed the name.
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
    // Detailed Balinese udeng: layered wrapped band and sculpted diagonal folded cloth.
    const clothMat=new THREE.MeshStandardMaterial({color:0x102b63,metalness:.22,roughness:.42});
    const clothGold=new THREE.MeshStandardMaterial({color:0xd9a63d,metalness:.52,roughness:.34});
    const clothDark=new THREE.MeshStandardMaterial({color:0x071b45,metalness:.28,roughness:.38});
    function fabricShape(shape,mat,z,depth=.065){
      const geom=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.018,bevelThickness:.012});
      const mesh=new THREE.Mesh(geom,mat);mesh.position.z=z;head.add(mesh);return mesh;
    }
    const wrapShape=new THREE.Shape();
    wrapShape.moveTo(-.67,1.13);wrapShape.quadraticCurveTo(-.57,1.38,-.30,1.43);
    wrapShape.quadraticCurveTo(.08,1.49,.43,1.42);wrapShape.quadraticCurveTo(.63,1.35,.67,1.14);
    wrapShape.quadraticCurveTo(.28,1.22,0,1.20);wrapShape.quadraticCurveTo(-.35,1.20,-.67,1.13);wrapShape.closePath();
    fabricShape(wrapShape,clothMat,.515,.09);
    const trimShape=new THREE.Shape();
    trimShape.moveTo(-.64,1.135);trimShape.quadraticCurveTo(-.26,1.22,.02,1.22);
    trimShape.quadraticCurveTo(.38,1.23,.64,1.145);trimShape.lineTo(.62,1.19);
    trimShape.quadraticCurveTo(.28,1.28,-.02,1.265);trimShape.quadraticCurveTo(-.36,1.25,-.64,1.18);trimShape.closePath();
    fabricShape(trimShape,clothGold,.615,.025);
    // Characteristic diagonal raised fabric fold, shaped like the reference udeng.
    const foldShape=new THREE.Shape();
    foldShape.moveTo(-.43,1.29);foldShape.quadraticCurveTo(-.28,1.48,-.10,1.68);
    foldShape.quadraticCurveTo(.02,1.82,.20,1.78);foldShape.quadraticCurveTo(.42,1.69,.49,1.48);
    foldShape.quadraticCurveTo(.30,1.54,.16,1.49);foldShape.quadraticCurveTo(-.08,1.39,-.43,1.29);foldShape.closePath();
    fabricShape(foldShape,clothGold,.60,.10);
    const insetShape=new THREE.Shape();
    insetShape.moveTo(-.34,1.32);insetShape.quadraticCurveTo(-.18,1.50,-.04,1.66);
    insetShape.quadraticCurveTo(.09,1.76,.20,1.72);insetShape.quadraticCurveTo(.35,1.64,.42,1.49);
    insetShape.quadraticCurveTo(.25,1.55,.12,1.48);insetShape.quadraticCurveTo(-.10,1.40,-.34,1.32);insetShape.closePath();
    fabricShape(insetShape,clothDark,.715,.025);
    // Gold batik scrolls and diamond accents.
    for(let i=0;i<4;i++){
      const curve=new THREE.QuadraticBezierCurve3(new THREE.Vector3(-.27+i*.16,1.37+i*.075,.755),new THREE.Vector3(-.16+i*.16,1.48+i*.06,.76),new THREE.Vector3(-.05+i*.16,1.43+i*.07,.755));
      head.add(new THREE.Mesh(new THREE.TubeGeometry(curve,16,.012,6,false),clothGold));
      const diamond=new THREE.Mesh(new THREE.CircleGeometry(.027,4),clothGold);
      diamond.position.set(-.25+i*.16,1.39+i*.075,.765);diamond.rotation.z=Math.PI/4;head.add(diamond);
    }
    const tipShape=new THREE.Shape();tipShape.moveTo(-.62,1.23);tipShape.quadraticCurveTo(-.72,1.38,-.57,1.48);tipShape.lineTo(-.48,1.32);tipShape.closePath();
    fabricShape(tipShape,clothGold,.49,.055);
    const tipInner=new THREE.Shape();tipInner.moveTo(-.60,1.25);tipInner.quadraticCurveTo(-.66,1.36,-.57,1.43);tipInner.lineTo(-.52,1.31);tipInner.closePath();
    fabricShape(tipInner,clothMat,.56,.025);
    // Chest badge with high-contrast lettering, mounted clearly in front of the vest and sash.
    // Larger, clearly readable chest emblem with the exact event name.
    // Large white event lettering printed directly across the broad navy tunic.
    const labelCanvas=document.createElement('canvas');labelCanvas.width=1024;labelCanvas.height=640;
    const ctx=labelCanvas.getContext('2d');ctx.clearRect(0,0,1024,640);
    ctx.fillStyle='#ffffff';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font='900 220px Arial';ctx.fillText('FLS3N',512,260);
    ctx.font='900 142px Arial';ctx.fillText('Wonotirto',512,445);
    const labelTexture=new THREE.CanvasTexture(labelCanvas);labelTexture.colorSpace=THREE.SRGBColorSpace;
    const labelMat=new THREE.MeshBasicMaterial({map:labelTexture,transparent:true,side:THREE.DoubleSide,depthTest:false});
    const labelMesh=new THREE.Mesh(new THREE.PlaneGeometry(.88,.55),labelMat);labelMesh.position.set(0,-.48,.72);labelMesh.renderOrder=20;robot.add(labelMesh);
    // Gold shoulder trims and robotic arms with waving pose
    const arms=[];
    for(const side of [-1,1]){
      ball(robot,gold,[side*.52,-.12,.04],[.19,.2,.19]);
      const pivot=new THREE.Group();pivot.position.set(side*.55,-.16,0);robot.add(pivot);
      if(side===-1){
        // Friendly wave: arm visibly reaches OUT from the shoulder and UP.
        // Palm is oriented toward the visitor/camera (front-facing XY plane), not edge-on.
        ball(pivot,blue,[-.18,-.02,.20],[.20,.19,.24]); // upper arm leaving shoulder
        ball(pivot,white,[-.40,.02,.36],[.16,.17,.17]); // elbow outward, below raised hand
        ball(pivot,white,[-.48,.23,.52],[.14,.23,.16]); // forearm rises diagonally
        ball(pivot,white,[-.50,.46,.62],[.19,.20,.075]); // palm broad and facing camera
        // Four distinct upright fingers, clearly visible above the palm.
        for(let k=0;k<4;k++)ball(pivot,white,[-.58+k*.085,.62,.635],[.043,.105,.065]);
        // Flip the thumb to the opposite edge so the palm orientation reads toward the visitor.
        ball(pivot,white,[-.29,.48,.63],[.065,.105,.065]);
      }else{
        // Opposite arm stays relaxed naturally at the side.
        ball(pivot,blue,[.14,-.05,.02],[.17,.19,.18]);
        ball(pivot,white,[.28,-.25,.03],[.15,.3,.15]);
        ball(pivot,white,[.3,-.49,.19],[.19,.17,.065]);
        for(let k=0;k<4;k++)ball(pivot,white,[.3+(k-1.5)*.085,-.61,.205],[.045,.105,.055]);
        ball(pivot,white,[.44,-.52,.21],[.055,.095,.055]);
      }
      arms.push(pivot);
    }
    // Full articulated white legs and navy boots with gold accents; no floating pods.
    for(const side of [-1,1]){
      ball(robot,white,[side*.22,-1.18,.02],[.22,.34,.23]);
      ball(robot,blue,[side*.22,-1.39,.06],[.225,.10,.24]);
      ball(robot,gold,[side*.22,-1.45,.10],[.22,.035,.23]);
      ball(robot,white,[side*.22,-1.58,.16],[.25,.20,.31]);
      ball(robot,blue,[side*.22,-1.73,.18],[.27,.075,.32]);
      ball(robot,gold,[side*.22,-1.77,.18],[.26,.025,.31]);
    }
    const clock=new THREE.Clock();
    function animate(){requestAnimationFrame(animate);const t=clock.getElapsedTime();robot.position.y=Math.sin(t*1.5)*.055;robot.rotation.y=Math.sin(t*.7)*.12+(root.classList.contains('open')?Math.sin(t*1.1)*.04:0);/* Switch the greeting to the opposite arm (index 0 / side -1): angle lifts it vertically beside the head, with a gentle waving sway. Keep the other arm relaxed at the side. *//* Natural greeting: lift the robot's left-side arm diagonally upward, without twisting it across the shoulder. Keep the other arm relaxed. *//* Natural wave: arm raised diagonally outward (not folded behind the shoulder); keep the elbow/hand orientation gentler and wave with a small motion. *//* Raise the greeting arm high diagonally so the palm faces forward and is visibly readable; other arm rests naturally. */arms[0].rotation.z=(root.classList.contains('open')?Math.sin(t*2.0)*.025:0);arms[1].rotation.z=.02+Math.sin(t*1.5)*.025;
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
