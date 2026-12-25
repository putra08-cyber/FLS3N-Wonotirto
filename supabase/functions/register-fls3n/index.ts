// Supabase Edge Function: register-fls3n
// Configure SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY as Edge Function secrets.
// Public form sends data here; master school and branch matching is performed server-side.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ success: false, message: "Metode tidak diizinkan." }, 405);

  try {
    const url = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !serviceKey) {
      console.error("Missing Supabase Edge Function secrets.");
      return json({ success: false, message: "Layanan pendaftaran belum dikonfigurasi." }, 500);
    }
    const db = createClient(url, serviceKey, { auth: { persistSession: false } });
    const body = await req.json();

    const code = String(body.registration_code ?? "").trim();
    const selectedSchoolCode = String(body.selected_school_code ?? "").trim();
    const teacherName = String(body.teacher_name ?? "").trim();
    const teacherWhatsapp = String(body.teacher_whatsapp ?? "").trim();
    const branchName = String(body.branch ?? "").trim();
    const participants = Array.isArray(body.participants) ? body.participants : [];

    const allowedBranches = ["Kriya", "Mendongeng", "Menulis Cerita", "Pantomim", "Tari"];
    const expectedCounts: Record<string, number> = { Kriya: 1, Mendongeng: 1, "Menulis Cerita": 1, Pantomim: 2, Tari: 3 };

    if (!/^\d{8}$/.test(code)) return json({ success: false, message: "Kode Pendaftaran harus terdiri dari 8 digit." }, 400);
    if (!teacherName || teacherName.length > 120) return json({ success: false, message: "Nama guru pendamping wajib diisi." }, 400);
    if (!teacherWhatsapp || teacherWhatsapp.length > 20) return json({ success: false, message: "Nomor WhatsApp guru pendamping wajib diisi." }, 400);
    if (!allowedBranches.includes(branchName)) return json({ success: false, message: "Cabang lomba tidak valid." }, 400);
    if (body.consent !== true) return json({ success: false, message: "Pernyataan persetujuan wajib dicentang." }, 400);
    if (participants.length !== expectedCounts[branchName]) return json({ success: false, message: "Jumlah peserta tidak sesuai ketentuan cabang lomba." }, 400);

    for (const p of participants) {
      if (!String(p.full_name ?? "").trim() || !["III", "IV", "V"].includes(String(p.class ?? "")) ||
          !["L", "P"].includes(String(p.gender ?? "")) || !/^\d{4}-\d{2}-\d{2}$/.test(String(p.date_of_birth ?? ""))) {
        return json({ success: false, message: "Data peserta belum lengkap atau tidak valid." }, 400);
      }
    }

    const { data: year, error: yearErr } = await db.from("event_years")
      .select("id,year,event_name").eq("year", 2027).order("created_at", { ascending: false }).limit(1).maybeSingle();
    if (yearErr || !year) return json({ success: false, message: "Tahun kegiatan 2027 belum tersedia." }, 500);

    const { data: school, error: schoolErr } = await db.from("schools")
      .select("id,school_name,school_code,principal_name,event_year_id")
      .eq("event_year_id", year.id).eq("school_code", selectedSchoolCode).maybeSingle();
    if (schoolErr) {
      console.error("School lookup failed", schoolErr);
      return json({ success: false, message: "Validasi sekolah mengalami gangguan." }, 500);
    }
    if (!school || school.school_code !== code || !selectedSchoolCode) return json({ success: false, message: "Nama sekolah yang dipilih tidak sesuai dengan Kode Pendaftaran. Periksa kembali keduanya." }, 400);

    const { data: branch, error: branchErr } = await db.from("branches")
      .select("id,name,event_year_id").eq("event_year_id", year.id).eq("name", branchName).maybeSingle();
    if (branchErr || !branch) return json({ success: false, message: "Cabang lomba belum tersedia pada database kegiatan 2027." }, 500);

    const { data: existing, error: duplicateErr } = await db.from("registrations")
      .select("id,status").eq("event_year_id", year.id).eq("school_id", school.id).eq("branch_id", branch.id).limit(1).maybeSingle();
    if (duplicateErr) return json({ success: false, message: "Pemeriksaan pendaftaran ganda mengalami gangguan." }, 500);
    if (existing) return json({ success: false, message: "Sekolah ini sudah mendaftarkan cabang lomba tersebut. Hubungi panitia jika perlu perubahan." }, 409);

    const submittedAt = new Date().toISOString();
    const notes = `Guru Pendamping: ${teacherName}\nWhatsApp Pendamping: ${teacherWhatsapp}\nKepala Sekolah: ${school.principal_name ?? "—"}`;
    const { data: registration, error: regErr } = await db.from("registrations").insert({
      event_year_id: year.id,
      school_id: school.id,
      branch_id: branch.id,
      registration_code: code,
      submitted_at: submittedAt,
      status: "submitted",
      notes,
    }).select("id").single();

    if (regErr || !registration) {
      console.error("Registration insert failed", regErr);
      return json({ success: false, message: "Pendaftaran gagal disimpan. Silakan coba kembali." }, 500);
    }

    const participantRows = participants.map((p: Record<string, unknown>) => ({
      event_year_id: year.id,
      registration_id: registration.id,
      school_id: school.id,
      branch_id: branch.id,
      full_name: String(p.full_name).trim(),
      class_level: String(p.class),
      gender: String(p.gender),
      birth_date: String(p.date_of_birth),
      companion_name: teacherName,
    }));
    const { error: participantsErr } = await db.from("participants").insert(participantRows);
    if (participantsErr) {
      console.error("Participant insert failed", participantsErr);
      await db.from("registrations").delete().eq("id", registration.id);
      return json({ success: false, message: "Data peserta gagal disimpan. Pendaftaran dibatalkan; silakan kirim ulang." }, 500);
    }

    return json({
      success: true,
      message: `Pendaftaran ${school.school_name} untuk cabang ${branchName} berhasil dikirim dan menunggu verifikasi panitia.`,
      registration_number: registration.id,
    });
  } catch (error) {
    console.error("Unexpected registration error", error);
    return json({ success: false, message: "Terjadi gangguan saat memproses pendaftaran." }, 500);
  }
});
