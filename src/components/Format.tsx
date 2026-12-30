import { LaptopIcon, MapPinLineIcon, UserIcon } from "@phosphor-icons/react/ssr";

/** Each fact is drawn, not just labelled: four days, two hours on a clock, two places, a role-play. */
export function Format() {
  return (
    <section className="format">
      <h2>نظام الكورس</h2>
      <div className="format-cols">
        <div>
          <div className="f-art f-days" aria-hidden="true">{[1, 2, 3, 4].map((n) => <span key={n}>{n}</span>)}</div>
          <h3>4 أيام</h3>
          <p>محاضرة واحدة كل يوم.</p>
        </div>
        <div>
          <div className="f-art" aria-hidden="true">
            <svg viewBox="0 0 100 100" className="f-clock">
              <circle cx="50" cy="50" r="44" />
              <path d="M50 50V12A38 38 0 0 1 82.900 31Z" />
              <path d="M50 50V18M50 50 77 34.400" className="f-hands" />
            </svg>
          </div>
          <h3>ساعتين في اليوم</h3>
          <p>يعني 8 ساعات تدريب.</p>
        </div>
        <div>
          <div className="f-art f-place" aria-hidden="true">
            <span><MapPinLineIcon weight="duotone" /></span>
            <span><LaptopIcon weight="duotone" /></span>
          </div>
          <h3>حضوري أو أونلاين</h3>
          <p>في المعادي الجديدة، أو من مكانك.</p>
        </div>
        <div>
          <div className="f-art f-play" aria-hidden="true">
            <span><UserIcon weight="fill" /><i /></span>
            <span><UserIcon weight="fill" /><i /></span>
          </div>
          <h3>تطبيق عملي</h3>
          <p>تمارين ومواقف بيع بتمثّلها بنفسك.</p>
        </div>
      </div>
    </section>
  );
}
