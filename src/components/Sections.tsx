import {
  BriefcaseIcon, BuildingsIcon, ChatsCircleIcon, HandshakeIcon, HeartIcon, MagnifyingGlassIcon, PresentationIcon,
  TimerIcon, UsersThreeIcon,
} from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { PRICE } from "@/lib/config";
import { Backdrop } from "./Backdrop";
import { Cta } from "./ui";

function Logo({ width = 148 }: { width?: number }) {
  return <Image src="/logo.png" alt="Solidus Education" width={width} height={Math.round((width * 414) / 1600)} />;
}

export function Nav() {
  return (
    <header className="nav">
      <a href="https://solidus-edu.com/" aria-label="Solidus Education">
        <Logo />
      </a>
      <a href="#register" className="btn btn--small nav-cta">اعرف أقرب ميعاد</a>
    </header>
  );
}

export function Trainer() {
  return (
    <section className="trainer">
      <div className="trainer-card spot">
        <div className="trainer-photo">
          <Image src="/media/trainer.jpg" alt="أحمد بهاء الدين" fill sizes="(max-width: 800px) 100vw, 420px" />
        </div>
        <div>
          <p className="trainer-role">هتتعلّم على إيد الأستاذ</p>
          <h2>أحمد بهاء الدين</h2>
          <p className="trainer-num">
            <b>+38</b> سنة خبرة في الشرق الأوسط والخليج
          </p>
          <ul className="ticks">
            <li><UsersThreeIcon weight="duotone" aria-hidden="true" />بنى فرق مبيعات</li>
            <li><BriefcaseIcon weight="duotone" aria-hidden="true" />طوّر مديرين</li>
            <li><BuildingsIcon weight="duotone" aria-hidden="true" />درّب شركات</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Sits where Remote IQ has its guarantee. Solidus offers none, so this is the course's take-away. */
export function PitchCard() {
  return (
    <section className="pitch">
      <div className="big-card">
        <Backdrop card />
        <div className="dial" aria-hidden="true">
          <svg viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="92" pathLength={60} className="dial-ticks" />
            <circle cx="100" cy="100" r="78" pathLength={100} className="dial-arc" />
          </svg>
          <span><b>60</b>ثانية</span>
        </div>
        <h2>
          هتخرج من الكورس <span className="accent">بعرض بيع في 60 ثانية</span>
        </h2>
        <p className="lead">تحضّره وتقدّمه بنفسك، بدل ما تتلخبط قدام العميل.</p>
        <Cta />
      </div>
    </section>
  );
}

const OFFER = [
  ["تفهم العميل بيشتري ليه", "سيكولوجية البيع", HeartIcon],
  ["تكسب ثقته من أول مقابلة", "لغة الجسد", HandshakeIcon],
  ["تعرف محتاج إيه فعلاً", "أسئلة SPIN", MagnifyingGlassIcon],
  ["تقنعه من غير ضغط", "العرض والإقناع", PresentationIcon],
  ["تتدرّب على مواقف حقيقية", "تمثيل أدوار", ChatsCircleIcon],
  ["تقدّم عرضك في 60 ثانية", "تطبيق عملي", TimerIcon],
] as const;

/** The price shows here and in the FAQ. Ads still leave it out. */
export function Offer() {
  return (
    <section className="offer">
      <h2>كل ده في 4 أيام</h2>
      <div className="offer-card spot">
        <Logo width={132} />
        <p className="offer-big">8 ساعات تدريب</p>
        <p className="offer-sub">ساعتين في اليوم، حضوري أو أونلاين</p>
        <ul>
          {OFFER.map(([a, b, Icon]) => (
            <li key={a}>
              <Icon weight="duotone" aria-hidden="true" />
              <span>{a}</span>
              <i aria-hidden="true" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <p className="offer-price">
          <span>سعر الكورس كله</span>
          <strong>{PRICE} <small>جنيه</small></strong>
        </p>
        <Cta />
        <p className="offer-note">تسجيل بياناتك مش حجز. اعرف التفاصيل الأول، وبعدها قرر.</p>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="final">
      <div className="big-card">
        <Backdrop card />
        <h2>
          كلم العميل الجاي <span className="accent">وإنت عارف هتقول إيه</span>
        </h2>
        <p className="lead">سجّل بياناتك، وفريق سوليدوس هيكلمك بأقرب ميعاد.</p>
        <Cta />
      </div>
    </section>
  );
}

/** Phones only: the button stays in reach of the thumb once the form has scrolled away. */
export function StickyCta() {
  return (
    <div className="sticky-cta">
      <Cta />
    </div>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <p>
        68 شارع اللاسلكي، المعادي الجديدة، القاهرة
        <br />
        <a href="tel:+201030020054" dir="ltr">0103 002 0054</a> · <a href="mailto:info@solidus-edu.com">info@solidus-edu.com</a>
      </p>
      <p>الموقع ده مش تابع لفيسبوك أو لشركة Meta Platforms, Inc. ومش معتمد منهم بأي شكل.</p>
      <p>© 2026 Solidus Education</p>
    </footer>
  );
}
