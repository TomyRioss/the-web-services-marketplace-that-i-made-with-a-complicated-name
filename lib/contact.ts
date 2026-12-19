export const SERVICES = [
  { value: "web", label: "Programación Web" },
  { value: "automatizacion", label: "Automatización" },
  { value: "saas", label: "SaaS desde cero" },
  { value: "tienda", label: "Tienda Online" },
  { value: "otro", label: "Otro / no sé todavía" },
] as const;

export const STAGES = [
  { value: "idea", label: "Solo una idea" },
  { value: "bocetos", label: "Tengo bocetos o requisitos" },
  { value: "mejorar", label: "Tengo algo hecho y quiero mejorarlo" },
  { value: "reemplazar", label: "Quiero reemplazar una solución actual" },
] as const;

export const BUDGETS = [
  { value: "b0", label: "Menos de USD 500" },
  { value: "b1", label: "USD 500 a 1.500" },
  { value: "b2", label: "USD 1.500 a 5.000" },
  { value: "b3", label: "Más de USD 5.000" },
  { value: "bx", label: "Todavía no lo sé" },
] as const;

export const TIMELINES = [
  { value: "t0", label: "Urgente, menos de 1 mes" },
  { value: "t1", label: "Entre 1 y 3 meses" },
  { value: "t2", label: "Entre 3 y 6 meses" },
  { value: "t3", label: "Sin apuro, estoy explorando" },
] as const;

export const ROLES = [
  { value: "decide", label: "Soy quien decide" },
  { value: "participa", label: "Participo en la decisión" },
  { value: "investiga", label: "Investigo para otra persona" },
] as const;

export const SOURCES = [
  { value: "instagram", label: "Instagram" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "google", label: "Google" },
  { value: "recomendacion", label: "Recomendación" },
  { value: "otro", label: "Otro" },
] as const;

export type ContactPayload = {
  name: string;
  email: string;
  whatsapp: string;
  company?: string;
  service: string;
  stage: string;
  goal: string;
  budget: string;
  timeline: string;
  role: string;
  reference?: string;
  source: string;
  consent: boolean;
  website_url?: string;
};

type Option = { value: string; label: string };

const labelOf = (list: readonly Option[], value: string) =>
  list.find((o) => o.value === value)?.label ?? value;

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s-]*$/;

export function validateContact(
  raw: unknown,
):
  | { ok: true; data: ContactPayload }
  | { ok: false; errors: Record<string, string> } {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const name = str(r.name);
  const email = str(r.email);
  const whatsapp = str(r.whatsapp);
  const company = str(r.company);
  const service = str(r.service);
  const stage = str(r.stage);
  const goal = str(r.goal);
  const budget = str(r.budget);
  const timeline = str(r.timeline);
  const role = str(r.role);
  const reference = str(r.reference);
  const source = str(r.source);
  const consent = r.consent === true;

  if (name.length < 2) errors.name = "Ingresá tu nombre.";
  if (!EMAIL_RE.test(email)) errors.email = "Ingresá un email válido.";

  const digits = whatsapp.replace(/\D/g, "");
  if (!PHONE_RE.test(whatsapp) || digits.length < 8 || digits.length > 16)
    errors.whatsapp = "Ingresá un WhatsApp válido (8 a 16 dígitos).";

  const checks: [string, string, readonly Option[], string][] = [
    ["service", service, SERVICES, "Elegí un servicio."],
    ["stage", stage, STAGES, "Elegí en qué etapa estás."],
    ["budget", budget, BUDGETS, "Elegí un presupuesto."],
    ["timeline", timeline, TIMELINES, "Elegí un plazo."],
    ["role", role, ROLES, "Elegí tu rol."],
    ["source", source, SOURCES, "Contanos cómo nos conociste."],
  ];
  for (const [key, val, list, msg] of checks) {
    if (!list.some((o) => o.value === val)) errors[key] = msg;
  }

  if (goal.length < 30) errors.goal = "Contanos un poco más (mínimo 30 caracteres).";
  else if (goal.length > 1500) errors.goal = "Máximo 1500 caracteres.";

  if (reference) {
    let okUrl = false;
    try {
      const u = new URL(reference);
      okUrl = u.protocol === "http:" || u.protocol === "https:";
    } catch {
      okUrl = false;
    }
    if (!okUrl) errors.reference = "Ingresá una URL válida (http/https).";
  }

  if (!consent) errors.consent = "Necesitamos tu consentimiento.";

  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name,
      email,
      whatsapp,
      company: company || undefined,
      service,
      stage,
      goal,
      budget,
      timeline,
      role,
      reference: reference || undefined,
      source,
      consent: true,
    },
  };
}

