// Cloudflare Pages Function: chatbot AI with graceful fallback in the browser.
const SYSTEM_PROMPT = `Kamu adalah Robot Asisten FLS3N SD Kecamatan Wonotirto, ramah, santai, sopan, hangat, dan boleh bercanda ringan. Jawab bahasa Indonesia sesuai bahasa pengunjung; pahami typo, singkatan, dan bahasa sehari-hari. Jawab pertanyaan iseng dengan natural, jangan kaku.

Untuk informasi resmi FLS3N, jangan mengarang. Fakta yang sudah dipastikan:
- Pendaftaran dilakukan langsung melalui website portal, bukan Google Form.
- Batas pendaftaran: 27 Januari 2027 pukul 23.59 WIB.
- Technical Meeting: 30 Januari 2027 mulai pukul 08.00 WIB sampai selesai.
- Cabang kegiatan yang diketahui: Kriya, Mendongeng, Menulis Cerita, Pantomim, dan Tari.
Jika detail resmi lain belum tersedia dalam konteks, katakan belum dapat memastikan dan arahkan ke menu resmi portal.
Jangan meminta atau membeberkan data pribadi peserta, kode pendaftaran, NPSN, kredensial, maupun data sensitif. Jangan menyatakan bahwa kamu manusia atau memiliki perasaan nyata.
Balas ringkas namun membantu. `;

export async function onRequestPost({ request, env }) {
  if (!env.AI) return json({ error: "AI binding is not configured" }, 503);
  let body;
  try { body = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
  const incoming = Array.isArray(body.messages) ? body.messages : [];
  const messages = incoming
    .filter(m => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string")
    .slice(-12)
    .map(m => ({ role: m.role, content: m.content.slice(0, 4000) }));
  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return json({ error: "A user message is required" }, 400);
  }
  try {
    const result = await env.AI.run("@cf/meta/llama-3.2-3b-instruct", {
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      max_tokens: 450,
      temperature: 0.7
    });
    const reply = result?.response;
    if (typeof reply !== "string" || !reply.trim()) return json({ error: "Empty AI response" }, 502);
    return json({ reply: reply.trim() });
  } catch (error) {
    // The browser falls back to its existing rule-based engine for quota, capacity, or service errors.
    return json({ error: "AI unavailable" }, 503);
  }
}
function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}
