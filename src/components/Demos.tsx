"use client";

import { BatteryFullIcon, SunHorizonIcon } from "@phosphor-icons/react/ssr";
import { useState } from "react";
import { Bubble } from "./Chat";

/** One made-up sale (a booking system for a clinic), so the four questions build on each other. */
const SPIN = [
  { l: "S", t: "الموقف", you: "بتسجّلوا حجوزات العيادة إزاي دلوقتي؟", client: "على ورق." },
  { l: "P", t: "المشكلة", you: "بيحصل إن ميعادين يدخلوا في بعض؟", client: "آه، كل أسبوع تقريباً." },
  { l: "I", t: "التأثير", you: "ولما ده بيحصل، المريض بيعمل إيه؟", client: "ساعات بيمشي ومش بيرجع." },
  { l: "N", t: "قيمة الحل", you: "لو المواعيد مش بتدخل في بعض، ده هيفرق معاك في إيه؟", client: "مش هخسر مرضى." },
];

export function SpinDemo() {
  const [i, setI] = useState(0);
  const s = SPIN[i];
  return (
    <div className="v-spin">
      <div className="spin-keys" dir="ltr" role="group" aria-label="جرّب أسئلة SPIN">
        {SPIN.map((x, n) => (
          <button key={x.l} type="button" aria-pressed={n === i} onClick={() => setI(n)}>
            <b>{x.l}</b>
            <span dir="rtl">{x.t}</span>
          </button>
        ))}
      </div>
      <div className="spin-talk" aria-live="polite" key={i}>
        <small>مثال · دوس على كل حرف وشوف السؤال</small>
        <Bubble from="you">{s.you}</Bubble>
        <Bubble from="client">{s.client}</Bubble>
      </div>
    </div>
  );
}

export function FeatureDemo() {
  const [benefit, setBenefit] = useState(true);
  return (
    <div className="v-feature">
      <div className={`phone${benefit ? " phone--on" : ""}`} aria-hidden="true">
        {benefit ? <SunHorizonIcon weight="duotone" /> : <BatteryFullIcon weight="duotone" />}
        <i /><i /><i />
      </div>
      <div>
        <div className="seg" role="group" aria-label="قارن بين الميزة والفايدة">
          <button type="button" aria-pressed={!benefit} onClick={() => setBenefit(false)}>ميزة</button>
          <button type="button" aria-pressed={benefit} onClick={() => setBenefit(true)}>فايدة</button>
        </div>
        <p aria-live="polite">{benefit ? "موبايلك يكمل معاك اليوم كله" : "بطارية 5000 مللي أمبير"}</p>
      </div>
    </div>
  );
}
