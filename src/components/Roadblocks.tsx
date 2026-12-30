import { BarbellIcon, ClockIcon, LaptopIcon, StudentIcon } from "@phosphor-icons/react/ssr";
import { Fold } from "./Fold";

const ROWS = [
  {
    Icon: StudentIcon,
    title: "«أنا مش بعرف أبيع»",
    line: "البيع بيتعلّم. الكورس للمبتدئين، وبيبدأ معاك من الأساس.",
    steps: ["نبدأ بفهم العميل ودوافع الشراء", "بعدها الانطباع الأول ولغة الجسد", "بعدها الأسئلة اللي توصلك لاحتياجه", "وفي الآخر العرض والإقناع"],
  },
  {
    Icon: ClockIcon,
    title: "«معنديش وقت»",
    line: "ساعتين في اليوم، لمدة 4 أيام بس.",
    steps: ["8 ساعات تدريب على بعض", "محاضرة واحدة في اليوم", "هتعرف المواعيد من فريق سوليدوس قبل ما تحجز"],
  },
  {
    Icon: LaptopIcon,
    title: "«المكان بعيد عليا»",
    line: "احضر أونلاين من مكانك، أو تعالى مقر سوليدوس في المعادي الجديدة.",
    steps: ["حضوري: 68 شارع اللاسلكي، المعادي الجديدة، القاهرة", "أونلاين: من أي مكان", "قول لفريق سوليدوس إنت مفضّل إيه لما يكلمك"],
  },
  {
    Icon: BarbellIcon,
    title: "«مش عايز كلام نظري»",
    line: "هتتمرّن على البيع بنفسك جوه الكورس، مش هتسمع وبس.",
    steps: ["تمارين تفاعلية", "تمثيل أدوار في مواقف بيع حقيقية", "تحليل لشخصيات العملاء", "عرض بيع في 60 ثانية تحضّره وتقدّمه بنفسك"],
  },
];

export function Roadblocks() {
  return (
    <section className="roadblocks">
      <h2>إيه اللي ممكن يكون موقفك؟</h2>
      <div className="folds">
        {ROWS.map((r) => (
          <Fold key={r.title} icon={<r.Icon weight="duotone" />} title={r.title} line={r.line}>
            <ol>
              {r.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </Fold>
        ))}
      </div>
    </section>
  );
}
