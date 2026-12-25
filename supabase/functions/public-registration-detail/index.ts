// Supabase Edge Function: public-registration-detail
// Exposes limited participant details only after registration reference + school registration code validation.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const corsHeaders={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...corsHeaders,"Content-Type":"application/json"}});
Deno.serve(async(req)=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:corsHeaders});
 if(req.method!=="POST")return json({success:false,message:"Metode tidak diizinkan."},405);
 try{
  const url=Deno.env.get("SUPABASE_URL"),key=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if(!url||!key)return json({success:false,message:"Layanan belum dikonfigurasi."},500);
  const body=await req.json();
  const registrationId=String(body.registration_id??"").trim();
  const code=String(body.registration_code??"").trim();
  if(!/^[0-9a-f-]{36}$/i.test(registrationId)||!/^[0-9]{8}$/.test(code)){
   console.warn("Invalid detail request format",{registrationIdLength:registrationId.length,registrationIdUuidFormat:/^[0-9a-f-]{36}$/i.test(registrationId),codeLength:code.length,codeDigitsOnly:/^[0-9]{8}$/.test(code)});
   return json({success:false,message:"Kode Pendaftaran tidak valid. Pastikan kode yang dimasukkan sudah benar."},400);
  }
  const db=createClient(url,key,{auth:{persistSession:false}});
  const {data:reg,error:re}=await db.from("registrations").select("id,event_year_id,school_id,branch_id,status").eq("id",registrationId).maybeSingle();
  if(re){console.error("Registration detail lookup failed",re);return json({success:false,message:"Data detail belum dapat dimuat."},500);}
  if(!reg)return json({success:false,message:"Kode Pendaftaran tidak valid. Pastikan kode yang dimasukkan sudah benar."},400);
  // Verify the supplied code against the school master record, the same source used by registration submission.
  const {data:school,error:se}=await db.from("schools").select("school_name,school_code").eq("id",reg.school_id).maybeSingle();
  if(se){console.error("School verification lookup failed",se);return json({success:false,message:"Data detail belum dapat dimuat."},500);}
  if(!school||String(school.school_code??"").trim()!==code)return json({success:false,message:"Kode Pendaftaran tidak valid. Pastikan kode yang dimasukkan sudah benar."},400);
  const [{data:branch,error:be},{data:participants,error:pe}]=await Promise.all([
   db.from("branches").select("name").eq("id",reg.branch_id).maybeSingle(),
   db.from("participants").select("full_name,class_level,companion_name").eq("registration_id",reg.id)
  ]);
  if(se||be||pe){console.error("Registration detail related data lookup failed",{schoolError:se,branchError:be,participantError:pe});return json({success:false,message:"Data detail belum dapat dimuat."},500);}
  return json({success:true,detail:{school_name:school?.school_name||"Sekolah",branch_name:branch?.name||"Cabang",status:reg.status,participants:(participants||[]).map(p=>({full_name:p.full_name,class_level:p.class_level,companion_name:p.companion_name}))}});
 }catch(e){console.error("Unexpected public registration detail error",e);return json({success:false,message:"Terjadi gangguan."},500)}
});