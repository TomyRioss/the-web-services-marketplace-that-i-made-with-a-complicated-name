"use client";

import type { ReactNode } from "react";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export const headingFont = "font-[family-name:var(--font-michroma)]";

export function FormSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="flex min-w-0 flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
      <legend
        className={cn(
          headingFont,
          "px-2 text-xs tracking-wide text-[#C9E94F] uppercase sm:text-sm"
        )}
      >
        {title}
      </legend>
      {children}
    </fieldset>
  );
}

export function Field({
  id,
  label,
  optional,
  error,
  hint,
  className,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <Label htmlFor={id} className="text-sm text-white">
        {label}
        {optional && <span className="text-white/50"> (opcional)</span>}
      </Label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-white/50">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-xs font-medium text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export function SelectField({
  id,
  label,
  placeholder,
  options,
  value,
  onChange,
  error,
}: {
  id: string;
  label: string;
  placeholder: string;
  options: readonly { readonly value: string; readonly label: string }[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  return (
    <Field id={id} label={label} error={error}>
      <Select
        value={value || null}
        onValueChange={(v) => onChange((v as string | null) ?? "")}
      >
        <SelectTrigger
          id={id}
          name={id}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className="h-10 w-full bg-white/5 text-white"
        >
          <SelectValue placeholder={placeholder}>
            {(v: string | null) =>
              options.find((o) => o.value === v)?.label ?? placeholder
            }
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}
