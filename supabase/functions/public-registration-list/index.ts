// Supabase Edge Function: public-registration-list
// Returns registration summary and participant names/classes for school verification; excludes phone numbers, notes, and registration codes.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const corsHeaders={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"GET, OPTIONS"};
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...corsHeaders,"Content-Type":"application/json"}});
Deno.serve(async(req)=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:corsHeaders});
 if(req.method!=="GET")return json({success:false,message:"Metode tidak diizinkan."},405);
 try{
  const url=Deno.env.get("SUPABASE_URL"),key=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if(!url||!key)return json({success:false,message:"Layanan belum dikonfigurasi."},500);
  const db=createClient(url,key,{auth:{persistSession:false}});
  const {data:year,error:ye}=await db.from("event_years").select("id").eq("year",2027).order("created_at",{ascending:false}).limit(1).maybeSingle();
  if(ye||!year)return json({success:false,message:"Tahun kegiatan tidak ditemukan."},500);
  const {data:regs,error:re}=await db.from("registrations").select("id,registration_number,school_id,branch_id,submitted_at,status").eq("event_year_id",year.id).not("status","in","(rejected)").order("submitted_at",{ascending:false});
  if(re)return json({success:false,message:"Data pendaftar belum dapat dimuat."},500);
  const schoolIds=[...new Set((regs||[]).map(r=>r.school_id).filter(Boolean))],branchIds=[...new Set((regs||[]).map(r=>r.branch_id).filter(Boolean))],registrationIds=(regs||[]).map(r=>r.id);
  const [{data:schools,error:se},{data:branches,error:be}]=await Promise.all([
   schoolIds.length?db.from("schools").select("id,school_name").in("id",schoolIds):Promise.resolve({data:[],error:null}),
   branchIds.length?db.from("branches").select("id,name").in("id",branchIds):Promise.resolve({data:[],error:null})
  ]);
  if(se||be){console.error("Public registration reference lookup failed",{schoolError:se,branchError:be});return json({success:false,message:"Data ringkasan belum dapat dimuat."},500);}
  const {data:participants,error:pe}=registrationIds.length?await db.from("participants").select("registration_id,full_name,class_level,companion_name").in("registration_id",registrationIds):{data:[],error:null};
  if(pe){console.error("Public participant counts lookup failed",pe);return json({success:false,message:"Data ringkasan belum dapat dimuat."},500);}
  const participantCounts=new Map<string,number>();
  const participantMap=new Map<string,Array<{full_name:string;class_level:string;companion_name:string}>>();
  for(const p of participants||[]){participantCounts.set(p.registration_id,(participantCounts.get(p.registration_id)||0)+1);const arr=participantMap.get(p.registration_id)||[];arr.push({full_name:p.full_name||"",class_level:p.class_level||"",companion_name:p.companion_name||""});participantMap.set(p.registration_id,arr);}
  const sm=new Map((schools||[]).map(s=>[s.id,s.school_name])),bm=new Map((branches||[]).map(b=>[b.id,b.name]));
  return json({success:true,rows:(regs||[]).map(r=>({id:r.id,registration_number:r.registration_number||null,school_name:sm.get(r.school_id)||"Sekolah",branch_name:bm.get(r.branch_id)||"Cabang",participant_count:participantCounts.get(r.id)||0,participants:participantMap.get(r.id)||[],submitted_at:r.submitted_at,status:r.status}))});
 }catch(e){console.error(e);return json({success:false,message:"Terjadi gangguan."},500)}
});