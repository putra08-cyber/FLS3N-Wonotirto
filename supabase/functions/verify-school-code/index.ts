import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
Deno.serve(async req=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
 if(req.method!=="POST")return reply({success:false,message:"Metode tidak diizinkan."},405);
 try{
  const url=Deno.env.get("SUPABASE_URL"),key=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if(!url||!key)return reply({success:false,message:"Layanan validasi belum dikonfigurasi."},500);
  const {code}=await req.json();const schoolCode=String(code??"").trim();
  if(!/^\d{8}$/.test(schoolCode))return reply({success:false,message:"Kode Pendaftaran harus terdiri dari 8 digit."},400);
  const db=createClient(url,key,{auth:{persistSession:false}});
  const {data:year,error:ye}=await db.from("event_years").select("id").eq("year",2027).order("created_at",{ascending:false}).limit(1).maybeSingle();
  if(ye||!year)return reply({success:false,message:"Tahun kegiatan 2027 belum ditemukan."},500);
  const {data:school,error}=await db.from("schools").select("school_name,school_code,village,principal_name,phone").eq("event_year_id",year.id).eq("school_code",schoolCode).maybeSingle();
  if(error)return reply({success:false,message:"Validasi database mengalami gangguan."},500);
  if(!school)return reply({success:false,message:"Kode Pendaftaran tidak ditemukan. Periksa kembali kode yang diberikan kepada sekolah."},404);
  return reply({success:true,school:{name:school.school_name,village:school.village,principal:school.principal_name,phone:school.phone,code:school.school_code}});
 }catch(e){console.error(e);return reply({success:false,message:"Terjadi gangguan saat memverifikasi kode."},500)}
});