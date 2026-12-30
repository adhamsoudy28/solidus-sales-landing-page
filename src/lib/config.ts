/** Everything that changes without touching the design lives here. */

/** Public URL (canonical + share image). Vercel fills it in; SITE_URL overrides it. */
export const SITE_URL =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3500");

/**
 * The VSL. Fill in ONE of `wistiaId` or `src` (a file in /public or a full URL).
 * While both are empty the hero shows a still of the trainer marked as the video's place.
 * `aspect` is width / height: 16/9 for a landscape video, 9/16 for a vertical one.
 */
export const VSL: { wistiaId: string; src: string; poster: string; aspect: number } = {
  wistiaId: "8tu799bxa8",
  src: "",
  poster: "/media/vsl-still.jpg",
  aspect: 16 / 9,
};

/**
 * Where the form POSTs its JSON. NOT DECIDED YET, so it is empty: the form validates but
 * sends nothing, and its thank-you state says so. Set NEXT_PUBLIC_LEAD_ENDPOINT before launch.
 */
export const LEAD_ENDPOINT = process.env.NEXT_PUBLIC_LEAD_ENDPOINT ?? "";

/** Course price in EGP, as listed on solidus-edu.com/courses/sales-techniques. */
export const PRICE = "3,000";
