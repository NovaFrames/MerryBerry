import { ArrowDown, ArrowRight } from "lucide-react";
import store from "../../assets/franchise/franchise4.png";

export default function HeroSection() {
  return (
    <header className="bg-[#ffedc1] pb-8 pt-11 sm:pb-12 sm:pt-14">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 sm:px-6 md:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:px-8">
        <div>
          <h1 className="max-w-xl text-[clamp(2.55rem,5.6vw,4.8rem)] font-extrabold leading-[0.98] tracking-tight">
            Merry Berry <span className="block text-[#954421]">Franchises</span>
          </h1>
          <p className="mt-4 max-w-md leading-relaxed text-[#634735] sm:text-lg">
            Compare our kiosk and café formats, explore the investment, and talk with us about your location.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 sm:mt-6">
            <a href="#enquiry" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#73321b] px-5 py-2.5 font-semibold text-white hover:bg-[#542515] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#73321b]">
              Start an enquiry <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#formats" className="inline-flex min-h-11 items-center gap-1.5 rounded-sm font-semibold text-[#73321b] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-3">
              Compare formats <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <img src={store} alt="Customers at the Merry Berry Café Lounge counter" className="aspect-[1.65] w-full rounded-3xl object-cover" />
      </div>
    </header>
  );
}
