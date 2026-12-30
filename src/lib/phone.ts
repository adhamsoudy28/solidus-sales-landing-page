export type PhoneCheck = { ok: true; e164: string } | { ok: false; error: string };

const bad = (error: string): PhoneCheck => ({ ok: false, error });
const FAKE = "الرقم ده شكله مش حقيقي. اكتب رقمك عشان نقدر نكلمك";

/** Mobile formats of the countries most likely to register from abroad (digits after the +). */
const ABROAD: [code: string, mobile: RegExp][] = [
  ["966", /^5\d{8}$/], // Saudi Arabia
  ["971", /^5\d{8}$/], // UAE
  ["965", /^[569]\d{7}$/], // Kuwait
  ["974", /^[3567]\d{7}$/], // Qatar
  ["973", /^[36]\d{7}$/], // Bahrain
  ["968", /^[79]\d{7}$/], // Oman
  ["962", /^7[789]\d{7}$/], // Jordan
];

const allSame = (d: string) => /^(\d)\1*$/.test(d);
/** 12345678, 34567890, 87654321… */
const isRun = (d: string) =>
  [1, 9].some((step) => [...d].every((c, i) => i === 0 || Number(c) === (Number(d[i - 1]) + step) % 10));

/**
 * Can this number exist, and does it look typed for real? It cannot tell whether the line is
 * switched on: only a code sent to the phone can.
 */
export function checkPhone(raw: string): PhoneCheck {
  const latin = raw
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x6f0));
  if (/\p{L}/u.test(latin)) return bad("اكتب الرقم بالأرقام بس");
  const s = latin.replace(/[^\d+]/g, "").replace(/^00/, "+");
  if (!/\d/.test(s)) return bad("اكتب رقم موبايلك");

  if (s.startsWith("+") && !s.startsWith("+20")) {
    const d = s.slice(1);
    const known = ABROAD.find(([code]) => d.startsWith(code));
    const fits = known ? known[1].test(d.slice(3)) : /^[1-9]\d{7,14}$/.test(d);
    if (!fits) return bad("الرقم مش مظبوط. راجع كود البلد والرقم");
    return allSame(d.slice(3)) || isRun(d.slice(3)) ? bad(FAKE) : { ok: true, e164: s };
  }

  // Egypt: 010…, 10…, 2010…, +2010… and +20010… are all the same number.
  const n = s.replace(/^\+20/, "").replace(/^20(?=1\d{9}$)/, "").replace(/^0/, "");
  if (!/^\d+$/.test(n)) return bad("الرقم مش مظبوط. راجعه تاني");
  if (!/^1([0125]|$)/.test(n)) return bad("رقم الموبايل بيبدأ بـ 010 أو 011 أو 012 أو 015. لو من بره مصر، ابدأ بـ + وكود البلد");
  if (n.length < 10) return bad("الرقم ناقص. رقم الموبايل 11 رقم");
  if (n.length > 10) return bad("الرقم فيه أرقام زيادة. رقم الموبايل 11 رقم");
  const line = n.slice(2);
  return allSame(line) || isRun(line) ? bad(FAKE) : { ok: true, e164: `+20${n}` };
}
