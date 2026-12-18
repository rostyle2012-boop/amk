/**
 * Réception des demandes de soumission.
 * Envoie un courriel à CONTACT_TO_EMAIL via l'API de Resend (https://resend.com).
 * Variables : RESEND_API_KEY, RESEND_FROM, CONTACT_TO_EMAIL (voir .env.example).
 */
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Limite simple : 5 envois / 10 min par adresse IP (par instance du serveur)
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Requête invalide" }, { status: 400 });
  }

  // Robot détecté : on fait semblant que tout va bien.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return Response.json({ error: "Trop de demandes, réessayez plus tard" }, { status: 429 });

  const d = {
    name: clean(body.name, 100),
    phone: clean(body.phone, 30),
    email: clean(body.email, 150),
    city: clean(body.city, 80),
    projectType: clean(body.projectType, 80),
    description: clean(body.description, 4000),
  };

  const errors: string[] = [];
  if (d.name.length < 2) errors.push("nom");
  if (d.phone.replace(/\D/g, "").length < 10) errors.push("téléphone");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) errors.push("courriel");
  if (!d.projectType) errors.push("type de projet");
  if (d.description.length < 10) errors.push("description");
  if (!body.consent) errors.push("consentement");
  if (errors.length) return Response.json({ error: `Champs à vérifier : ${errors.join(", ")}` }, { status: 422 });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "groupeamk@hotmail.com";
  const from = process.env.RESEND_FROM || "Site Web Groupe AMK <onboarding@resend.dev>";

  if (!apiKey) {
    console.error("[soumission] RESEND_API_KEY manquante — demande non envoyée :", d);
    return Response.json({ error: "Le formulaire n'est pas encore configuré" }, { status: 503 });
  }

  const rows = [
    ["Nom", d.name],
    ["Téléphone", d.phone],
    ["Courriel", d.email],
    ["Ville", d.city || "—"],
    ["Type de projet", d.projectType],
  ]
    .map(([k, v]) => `<tr><td style="padding:8px 16px 8px 0;color:#666;font-size:13px;text-transform:uppercase;letter-spacing:.08em">${k}</td><td style="padding:8px 0;font-size:15px;color:#111"><strong>${esc(v)}</strong></td></tr>`)
    .join("");

  const html = `<div style="font-family:Arial,sans-serif;max-width:640px">
  <div style="background:#0b0b0c;color:#fff;padding:24px;border-bottom:4px solid #d0202e">
    <div style="font-size:12px;letter-spacing:.2em;color:#d0202e;text-transform:uppercase">groupeamk.ca</div>
    <div style="font-size:22px;font-weight:bold;margin-top:6px">Nouvelle demande de soumission</div>
  </div>
  <div style="padding:24px;border:1px solid #eee;border-top:0">
    <table style="border-collapse:collapse">${rows}</table>
    <div style="margin-top:20px;font-size:13px;color:#666;text-transform:uppercase;letter-spacing:.08em">Description</div>
    <div style="margin-top:8px;font-size:15px;line-height:1.6;color:#111;white-space:pre-wrap">${esc(d.description)}</div>
  </div></div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: d.email,
      subject: `Soumission – ${d.projectType} – ${d.name}${d.city ? ` (${d.city})` : ""}`,
      html,
      text: `Nom: ${d.name}\nTéléphone: ${d.phone}\nCourriel: ${d.email}\nVille: ${d.city}\nType: ${d.projectType}\n\n${d.description}`,
    }),
  });

  if (!res.ok) {
    console.error("[soumission] Erreur Resend", res.status, await res.text());
    return Response.json({ error: "L'envoi a échoué" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
