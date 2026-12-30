"use client";

import { CheckCircleIcon } from "@phosphor-icons/react/ssr";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { LEAD_ENDPOINT } from "@/lib/config";
import { checkPhone } from "@/lib/phone";
import { Arrow, Check } from "./ui";

type Errors = Partial<Record<"name" | "phone" | "send", string>>;

const goodName = (v: string) => (v.match(/\p{L}/gu)?.length ?? 0) >= 2;

/** Name and mobile, nothing else. Lives in the pop-up (LeadDialog). */
export function LeadForm() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [ok, setOk] = useState({ name: false, phone: false });
  const doneRef = useRef<HTMLDivElement>(null);

  // The form is gone once it is sent: move the focus to the confirmation.
  useEffect(() => {
    if (state === "done") doneRef.current?.focus({ preventScroll: true });
  }, [state]);

  /** Tick a field as soon as it is right, and drop its error while it is being fixed. */
  function check(field: "name" | "phone", value: string) {
    const good = field === "name" ? goodName(value) : checkPhone(value).ok;
    setOk((o) => ({ ...o, [field]: good }));
    if (good) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = String(f.get("name") ?? "").trim();
    const phone = checkPhone(String(f.get("phone") ?? ""));

    const next: Errors = {};
    if (!goodName(name)) next.name = "اكتب اسمك";
    if (!phone.ok) next.phone = phone.error;
    setErrors(next);
    const first = (["name", "phone"] as const).find((k) => next[k]);
    if (first || !phone.ok) {
      form.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }

    if (LEAD_ENDPOINT) {
      setState("sending");
      const utm = Object.fromEntries([...new URLSearchParams(location.search)].filter(([k]) => k.startsWith("utm_")));
      try {
        const res = await fetch(LEAD_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ course: "Sales Techniques", name, phone: phone.e164, ...utm }),
        });
        if (!res.ok) throw new Error(String(res.status));
      } catch {
        setState("idle");
        setErrors({ send: "بياناتك ما اتبعتتش. جرّب تاني، أو كلمنا على 01030020054." });
        return;
      }
    }
    setState("done");
  }

  if (state === "done") {
    return (
      <div className="form-card form-done" ref={doneRef} role="status" tabIndex={-1}>
        <span className="done-mark">
          <Check />
        </span>
        <h2>{LEAD_ENDPOINT ? "بياناتك وصلت" : "الفورم شغال"}</h2>
        <p>
          {LEAD_ENDPOINT
            ? "فريق سوليدوس هيكلمك بأقرب ميعاد وتفاصيل الحجز."
            : "دي نسخة معاينة: البيانات ما اتبعتتش لحد، لأن مكان استلام التسجيلات لسه ما اتحددش."}
        </p>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <h2>سجل بياناتك</h2>
      <p className="form-lead">فريق سوليدوس هيكلمك بأقرب ميعاد وتفاصيل الحجز، وبعدها إنت تقرر.</p>

      <div className="fields">
        <div className="field">
          <label htmlFor={`${id}name`}>الاسم</label>
          <input
            id={`${id}name`} name="name" autoComplete="name" onChange={(e) => check("name", e.target.value)}
            aria-invalid={!!errors.name} aria-describedby={`${id}name-e`}
          />
          {ok.name && <CheckCircleIcon weight="fill" className="field-ok" aria-hidden="true" />}
          <p className="err" id={`${id}name-e`}>{errors.name}</p>
        </div>
        <div className="field">
          <label htmlFor={`${id}phone`}>رقم الموبايل</label>
          <input
            id={`${id}phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" placeholder="01xxxxxxxxx"
            onChange={(e) => check("phone", e.target.value)}
            onBlur={(e) => {
              const r = checkPhone(e.target.value);
              if (e.target.value.trim() && !r.ok) setErrors((x) => ({ ...x, phone: r.error }));
            }}
            aria-invalid={!!errors.phone} aria-describedby={`${id}phone-e`}
          />
          {ok.phone && <CheckCircleIcon weight="fill" className="field-ok" aria-hidden="true" />}
          <p className="err" id={`${id}phone-e`}>{errors.phone}</p>
        </div>
        <button type="submit" className="btn" disabled={state === "sending"}>
          {state === "sending" ? "بنبعت بياناتك…" : "اعرف أقرب ميعاد"}
          <Arrow />
        </button>
      </div>
      {errors.send && <p className="err err--send" role="alert">{errors.send}</p>}
      <p className="consent">بالتسجيل إنت موافق إن فريق سوليدوس يتواصل معاك بالتليفون أو واتساب بخصوص الكورس.</p>
    </form>
  );
}
