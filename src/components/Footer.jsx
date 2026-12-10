import { createElement } from "react";
import { Clock, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { contactLinks, sitePages } from "../utils/siteLinks";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#954421]";

export default function Footer() {
  return (
    <footer className="border-t border-[#eadcc7] bg-[#fff3dd] text-[#2d211b]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-5 px-4 py-6 sm:gap-7 sm:px-6 md:grid-cols-[1.15fr_1fr_1fr] md:py-9 lg:px-8">
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className={`inline-flex min-h-11 items-center rounded-sm text-xl font-extrabold tracking-tight ${focusRing}`}>MERRY BERRY</Link>
          <p className="text-sm text-[#634735]">Ice cream, fried chicken and shakes.</p>
          <div role="group" aria-label="Social links" className="mt-3 flex flex-wrap gap-2">
            {contactLinks.map(({ name, href, icon, external }) => (
              <a key={name} href={href} aria-label={name} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className={`grid size-11 place-items-center rounded-full border border-[#e5c79d] bg-white text-[#73321b] hover:bg-[#ffedc1] ${focusRing}`}>
                {createElement(icon, { size: 18, "aria-hidden": true })}
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Footer navigation" className="min-w-0">
          <h2 className="font-bold">Explore</h2>
          <ul className="mt-2 grid md:grid-cols-2">
            {sitePages.slice(1).map(({ name, to }) => (
              <li key={to}>
                <Link to={to} className={`inline-flex min-h-11 items-center rounded-sm font-medium text-[#634735] hover:text-[#73321b] hover:underline ${focusRing}`}>{name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0">
          <h2 className="font-bold">Visit us</h2>
          <p className="mt-3 flex items-start gap-1.5 text-sm text-[#634735]"><MapPin size={17} aria-hidden="true" className="shrink-0" /> Salem, Tamil Nadu</p>
          <p className="mt-2 flex items-start gap-1.5 text-sm text-[#634735]"><Clock size={17} aria-hidden="true" className="shrink-0" /> Daily, 10 AM–9 PM</p>
          <Link to="/enquiry#visit" className={`mt-2 inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-[#73321b] underline underline-offset-3 ${focusRing}`}>View location</Link>
        </div>
      </div>
      <p className="border-t border-[#eadcc7] px-4 py-3 text-center text-xs text-[#634735]">© {new Date().getFullYear()} Merry Berry</p>
    </footer>
  );
}
