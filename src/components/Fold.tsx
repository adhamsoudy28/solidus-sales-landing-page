"use client";

import { useId, useState, type ReactNode } from "react";
import { stroke } from "./ui";

/** Shared open/close behaviour for the roadblocks list and the FAQ. */
export function Fold({ title, line, icon, children }: { title: string; line?: string; icon?: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={`fold${open ? " fold--open" : ""}${icon ? " fold--icon" : ""}`}>
      {icon && <span className="tile" aria-hidden="true">{icon}</span>}
      <div>
        <h3>
          <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
            <span>{title}</span>
            <svg viewBox="0 0 20 20" width="18" height="18" {...stroke}>
              <path d="m5 7.500 5 5 5-5" />
            </svg>
          </button>
        </h3>
        {line && <p className="fold-line">{line}</p>}
        <div className="fold-panel" id={id} inert={!open}>
          <div>{children}</div>
        </div>
      </div>
    </div>
  );
}
