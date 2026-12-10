import { createElement, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { contactLinks, sitePages } from "../utils/siteLinks";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#954421]";
const links = sitePages.slice(0, -1);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (media.matches) setOpen(false);
    };
    const updateScroll = () => setScrolled(window.scrollY > 700);
    updateScroll();
    media.addEventListener("change", closeOnDesktop);
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => {
      media.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("scroll", updateScroll);
    };
  }, []);

  return (
    <>
      <nav
        aria-label="Main navigation"
        onKeyDown={(event) => {
          if (open && event.key === "Escape") {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
        onBlur={(event) => {
          if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        className="fixed inset-x-0 top-0 z-100 bg-white"
      >
        <div className="relative z-10 mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:h-20 lg:px-8">
          <Link to="/" onClick={() => setOpen(false)} className={`flex min-h-11 shrink-0 items-center rounded-sm text-xl font-extrabold tracking-tight sm:text-2xl ${focusRing}`}>
            MERRY BERRY
          </Link>
          <div className="hidden items-center gap-2 lg:flex xl:gap-4">
            {links.map(({ name, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={`relative flex min-h-11 items-center rounded-sm px-3 text-sm font-semibold text-stone-800 hover:text-amber-800 aria-[current=page]:text-amber-800 aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-3 aria-[current=page]:after:bottom-1 aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-amber-600 xl:text-base ${focusRing}`}
              >
                {name}
              </NavLink>
            ))}
            <Link to="/enquiry" className={`ml-2 flex min-h-11 items-center rounded-full bg-amber-300 px-5 font-semibold text-[#2d211b] hover:bg-amber-400 ${focusRing}`}>
              Enquiry
            </Link>
          </div>
          <button
            ref={toggle}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-site-menu"
            onClick={() => setOpen((visible) => !visible)}
            className={`grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl text-stone-800 hover:bg-amber-50 lg:hidden ${focusRing}`}
          >
            {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>

        {!open && !scrolled && (
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-6 left-0 w-full overflow-hidden leading-none lg:-bottom-[30px]">
            <svg className="block h-8 w-full rotate-180 drop-shadow-[0_3px_3px_rgba(0,0,0,0.12)] lg:h-10" viewBox="0 0 1440 80" preserveAspectRatio="none">
              <path fill="white" d="M0,40 Q45,0 90,40 T180,40 T270,40 T360,40 T450,40 T540,40 T630,40 T720,40 T810,40 T900,40 T990,40 T1080,40 T1170,40 T1260,40 T1350,40 T1440,40 V80 H0 Z" />
            </svg>
          </div>
        )}

        {open && <div aria-hidden="true" onClick={() => setOpen(false)} className="fixed inset-x-0 bottom-0 top-16 touch-none bg-[#2d211b]/35 lg:hidden" />}
        <div
          id="mobile-site-menu"
          hidden={!open}
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain rounded-b-3xl border-t border-[#eadcc7] bg-white px-4 pb-5 pt-3 shadow-lg sm:px-6 lg:hidden"
        >
          <ul className="mx-auto grid max-w-2xl gap-1 sm:grid-cols-2">
            {sitePages.map(({ name, to }) => (
              <li key={to} className="min-w-0">
                <NavLink
                  to={to}
                  end={to === "/"}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-11 items-center justify-between gap-2 rounded-xl px-4 py-2 font-semibold hover:bg-[#fff3d8] aria-[current=page]:bg-[#ffedc1] aria-[current=page]:text-[#73321b] ${focusRing}`}
                >
                  {name}<ArrowUpRight size={16} aria-hidden="true" className="text-[#8d4b2b]" />
                </NavLink>
              </li>
            ))}
          </ul>
          <div role="group" aria-label="Contact and social links" className="mx-auto mt-3 flex max-w-2xl flex-wrap items-center gap-2 border-t border-[#eadcc7] pt-3">
            {contactLinks.map(({ name, href, icon, external }) => (
              <a key={name} aria-label={name} href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className={`grid size-11 place-items-center rounded-full bg-[#fff3d8] text-[#73321b] hover:bg-amber-200 ${focusRing}`}>
                {createElement(icon, { size: 19, "aria-hidden": true })}
              </a>
            ))}
          </div>
        </div>
      </nav>
      <div aria-hidden="true" className="h-16 lg:h-20" />
    </>
  );
}
