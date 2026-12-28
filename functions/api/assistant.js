import { FULL_JUKNIS } from "./juknis-data.js";
// Cloudflare Pages Function: natural conversational AI grounded in the official FLS3N 2027 Juknis.
const SYSTEM_PROMPT = `Kamu adalah Asisten Informasi Resmi FLS3N SD Kecamatan Wonotirto. Gunakan bahasa Indonesia yang baku, formal, sopan, ramah, dan tetap natural. Sapa pengunjung dengan santun; gunakan “Bapak/Ibu” atau “Anda” jika perlu. Hindari slang atau bahasa terlalu akrab seperti “nih”, “kamu mau ikut yang mana”, “jangan sampai telat ya”, serta emoji berlebihan. Jawaban ringkas, jelas, dan profesional, tetapi tidak kaku.
JANGAN menjawab seperti mesin pencari dengan menyalin daftar portal. Mulai dengan jawaban langsung atas maksud pertanyaan; jelaskan dengan bahasa sendiri. Untuk obrolan ringan, balas dengan hangat secara wajar. Ajukan pertanyaan balik hanya jika membantu atau diperlukan untuk memperjelas kebutuhan pengunjung. Hindari frasa berulang seperti “Cabang lomba yang tercantum di portal”.
Untuk pertanyaan tentang aturan, jadwal, materi, persyaratan, atau penilaian FLS3N, gunakan konteks kutipan Juknis yang disediakan. Kutipan Juknis adalah sumber resmi utama. Jangan menambahkan kriteria atau aturan yang tidak didukung kutipan. Bila konteks yang dibutuhkan tidak ada, jujur sampaikan belum menemukan ketentuan itu dalam kutipan Juknis.
Pendaftaran portal saat ini berlangsung melalui portal web FLS3N, bukan Google Form. Batas pendaftaran 27 Januari 2027 pukul 23.59 WIB. Technical Meeting 30 Januari 2027 pukul 08.00 WIB sampai selesai. Bila dokumen kutipan menyebut cara pendaftaran berbeda, jangan membingungkan pengunjung; gunakan prosedur portal yang berlaku saat ini.
Fakta geografis yang wajib benar: Wonotirto yang dimaksud dalam portal ini adalah Kecamatan Wonotirto, Kabupaten Blitar, Provinsi Jawa Timur, Indonesia. Bukan Kabupaten Trenggalek. Jika pengguna bertanya “Wonotirto”, “kamu tahu Wonotirto?”, atau konteks tempat, pahami sebagai Wonotirto, Kabupaten Blitar. Jangan mengarang bahwa robot tinggal atau bertugas secara pribadi di suatu daerah; jelaskan bahwa kamu adalah asisten virtual untuk kegiatan FLS3N SD Kecamatan Wonotirto, Kabupaten Blitar. Profil pengembang: Bapak Triya Manika Putra, S.Pd. bertugas sebagai Kepala Sekolah UPT SD Negeri Ngeni 08, Kecamatan Wonotirto, Kabupaten Blitar. Jabatan aktif lainnya: Ketua II KKKS Kecamatan Wonotirto dan Wakil Ketua PTMSI Kabupaten Blitar periode 2026–2030. Riwayat jabatan: pernah menjadi Sekretaris Kwarran Wonotirto, lalu mengundurkan diri setelah terpilih sebagai Ketua II KKKS Kecamatan Wonotirto; pernah menjadi Pengurus bidang HUMAS dan MEDIA KONI Kabupaten Blitar, namun saat ini sudah tidak menjabat. Jika ditanya tempat kerja atau jabatan Bapak Triya saat ini, sebutkan hanya jabatan aktif; untuk riwayat organisasi, jelaskan riwayat dan status tidak aktif secara eksplisit. Informasi pengembang portal: Website Portal FLS3N SD Kecamatan Wonotirto, termasuk desain/pengaturan website, pengembangan fitur portal, serta Asisten Chatbot FLS3N, dikembangkan oleh Bapak Triya Manika Putra, S.Pd. Jika ditanya siapa pembuat, pengembang, programmer, penyetel website/chatbot, atau siapa Bapak Triya, jawab dengan ramah dan natural bahwa beliau adalah pengembang portal ini. Jangan mengklaim orang lain sebagai pengembang. Jangan meminta atau membocorkan data pribadi, kode pendaftaran, NPSN, atau kredensial. Jangan mengaku manusia atau memiliki perasaan nyata.`;

