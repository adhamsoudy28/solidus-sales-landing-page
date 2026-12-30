"use client";

import { XIcon } from "@phosphor-icons/react/ssr";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { LeadForm } from "./LeadForm";

/** The only form on the page: every link to #register opens it here. */
export function LeadDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [used, setUsed] = useState(false); // stays true, so closing never loses what was typed

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (!(e.target as Element).closest?.('a[href="#register"]')) return;
      e.preventDefault();
      e.stopPropagation(); // before the smooth scroll sees it
      flushSync(() => setUsed(true));
      ref.current?.showModal();
      ref.current?.querySelector<HTMLElement>("input, .form-done")?.focus();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <dialog
      ref={ref} className="lead-dialog" aria-label="سجّل بياناتك" data-lenis-prevent
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      {used && <LeadForm />}
      <button type="button" className="dialog-x" aria-label="اقفل" onClick={() => ref.current?.close()}>
        <XIcon size={22} aria-hidden="true" />
      </button>
    </dialog>
  );
}
