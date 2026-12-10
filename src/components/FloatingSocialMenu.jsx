import { createElement, useRef, useState } from "react";
import { Plus, X } from "lucide-react";
import { contactLinks } from "../utils/siteLinks";

export default function FloatingSocialMenu() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  return (
    <div
      className="fixed bottom-6 right-6 z-50 hidden flex-col items-center lg:flex"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div id="floating-contact-links" hidden={!open} className={`${open ? "flex" : ""} mb-3 flex-col gap-2`}>
        {contactLinks.map(({ name, href, icon, external }) => (
          <a key={name} href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} aria-label={name} className="grid size-11 place-items-center rounded-full border border-[#eadcc7] bg-white text-[#73321b] shadow-sm hover:bg-[#ffedc1] focus-visible:outline-2 focus-visible:outline-offset-2">
            {createElement(icon, { size: 20, "aria-hidden": true })}
          </a>
        ))}
      </div>
      <button
        ref={toggle}
        type="button"
        aria-label={open ? "Close contact links" : "Open contact links"}
        aria-expanded={open}
        aria-controls="floating-contact-links"
        onClick={() => setOpen((visible) => !visible)}
        className="grid size-12 cursor-pointer place-items-center rounded-full bg-amber-300 text-[#2d211b] shadow-md hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        {open ? <X size={23} aria-hidden="true" /> : <Plus size={23} aria-hidden="true" />}
      </button>
    </div>
  );
}
