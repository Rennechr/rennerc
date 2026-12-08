"use client";

import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";

export function HeaderMenu({ items }: { items: readonly { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <div className="mobile-nav" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        trigger.current?.focus();
      }
    }}>
      <button ref={trigger} className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-nav-links" onClick={() => setOpen(!open)}>
        {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        Menü
      </button>
      <nav id="mobile-nav-links" aria-label="Mobile Hauptnavigation" className="mobile-links" hidden={!open}>
        {[...items, { href: "#kontakt", label: "Kontakt" }].map(({ href, label }) => (
          <a href={`/${href}`} key={href} onClick={(event) => {
            setOpen(false);
            if (window.location.pathname === "/") {
              const target = document.getElementById(href.slice(1));
              if (target) {
                event.preventDefault();
                window.location.hash = href;
                target.focus({ preventScroll: true });
              }
            }
          }}>{label}</a>
        ))}
      </nav>
    </div>
  );
}
