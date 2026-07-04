import { Analytics as VercelAnalytics } from "@vercel/analytics/next";

/** Vercel Analytics — cookieless and privacy-friendly — behind an env flag so it
 *  stays off in development and ships only when NEXT_PUBLIC_ANALYTICS is "true". */
export function Analytics() {
  if (process.env.NEXT_PUBLIC_ANALYTICS !== "true") {
    return null;
  }
  return <VercelAnalytics />;
}
