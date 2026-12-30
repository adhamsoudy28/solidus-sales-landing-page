import { ChatsCircleIcon, ClockIcon, MapPinLineIcon, StudentIcon } from "@phosphor-icons/react/ssr";
import { Backdrop } from "./Backdrop";
import { Cta } from "./ui";
import { VslPlayer } from "./VslPlayer";

const FACTS = [
  { label: "من غير خبرة سابقة", Icon: StudentIcon },
  { label: "ساعتين بس في اليوم", Icon: ClockIcon },
  { label: "حضوري أو أونلاين", Icon: MapPinLineIcon },
  { label: "تتدرّب على مواقف حقيقية", Icon: ChatsCircleIcon },
];

export function Hero() {
  return (
    <section className="hero">
      <Backdrop />
      <h1>
        بطل تحفظ كلام البيع، <span className="accent">واتعلم تفهم العميل</span>
      </h1>
      <p className="hero-sub">
        كورس <strong>4 أيام</strong> مع الأستاذ أحمد بهاء الدين، بخبرة <strong>أكتر من 38 سنة</strong>.
      </p>

      <VslPlayer />
      <div className="hero-cta" id="register">
        <Cta />
      </div>

      <ul className="facts">
        {FACTS.map(({ label, Icon }) => (
          <li key={label}>
            <Icon weight="duotone" size={24} aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}
