import { HandshakeIcon, MagnifyingGlassIcon, PresentationIcon, HeartIcon, UserIcon } from "@phosphor-icons/react/ssr";

/** The customer in the middle. Each question jumps to the part of the course that answers it. */
const NODES = [
  { at: "tr", to: "why", q: "بيشتري ليه؟", part: "سيكولوجية البيع", Icon: HeartIcon },
  { at: "br", to: "trust", q: "يثق فيك إزاي؟", part: "الانطباع الأول والثقة", Icon: HandshakeIcon },
  { at: "tl", to: "needs", q: "محتاج إيه فعلا؟", part: "احتياج العميل", Icon: MagnifyingGlassIcon },
  { at: "bl", to: "offer", q: "يقتنع بإيه؟", part: "العرض والإقناع", Icon: PresentationIcon },
];

const LINES = ["M690 110C610 110 620 200 540 200", "M690 330C610 330 620 240 540 240", "M390 110C470 110 460 200 540 200", "M390 330C470 330 460 240 540 240"];

/** Phones: two questions above the customer, two below, joined by the same moving lines. */
const LINES_PHONE = ["M75 0C75 34 50 20 50 50", "M25 0C25 34 50 20 50 50", "M75 100C75 66 50 80 50 50", "M25 100C25 66 50 80 50 50"];

function Links({ lines, box, className }: { lines: string[]; box: string; className: string }) {
  return (
    <svg className={`hub-links ${className}`} viewBox={box} preserveAspectRatio="none" aria-hidden="true">
      {lines.map((d) => (
        <g key={d}>
          <path d={d} />
          <path d={d} pathLength={100} className="hub-pulse" />
        </g>
      ))}
    </svg>
  );
}

const TOPICS = [
  "دوافع الشراء", "الانطباع الأول", "لغة الجسد", "نبرة الصوت", "الاستماع الفعّال", "أسئلة SPIN",
  "تحليل شخصية العميل", "من الميزة للفايدة", "الإقناع من غير ضغط", "تمثيل المواقف", "عرض في 60 ثانية",
];

export function Hub() {
  return (
    <section className="hub">
      <h2>قبل ما العميل يشتري، لازم تعرف 4 حاجات</h2>
      <p className="lead">والكورس هيعلّمك توصلّهم واحدة واحدة.</p>

      <div className="hub-card">
        <Links lines={LINES} box="0 0 1080 440" className="hub-links--wide" />
        <Links lines={LINES_PHONE} box="0 0 100 100" className="hub-links--phone" />
        <div className="hub-core"><UserIcon weight="duotone" aria-hidden="true" />العميل</div>
        {NODES.map(({ at, to, q, part, Icon }) => (
          <a key={to} href={`#${to}`} className={`hub-node hub-node--${at}`}>
            <span className="tile"><Icon weight="duotone" aria-hidden="true" /></span>
            <span><strong>{q}</strong>{part}</span>
          </a>
        ))}
      </div>

      <div className="marquee">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {TOPICS.map((t) => <li key={t}>{t}</li>)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
