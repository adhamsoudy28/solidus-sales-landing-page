"use client";

import { HeadsetIcon, StorefrontIcon, StudentIcon } from "@phosphor-icons/react/ssr";
import { useRef, useState, type KeyboardEvent } from "react";
import { Bubble } from "./Chat";
import { Arrow } from "./ui";

/** Tabs by audience. The visual is a short made-up exchange, labelled as an example. */
const WHO = [
  {
    Icon: HeadsetIcon,
    tab: "بشتغل في المبيعات",
    title: "العميل يقولك «هفكر وأرد عليك»، ويختفي",
    line: "هتتعلّم تسأل صح، عشان تفهم إيه اللي ورا تردده.",
    client: "هفكر وأرد عليك.",
    you: "تمام. إيه أكتر حاجة محتاج تتأكد منها قبل ما تقرر؟",
  },
  {
    Icon: StorefrontIcon,
    tab: "صاحب بيزنس أو فريلانسر",
    title: "تقول السعر، والعميل يقولك «غالي»",
    line: "هتتعلّم توضّح الفايدة، عشان يشوف القيمة مش السعر بس.",
    client: "السعر عالي شوية.",
    you: "خليني أفهم الأول: المشكلة دي مأثرة على شغلك إزاي؟",
  },
  {
    Icon: StudentIcon,
    tab: "طالب أو خريج جديد",
    title: "عايز تشتغل سيلز، ومش عارف تبدأ منين",
    line: "هتتعلّم الأساسيات، وتتدرّب على مواقف بيع حقيقية.",
    client: "احكيلي عن المنتج.",
    you: "أكيد. بس الأول، إيه أهم حاجة بتدوّر عليها فيه؟",
  },
];

export function WhoFor() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const w = WHO[active];

  function onKey(e: KeyboardEvent, i: number) {
    // Right-to-left tabs: the left arrow goes forward.
    const step = { ArrowLeft: 1, ArrowRight: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (i + step + WHO.length) % WHO.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className="whofor">
      <h2>الموقف ده بيحصل معاك؟</h2>
      <div className="tabs-wrap">
        <div className="tabs" role="tablist" aria-label="الكورس لمين">
          {WHO.map((x, i) => (
            <button
              key={x.tab} type="button" role="tab" id={`tab-${i}`} aria-selected={i === active} aria-controls="who-panel"
              tabIndex={i === active ? 0 : -1} ref={(el) => { tabs.current[i] = el; }}
              onClick={() => setActive(i)} onKeyDown={(e) => onKey(e, i)}
            >
              <x.Icon weight="duotone" aria-hidden="true" />
              {x.tab}
            </button>
          ))}
        </div>
      </div>
      <div className="who-card spot" role="tabpanel" id="who-panel" aria-labelledby={`tab-${active}`}>
        <div className="who-copy">
          <h3>{w.title}</h3>
          <p>{w.line}</p>
          <a href="#register" className="link">
            اعرف أقرب ميعاد <Arrow />
          </a>
        </div>
        <div className="chat" key={active}>
          <small>مثال</small>
          <Bubble from="client">{w.client}</Bubble>
          <Bubble from="you">{w.you}</Bubble>
        </div>
      </div>
    </section>
  );
}