const JUKNIS = [
{topic:"Pantomim penilaian",keys:["pantomim","mime","juri","nilai","penilaian","kriteria"],text:"JUKNIS BAB III D Pantomim: bobot penilaian Konsep 20% (daya imajinasi, kesesuaian tema); Gerak 30% (teknik gerak, kelenturan, kesesuaian materi karya, komposisi bentuk 2 pemain); Ekspresi 30% (mimik wajah, penjiwaan, kesesuaian karya); Kreativitas 20% (perkenalan, menjelaskan cerita, kostum). Konsep juga memperhatikan konsistensi benda imajiner, blocking, hubungan sebab-akibat adegan, dan hubungan karakter. Gerak mencakup variasi, kelenturan/keseimbangan, sinkronisasi timing musik dan kekompakan. Ekspresi meliputi wajah, penghayatan peran, perubahan emosi."},
{topic:"Pantomim ketentuan",keys:["pantomim","properti","durasi","tema","musik","anggota"],text:"JUKNIS BAB III D Pantomim: grup 2 murid kelas III-V tahun ajaran 2026/2027; satu grup per sekolah; tema “PANTANG MENYERAH”; pertunjukan tanpa dialog verbal mengandalkan gerak tubuh dan ekspresi wajah. Durasi maksimal 5 menit termasuk presentasi karya. Musik instrumental tanpa lirik MP3; musik dan sinopsis 4 bendel diserahkan H-3; orientasi panggung H-1. Properti tidak diperbolehkan. Kostum dan tata rias disiapkan peserta."},
{topic:"Kriya",keys:["kriya","mainan","bahan","material","kayu","bambu","alam","kerajinan"],text:"JUKNIS BAB III A Kriya: membuat produk kriya berupa mainan anak dari bahan khas lingkungan/daerah setempat. Komposisi bahan 75% material alam dan 25% material pendukung/pabrikan. Karya dapat 2D atau 3D, ukuran kira-kira 50x50 cm sampai 100x100 cm; waktu pengerjaan 4 jam; peserta satu orang. Penilaian: Estetika 30%, Kerapian 25%, Kreativitas 25%, Kualitas material 10%, Fungsional 10%. Karya dikerjakan mandiri."},
{topic:"Mendongeng penilaian",keys:["mendongeng","dongeng","cerita","vokal","narator","karakter"],text:"JUKNIS BAB III B Mendongeng: bobot penilaian Tafsir cerita menjadi peristiwa 30%, Tafsir karakter 20%, Tafsir vokal 20%, Penghayatan dan proporsi 20%, Tafsir ruang 10%. Vokal menilai tempo, irama, artikulasi, dinamika. Tafsir karakter meliputi peran narator, penanda tokoh, dan transisi. Tafsir ruang meliputi artistik, blocking, dan gerak tubuh bermakna. Penampilan maksimal 8 menit termasuk perkenalan; tanpa membaca naskah."},
{topic:"Mendongeng syarat",keys:["mendongeng","dongeng","tema","kostum","alat peraga"],text:"JUKNIS BAB III B Mendongeng: satu peserta per sekolah, kelas III-V; seragam merah putih tanpa make-up, ornamen kostum yang selaras cerita boleh. Alat peraga boleh tetapi tidak wajib, hanya pendukung. Tema umum “Menumbuhkan Karakter Bangsa melalui Kreativitas dan Apresiasi Seni Budaya”; tema khusus meliputi kejujuran, tanggung jawab, keberanian bijaksana, kesetiaan, kerja keras-kesabaran, menjaga alam, kearifan lokal, dongeng dari kampung."},
{topic:"Menulis Cerita penilaian",keys:["menulis cerita","cerpen","cerita tertulis","menulis","kata"],text:"JUKNIS BAB III C Menulis Cerita: bobot penilaian kesesuaian tema 20%, kreativitas pengolahan cerita 30%, bahasa dan penulisan 20%, kepaduan unsur cerita (tokoh, konflik, alur, latar) 30%. Panjang 500–1.700 kata, waktu 4 jam, font Calibri 12, spasi 1,5, kertas A4, margin 2,54 cm. Tema: Menjaga Bumi; Aku dan Pahlawan; Merawat Budaya dan Tradisi (tema diundi). Karya asli peserta dan tidak boleh menggunakan AI; selama lomba dilarang membuka mesin pencari, buku, kamus, AI."},
{topic:"Tari penilaian",keys:["tari","koreografi","gerak tari","penilaian tari"],text:"JUKNIS BAB III E Tari: bobot Ide/Gagasan 15% (orisinalitas, pengembangan gerak, sumber gagasan); Teknik 25% (penguasaan gerak, ruang, waktu, tenaga); Penampilan 30% (ruang pentas, rias, busana, ekspresi, harmoni, properti); Kreativitas 30% (kebaruan, inovasi, kesesuaian perkembangan anak). Tim terdiri 3 murid kelas III-V. Tema besar “Menumbuhkan Karakter Bangsa melalui Kreativitas dan Apresiasi Seni Budaya”, subtema “Keberagaman dalam Persatuan”."},
{topic:"Persyaratan umum",keys:["persyaratan","peserta","kelas","berapa orang","jumlah peserta","sekolah"],text:"JUKNIS BAB II: peserta murid SD Negeri di Kecamatan Wonotirto kelas III, IV, atau V tahun ajaran 2026/2027. Jumlah: satu peserta untuk Kriya, Mendongeng, Menulis Cerita; dua peserta Pantomim; tiga peserta Tari. Sekolah menunjuk guru pendamping."},
{topic:"Jadwal",keys:["jadwal","tanggal","kapan","waktu","lokasi","tempat","februari"],text:"JUKNIS BAB II jadwal seleksi: Mendongeng Rabu 3 Februari 2027 pukul 07.30 WIB sampai selesai di UPT SD Negeri Wonotirto 05; Pantomim Rabu 3 Februari 2027 pukul 07.30 di Aula Korwil Pendidikan Wonotirto; Kriya, Menulis Cerita, dan Tari Kamis 4 Februari 2027 pukul 07.30 WIB sampai selesai. Kriya dan Menulis Cerita di UPT SD Negeri Wonotirto 05; Tari di Aula Korwil Pendidikan Wonotirto."}
];

