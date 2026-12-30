import type { Metadata, Viewport } from "next";
import { Alexandria, IBM_Plex_Sans_Arabic } from "next/font/google";
import { LEAD_ENDPOINT, SITE_URL } from "@/lib/config";
import "./globals.css";

const display = Alexandria({ subsets: ["arabic", "latin"], variable: "--font-display", display: "swap" });
const body = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const title = "كورس تقنيات البيع مع أحمد بهاء الدين | Solidus Education";
const description =
  "بطل تحفظ كلام البيع، واتعلم تفهم العميل. 4 أيام تدريب عملي مع الأستاذ أحمد بهاء الدين، حضوري في المعادي أو أونلاين.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  // Stay out of search results until the form really sends leads somewhere.
  robots: { index: Boolean(LEAD_ENDPOINT), follow: Boolean(LEAD_ENDPOINT) },
  openGraph: { title, description, url: "/", type: "website", locale: "ar_EG", images: ["/media/vsl-still.jpg"] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#060d17" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar-EG" dir="rtl" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
