import { UserIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";

/** One message. Grey = the customer, blue = the seller, everywhere on the page. */
export function Bubble({ from, children }: { from: "client" | "you"; children: ReactNode }) {
  return (
    <div className={`msg msg--${from}`}>
      <span className="avatar"><UserIcon weight="fill" aria-hidden="true" /></span>
      <p><b>{from === "client" ? "العميل" : "إنت"}</b>{children}</p>
    </div>
  );
}