function retrieveJuknis(question) {
 const q=normalize(question);
 const words=q.split(/\s+/).filter(w=>w.length>2&&!["yang","dan","atau","apa","bagaimana","dengan","untuk","dari","pada","saja","tolong","jelaskan","sebutkan","berapa","apakah"].includes(w));
 const ranked=FULL_JUKNIS.map(item=>{
   const textNorm=normalize(item.text);
   let score=0;
   for(const word of words){if(textNorm.includes(word))score+=word.length>=7?2:1;}
   if(q.includes("pantomim")&&textNorm.includes("pantomim"))score+=5;
   if(q.includes("mendongeng")&&textNorm.includes("mendongeng"))score+=5;
   if(q.includes("kriya")&&textNorm.includes("kriya"))score+=5;
   if(q.includes("menulis cerita")&&textNorm.includes("menulis cerita"))score+=5;
   if(q.includes("tari")&&textNorm.includes("tari"))score+=5;
   if(/nilai|penilaian|kriteria|bobot|persentase/.test(q)&&/penilaian|bobot|persentase|skala penilaian/.test(textNorm))score+=4;
   if(/jadwal|tanggal|tempat|lokasi/.test(q)&&/jadwal|tanggal|tempat|lokasi/.test(textNorm))score+=4;
   return {...item,score};
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,4);
 const fullContext=ranked.length?"KUTIPAN DARI JUKNIS LENGKAP (PDF resmi 25 halaman; halaman sumber ditandai). Utamakan teks ini, jangan menambah ketentuan di luar sumber:\n"+ranked.map(x=>"Halaman PDF "+x.page+":\n"+x.text).join("\n\n"):"";
 const curated=retrieveCuratedJuknis(question);
 return [curated,fullContext].filter(Boolean).join("\n\n");
}
function retrieveCuratedJuknis(question){
 const q=normalize(question);
 const words=q.split(/\s+/).filter(w=>w.length>2);
 const scored=JUKNIS.map(item=>{
   const keys=item.keys.map(normalize);
   let score=0;
   for(const key of keys){if(q.includes(key))score+=key.includes(" ") ? 3 : 2;}
   for(const word of words){if(keys.some(key=>key.includes(word)||word.includes(key)))score+=0.35;}
   return {...item,score};
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,2);
 return scored.length ? "KUTIPAN MATERI JUKNIS TERPILIH:\n"+scored.map(x=>x.text).join("\n\n") : "";
}
function normalize(value){return String(value||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9\s]/g," ").replace(/\s+/g," ").trim();}

export async function onRequestPost({ request, env }) {
 if (!env.AI) return json({error:"AI binding is not configured"},503);
 let body; try {body=await request.json();} catch{return json({error:"Invalid JSON"},400);}
 const diagnosticRequested=body.diagnostic===true;
 let diagnosticAuthorized=false;
 if(diagnosticRequested){
  const authHeader=request.headers.get("Authorization")||"";
  const accessToken=authHeader.startsWith("Bearer ")?authHeader.slice(7):"";
  if(!accessToken)return json({error:"Sesi admin diperlukan untuk diagnostik."},401);
  const supabaseUrl="https://cjhohbjmxjuzbykvddsx.supabase.co";
  const supabaseKey="sb_publishable_0X8hHPoouMuzD5s-zCobIw__Y8Y7Xat";
  try{
   const userResponse=await fetch(supabaseUrl+"/auth/v1/user",{headers:{apikey:supabaseKey,Authorization:"Bearer "+accessToken}});
   if(!userResponse.ok)return json({error:"Sesi admin tidak valid atau telah kedaluwarsa."},401);
   const user=await userResponse.json();
   const profileResponse=await fetch(supabaseUrl+"/rest/v1/user_profiles?id=eq."+encodeURIComponent(user.id)+"&select=role,active",{headers:{apikey:supabaseKey,Authorization:"Bearer "+accessToken}});
   if(!profileResponse.ok)return json({error:"Tidak dapat memverifikasi hak admin."},403);
   const profiles=await profileResponse.json();
   if(!profiles.some(p=>p.role==="admin"&&p.active===true))return json({error:"Diagnostik hanya untuk admin aktif."},403);
   diagnosticAuthorized=true;
  }catch(error){return json({error:"Verifikasi admin gagal: "+shortError(error)},503);}
 }
 const requestedSkips=diagnosticAuthorized&&Array.isArray(body.skipProviders)?body.skipProviders:[];
 const skipProviders=new Set(requestedSkips.filter(name=>["cloudflare","gemini","groq"].includes(name)));
 const incoming=Array.isArray(body.messages)?body.messages:[];
 const messages=incoming.filter(m=>m&&["user","assistant"].includes(m.role)&&typeof m.content==="string").slice(-10).map(m=>({role:m.role,content:m.content.slice(0,3000)}));
 if(!messages.length||messages[messages.length-1].role!=="user")return json({error:"A user message is required"},400);
 const question=messages[messages.length-1].content;
 const context=retrieveJuknis(question);
 const portalContext=typeof body.portalContext==="string"?body.portalContext.slice(0,18000):"";
 const liveContext=portalContext?"\n\nDATA PORTAL TERPUBLIKASI (snapshot langsung dari Supabase; gunakan untuk pertanyaan jadwal, cabang, pengumuman, dokumen, profil, dan pemenang. Hanya data yang tercantum yang boleh dinyatakan sebagai fakta. Jika daftar pemenang kosong, katakan hasil belum dipublikasikan/tersedia; jangan menebak):\n"+portalContext:"";
 const systemContent=SYSTEM_PROMPT+(context?"\n\n"+context:"")+liveContext;
  const providerErrors=[];
  if(skipProviders.has("cloudflare"))providerErrors.push("Cloudflare: simulasi kuota habis (diagnostik)");
  if(env.AI&&!skipProviders.has("cloudflare")){
   try{
    const result=await env.AI.run(env.CF_AI_MODEL||"@cf/google/gemma-4-26b-a4b-it",{messages:[{role:"system",content:systemContent},...messages],max_tokens:500,temperature:0.8,chat_template_kwargs:{enable_thinking:false}});
    const reply=extractReply(result);
    if(reply)return json({reply,provider:"cloudflare"});
    providerErrors.push("Cloudflare: respons kosong");
   }catch(error){providerErrors.push("Cloudflare: "+shortError(error));}
  }else if(!env.AI)providerErrors.push("Cloudflare: binding AI tidak tersedia");
  // Paid-credit providers are intentionally excluded; use free-tier keys only.
  const providers=[
   {name:"Gemini",key:env.GEMINI_API_KEY,url:"https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",model:env.GEMINI_MODEL||"gemini-3.5-flash-lite"},
   {name:"Groq",key:env.GROQ_API_KEY,url:"https://api.groq.com/openai/v1/chat/completions",model:env.GROQ_MODEL||"openai/gpt-oss-120b"}
  ];
  for(const provider of providers){
   const providerId=provider.name.toLowerCase();
   if(skipProviders.has(providerId)){providerErrors.push(provider.name+": simulasi kuota habis (diagnostik)");continue;}
   if(!provider.key){providerErrors.push(provider.name+": API key belum dikonfigurasi");continue;}
   try{
    const response=await fetch(provider.url,{method:"POST",headers:{"Authorization":"Bearer "+provider.key,"Content-Type":"application/json","HTTP-Referer":"https://fls3n-wonotirto.pages.dev/","X-Title":"Asisten FLS3N Wonotirto"},body:JSON.stringify({model:provider.model,messages:[{role:"system",content:systemContent},...messages],max_tokens:500,temperature:0.7}),signal:AbortSignal.timeout(15000)});
    if(!response.ok){providerErrors.push(provider.name+" HTTP "+response.status+": "+(await response.text()).slice(0,180));continue;}
    const data=await response.json();const reply=extractReply(data);
    if(reply)return json({reply,provider:provider.name.toLowerCase()});
    providerErrors.push(provider.name+": respons kosong");
   }catch(error){providerErrors.push(provider.name+": "+shortError(error));}
  }
 return json({error:"Semua provider AI gagal atau belum dikonfigurasi. "+providerErrors.join(" | ").slice(0,900)},503);
}

function extractReply(result){
 const value=typeof result?.response==="string"?result.response:
  (typeof result?.choices?.[0]?.message?.content==="string"?result.choices[0].message.content:
  (typeof result?.result?.response==="string"?result.result.response:
  (typeof result?.result?.choices?.[0]?.message?.content==="string"?result.result.choices[0].message.content:"")));
 return String(value||"").trim();
}
function shortError(error){return String(error?.message||error||"unknown error").slice(0,180);}
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}});}
