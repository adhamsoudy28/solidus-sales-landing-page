import { CheckIcon, MinusIcon, XIcon } from "@phosphor-icons/react/ssr";

const MARK = { good: CheckIcon, mid: MinusIcon, bad: XIcon };

type Tone = "good" | "mid" | "bad";
const yes: [string, Tone] = ["أيوه", "good"];
const no: [string, Tone] = ["لأ", "bad"];
const some: [string, Tone] = ["أحياناً", "mid"];
const open: [string, Tone] = ["مش محددة", "mid"];

const COLS = ["خطة مرتبة", "تطبيق عملي", "مدرّب معاك", "المدة"];
const ROWS: { name: string; us?: boolean; cells: [string, Tone][] }[] = [
  { name: "كورس سوليدوس", us: true, cells: [yes, yes, yes, ["4 أيام", "good"]] },
  { name: "التجربة في الشغل", cells: [no, yes, some, open] },
  { name: "فيديوهات يوتيوب", cells: [some, no, no, open] },
  { name: "الكتب", cells: [yes, no, no, open] },
];

export function Comparison() {
  return (
    <section className="comparison">
      <h2>ليه كورس، واليوتيوب ببلاش؟</h2>
      <div className="cmp-card spot">
        <div className="cmp-scroll" tabIndex={0} role="region" aria-label="جدول المقارنة">
          <table>
            <thead>
              <tr>
                <td />
                {COLS.map((c) => (
                  <th key={c} scope="col">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.name} className={r.us ? "cmp-us" : undefined}>
                  <th scope="row">{r.name}</th>
                  {r.cells.map(([t, tone], i) => {
                    const Mark = MARK[tone];
                    const time = i === 3;
                    return (
                    <td key={COLS[i]}>
                      <span className={`pill pill--${tone}${time ? " pill--time" : ""}`}>
                        {!time && <Mark weight="bold" aria-hidden="true" />}
                        <span>{t}</span>
                      </span>
                    </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
