import { SERVICES, formatLeadText, scoreLead, validateContact } from "@/lib/contact";

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

const DEFAULT_FROM = "TTM Agencia <onboarding@resend.dev>";
const ERR_UNCONFIGURED =
  "El envío no está configurado todavía. Escribinos por WhatsApp.";
const ERR_SEND =
  "No pudimos enviar tu consulta. Probá de nuevo o escribinos por WhatsApp.";

function getIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for");
  return (
    fwd?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown"
  );
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(key);
    }
  }
  return false;
}

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    console.error("[contact] JSON inválido en el cuerpo de la solicitud");
    return Response.json({ error: "Solicitud inválida." }, { status: 400 });
  }

  // Honeypot: bots rellenan este campo. Responder OK silencioso sin enviar,
  // sin contar en el rate limit y sin loguear datos.
  const honeypot =
    raw && typeof raw === "object"
      ? (raw as Record<string, unknown>).website_url
      : undefined;
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return Response.json({ ok: true });
  }

  const result = validateContact(raw);
  if (!result.ok) {
    return Response.json({ errors: result.errors }, { status: 422 });
  }
  const data = result.data;

  if (isRateLimited(getIp(request))) {
    return Response.json(
      { error: "Demasiados envíos. Probá de nuevo en unos minutos." },
      { status: 429 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error(
      "[contact] Falta configurar RESEND_API_KEY y/o CONTACT_TO_EMAIL; no se envió el lead.",
    );
    return Response.json({ error: ERR_UNCONFIGURED }, { status: 503 });
  }
  const from = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM;

  const lead = scoreLead(data);
  const name = data.name;
  const email = data.email;
  const service =
    SERVICES.find((o) => o.value === data.service)?.label ?? data.service;

  const subject = `[Lead ${lead.label} ${lead.score}/100] ${name} · ${service}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()).filter(Boolean),
        subject,
        text: formatLeadText(data, lead),
        reply_to: email,
      }),
    });
    if (!res.ok) {
      const body = (await res.text().catch(() => "")).slice(0, 500);
      console.error(`[contact] Resend respondió ${res.status}: ${body}`);
      return Response.json({ error: ERR_SEND }, { status: 502 });
    }
  } catch (error) {
    console.error(
      "[contact] Error de red al llamar a Resend:",
      error instanceof Error ? error.message : "desconocido",
    );
    return Response.json({ error: ERR_SEND }, { status: 502 });
  }

  return Response.json({ ok: true });
}
