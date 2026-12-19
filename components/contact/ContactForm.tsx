"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, MessageCircle, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  BUDGETS,
  ROLES,
  SERVICES,
  SOURCES,
  STAGES,
  TIMELINES,
  validateContact,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

import { Field, FormSection, SelectField, headingFont } from "./FormSection";

const WHATSAPP_URL = "https://wa.me/5491171410652";
const GOAL_MIN = 30;
const GOAL_MAX = 1500;

type FormState = {
  name: string;
  email: string;
  whatsapp: string;
  company: string;
  role: string;
  service: string;
  stage: string;
  goal: string;
  reference: string;
  budget: string;
  timeline: string;
  source: string;
  consent: boolean;
  website_url: string;
};

type Errors = Record<string, string>;

class ApiError extends Error {}

const FIELD_ORDER = [
  "name",
  "email",
  "whatsapp",
  "company",
  "role",
  "service",
  "stage",
  "goal",
  "reference",
  "budget",
  "timeline",
  "source",
  "consent",
];

const inputClass = "h-10 bg-white/5 text-white placeholder:text-white/40";

export default function ContactForm({
  defaultService,
}: {
  defaultService?: string;
}) {
  const initialService = SERVICES.some((s) => s.value === defaultService)
    ? (defaultService as string)
    : "";
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    whatsapp: "",
    company: "",
    role: "",
    service: initialService,
    stage: "",
    goal: "",
    reference: "",
    budget: "",
    timeline: "",
    source: "",
    consent: false,
    website_url: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: "" }));
  };

  const text = (key: keyof FormState) => ({
    id: key,
    name: key,
    value: form[key] as string,
    onChange: (e: { target: { value: string } }) => set(key, e.target.value),
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });

  const focusFirstError = (errs: Errors) => {
    const first = FIELD_ORDER.find((k) => errs[k]);
    if (!first) return;
    const root = formRef.current;
    const el =
      first === "consent"
        ? root?.querySelector<HTMLElement>(
            '#consent-field [role="checkbox"], #consent-field button'
          )
        : root?.querySelector<HTMLElement>(`#${first}`);
    el?.focus();
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setServerError("");

    const result = validateContact({
      ...form,
      company: form.company.trim() || undefined,
      reference: form.reference.trim() || undefined,
    });
    if (!result.ok) {
      setErrors(result.errors);
      focusFirstError(result.errors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok) {
        setSent(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (res.status === 422 && body?.errors) {
        setErrors(body.errors);
        focusFirstError(body.errors);
        setServerError("Revisá los campos marcados.");
        return;
      }
      throw new ApiError(
        typeof body?.error === "string" && body.error
          ? body.error
          : "No pudimos enviar tu consulta. Probá de nuevo."
      );
    } catch (err) {
      console.error("[ContactForm] envío fallido:", err);
      if (err instanceof ApiError) {
        setServerError(err.message);
      } else {
        setServerError(
          "No pudimos conectarnos. Revisá tu conexión y probá de nuevo, o escribinos por WhatsApp."
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-5 rounded-2xl border border-[#C9E94F]/30 bg-white/[0.03] p-8 text-center sm:p-12"
      >
        <CheckCircle2 className="size-12 text-[#C9E94F]" aria-hidden />
        <h2 className={cn(headingFont, "text-xl text-white sm:text-2xl")}>
          ¡Recibimos tu consulta!
        </h2>
        <p className="max-w-md text-white/70">
          Te respondemos por WhatsApp o email en menos de 24 h.
        </p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/"
            className={cn(
              headingFont,
              "inline-flex h-11 items-center justify-center rounded-lg bg-[#C9E94F] px-6 text-xs text-black transition hover:bg-[#C9E94F]/80"
            )}
          >
            Volver al inicio
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              headingFont,
              "inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/20 px-6 text-xs text-white transition hover:bg-white/10"
            )}
          >
            <MessageCircle className="size-4" aria-hidden />
            WhatsApp
          </a>
        </div>
      </div>
    );
  }

  const goalLen = form.goal.trim().length;

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-6"
    >
      <FormSection title="Sobre vos">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="name" label="Nombre" error={errors.name}>
            <Input
              {...text("name")}
              autoComplete="name"
              placeholder="Tu nombre"
              className={inputClass}
            />
          </Field>
          <Field id="email" label="Email" error={errors.email}>
            <Input
              {...text("email")}
              type="email"
              autoComplete="email"
              placeholder="vos@empresa.com"
              className={inputClass}
            />
          </Field>
          <Field id="whatsapp" label="WhatsApp" error={errors.whatsapp}>
            <Input
              {...text("whatsapp")}
              type="tel"
              autoComplete="tel"
              placeholder="+54 9 11 ..."
              className={inputClass}
            />
          </Field>
          <Field id="company" label="Empresa" optional error={errors.company}>
            <Input
              {...text("company")}
              autoComplete="organization"
              placeholder="Nombre de tu empresa"
              className={inputClass}
            />
          </Field>
        </div>
        <SelectField
          id="role"
          label="Rol en la decisión"
          placeholder="Elegí una opción"
          options={ROLES}
          value={form.role}
          onChange={(v) => set("role", v)}
          error={errors.role}
        />
      </FormSection>

      <FormSection title="Tu proyecto">
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            id="service"
            label="Servicio"
            placeholder="¿Qué necesitás?"
            options={SERVICES}
            value={form.service}
            onChange={(v) => set("service", v)}
            error={errors.service}
          />
          <SelectField
            id="stage"
            label="Etapa del proyecto"
            placeholder="¿En qué etapa estás?"
            options={STAGES}
            value={form.stage}
            onChange={(v) => set("stage", v)}
            error={errors.stage}
          />
        </div>
        <Field
          id="goal"
          label="Objetivo"
          error={errors.goal}
          hint="Contanos qué querés lograr y para quién."
        >
          <Textarea
            {...text("goal")}
            rows={5}
            maxLength={GOAL_MAX}
            placeholder="Ej: una tienda online para vender X a clientes de Y..."
            className="min-h-32 bg-white/5 text-white placeholder:text-white/40"
          />
          <p
            className={cn(
              "text-right text-xs",
              goalLen > 0 && goalLen < GOAL_MIN
                ? "text-amber-300"
                : "text-white/50"
            )}
          >
            {goalLen}/{GOAL_MAX} (mín. {GOAL_MIN})
          </p>
        </Field>
        <Field
          id="reference"
          label="Link de referencia"
          optional
          error={errors.reference}
        >
          <Input
            {...text("reference")}
            type="url"
            inputMode="url"
            placeholder="https://..."
            className={inputClass}
          />
        </Field>
      </FormSection>

      <FormSection title="Alcance">
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            id="budget"
            label="Presupuesto estimado"
            placeholder="Elegí un rango"
            options={BUDGETS}
            value={form.budget}
            onChange={(v) => set("budget", v)}
            error={errors.budget}
          />
          <SelectField
            id="timeline"
            label="Plazo deseado"
            placeholder="¿Para cuándo lo necesitás?"
            options={TIMELINES}
            value={form.timeline}
            onChange={(v) => set("timeline", v)}
            error={errors.timeline}
          />
        </div>
      </FormSection>

      <FormSection title="Cómo nos conociste">
        <SelectField
          id="source"
          label="¿Por dónde llegaste?"
          placeholder="Elegí una opción"
          options={SOURCES}
          value={form.source}
          onChange={(v) => set("source", v)}
          error={errors.source}
        />
      </FormSection>

      {/* Honeypot: invisible para personas, los bots lo completan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor="website_url">No completar</label>
        <input
          id="website_url"
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website_url}
          onChange={(e) => set("website_url", e.target.value)}
        />
      </div>

      <div id="consent-field" className="flex flex-col gap-1.5">
        <div className="flex items-start gap-3">
          <Checkbox
            id="consent"
            name="consent"
            checked={form.consent}
            onCheckedChange={(c) => set("consent", c === true)}
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-0.5"
          />
          <label htmlFor="consent" className="text-sm text-white/80">
            Acepto que me contacten por este pedido.
          </label>
        </div>
        {errors.consent && (
          <p
            id="consent-error"
            role="alert"
            className="text-xs font-medium text-red-400"
          >
            {errors.consent}
          </p>
        )}
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200"
        >
          <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>{serverError}</span>
        </div>
      )}

      <Button
        type="submit"
        disabled={submitting}
        className={cn(
          headingFont,
          "h-12 w-full rounded-lg bg-[#C9E94F] text-xs text-black hover:bg-[#C9E94F]/80 sm:w-auto sm:self-start sm:px-10"
        )}
      >
        {submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Enviando...
          </>
        ) : (
          "Enviar consulta"
        )}
      </Button>
    </form>
  );
}