export function scoreLead(d: ContactPayload): {
  score: number;
  label: "alto" | "medio" | "bajo";
  reasons: string[];
} {
  const MAX = 25 + 20 + 20 + 12 + 8 + 5 + 5 + 5;
  const reasons: string[] = [];
  let pts = 0;

  const budget = { b3: 25, b2: 20, b1: 12, b0: 3, bx: 5 }[d.budget] ?? 0;
  pts += budget;
  reasons.push(`Presupuesto ${labelOf(BUDGETS, d.budget)}`);

  const time = { t0: 20, t1: 20, t2: 10, t3: 3 }[d.timeline] ?? 0;
  pts += time;
  reasons.push(`Plazo: ${labelOf(TIMELINES, d.timeline)}`);

  const role = { decide: 20, participa: 12, investiga: 3 }[d.role] ?? 0;
  pts += role;
  reasons.push(
    d.role === "decide"
      ? "Decide directamente"
      : d.role === "participa"
        ? "Participa en la decisión"
        : "Investiga para otra persona",
  );

  const stage = { bocetos: 12, mejorar: 12, reemplazar: 12, idea: 6 }[d.stage] ?? 0;
  pts += stage;
  reasons.push(`Etapa: ${labelOf(STAGES, d.stage)}`);

  if (d.goal.length >= 200) {
    pts += 8;
    reasons.push("Describió el proyecto en detalle");
  } else if (d.goal.length >= 100) {
    pts += 4;
    reasons.push("Describió el proyecto");
  }
  if (d.reference) {
    pts += 5;
    reasons.push("Compartió una referencia");
  }
  if (d.company) {
    pts += 5;
    reasons.push(`Empresa: ${d.company}`);
  }
  if (d.whatsapp) pts += 5;

  const score = Math.max(0, Math.min(100, Math.round((pts / MAX) * 100)));
  const label = score >= 65 ? "alto" : score >= 40 ? "medio" : "bajo";
  return { score, label, reasons };
}

export function formatLeadText(
  d: ContactPayload,
  s: ReturnType<typeof scoreLead>,
): string {
  return [
    `Nuevo contacto — Interés ${s.label.toUpperCase()} (${s.score}/100)`,
    "",
    `Nombre: ${d.name}`,
    `Email: ${d.email}`,
    `WhatsApp: ${d.whatsapp}`,
    `Empresa: ${d.company || "—"}`,
    "",
    `Servicio: ${labelOf(SERVICES, d.service)}`,
    `Etapa: ${labelOf(STAGES, d.stage)}`,
    `Presupuesto: ${labelOf(BUDGETS, d.budget)}`,
    `Plazo: ${labelOf(TIMELINES, d.timeline)}`,
    `Rol: ${labelOf(ROLES, d.role)}`,
    `Referencia: ${d.reference || "—"}`,
    `Cómo nos conoció: ${labelOf(SOURCES, d.source)}`,
    "",
    "Objetivo del proyecto:",
    d.goal,
    "",
    `Puntaje: ${s.score}/100 (${s.label})`,
    "Razones:",
    ...s.reasons.map((r) => `- ${r}`),
  ].join("\n");
}
