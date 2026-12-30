import { BrainIcon, HeartIcon, MicrophoneIcon, PersonIcon, ShieldCheckIcon, ShoppingBagIcon, SmileyIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";
import { FeatureDemo, SpinDemo } from "./Demos";
import { Check } from "./ui";

/**
 * The four parts of the VSL script. In every illustration grey is the customer and blue is the
 * seller, the two colours of the Solidus logo. Parts 3 and 4 can be tried by the visitor.
 */

const mind = (
  <div className="v-mind">
    <div className="v-note"><HeartIcon weight="duotone" /><span><b>عاطفة</b>«حاسس إنه يناسبني»</span></div>
    <div className="v-note"><BrainIcon weight="duotone" /><span><b>منطق</b>«فايدته تستاهل سعره»</span></div>
    <svg viewBox="0 0 300 60" preserveAspectRatio="none">
      <path d="M225 0C225 36 150 22 150 60M75 0C75 36 150 22 150 60" />
    </svg>
    <div className="v-result"><ShoppingBagIcon weight="duotone" />قرار الشراء</div>
  </div>
);

const SIGNALS = [
  { icon: <SmileyIcon weight="duotone" />, t: "تعبيرات الوش", w: "88%" },
  { icon: <MicrophoneIcon weight="duotone" />, t: "نبرة الصوت", w: "72%" },
  { icon: <PersonIcon weight="duotone" />, t: "وقفتك", w: "80%" },
];

const trust = (
  <div className="v-trust">
    <ul>
      {SIGNALS.map((s) => (
        <li key={s.t}>
          {s.icon}
          <span>{s.t}</span>
          <i><u style={{ width: s.w }} /></i>
        </li>
      ))}
    </ul>
    <div className="v-result"><ShieldCheckIcon weight="duotone" />ثقة العميل</div>
  </div>
);

const PARTS: { id: string; title: string; line: string; points: string[]; visual: ReactNode; live?: boolean }[] = [
  {
    id: "why",
    title: "تفهم العميل بيفكر في إيه",
    line: "ليه عميل بيشتري، وعميل تاني بيتردد؟ هتعرف إيه اللي بيحرّك قراره.",
    points: ["سيكولوجية البيع ودوافع الشراء", "دور العاطفة والمنطق في القرار", "تحليل شخصية العميل"],
    visual: mind,
  },
  {
    id: "trust",
    title: "تكسب ثقته من أول مقابلة",
    line: "العميل بياخد انطباع عنك قبل ما يسمع عرضك. هتتعلّم تخلّيه انطباع لصالحك.",
    points: ["تعبيرات الوش", "نبرة الصوت", "وقفتك وتفاعلك مع العميل"],
    visual: trust,
  },
  {
    id: "needs",
    title: "تعرف هو محتاج إيه فعلا",
    line: "بدل ما تشرح كتير وهو ساكت، هتسأله أسئلة تخلّيه يحكيلك مشكلته الحقيقية.",
    points: ["الاستماع الفعّال", "أسئلة SPIN بالترتيب", "الفرق بين اللي بيطلبه ودافعه الحقيقي"],
    visual: <SpinDemo />,
    live: true,
  },
  {
    id: "offer",
    title: "تقنعه من غير ما تضغط عليه",
    line: "العميل مش بيشتري مواصفات، بيشتري اللي هيستفيده منها.",
    points: ["تحويل الميزة لفايدة", "إقناع من غير ضغط", "عرض بيع منظّم في 60 ثانية"],
    visual: <FeatureDemo />,
    live: true,
  },
];

export function Parts() {
  return (
    <section className="parts">
      <h2>في الكورس هتتعلم إزاي</h2>
      <div className="parts-rows">
        {PARTS.map((p) => (
          <article className="part" key={p.id} id={p.id}>
            <div className="part-copy">
              <h3>{p.title}</h3>
              <p>{p.line}</p>
              <ul className="ticks">
                {p.points.map((b) => (
                  <li key={b}><Check />{b}</li>
                ))}
              </ul>
            </div>
            <div className="part-visual spot" aria-hidden={p.live ? undefined : true}>{p.visual}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
