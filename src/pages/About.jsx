import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import sundaes from "../assets/home/16.png";
import chicken from "../assets/Icecreams/chicken.png";
import iceCream from "../assets/about/about1.png";
import friedChicken from "../assets/special/5.jpg";
import sandwich from "../assets/special/3.jpg";
import salemOutlet from "../assets/franchise/franchise1.png";

const menuHighlights = [
  {
    title: "Ice cream, sundaes & shakes",
    description: "Classic scoops, layered sundaes and thick milkshakes.",
    image: iceCream,
    alt: "A selection of ice cream cones",
  },
  {
    title: "Fried chicken",
    description: "Golden fried chicken, fries and dips for sharing.",
    image: friedChicken,
    alt: "Merry Berry fried chicken served with dips",
  },
  {
    title: "Burgers & sandwiches",
    description: "Something savoury to go with your favourite scoop.",
    image: sandwich,
    alt: "A toasted Merry Berry sandwich",
  },
];

export default function About() {
  return (
    <main className="bg-[#fff9ef] text-[#2d211b]">
      <header className="overflow-hidden bg-[#fbeaf0] pb-5 pt-8 sm:pb-12 sm:pt-14">
        <div className="mx-auto grid max-w-7xl items-center gap-5 px-4 sm:px-6 md:grid-cols-[1fr_0.95fr] lg:gap-10 lg:px-8">
          <div>
            <h1 className="text-[clamp(2.75rem,6vw,5rem)] font-extrabold leading-[0.98] tracking-tight">
              About <span className="block text-[#862b4c]">Merry Berry</span>
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#634735] sm:text-lg">
              We bring ice cream and fried chicken together, along with thick shakes, burgers and snacks.
            </p>
            <a href="#our-story" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#862b4c] px-5 py-2.5 font-semibold text-white hover:bg-[#652139] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#862b4c]">
              Read our story <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div aria-hidden="true" className="relative isolate mx-auto aspect-[1.8] w-full max-w-xl sm:aspect-[1.6]">
            <div className="absolute inset-x-[17%] inset-y-[7%] rounded-full bg-[#f3cfde]" />
            <img src={chicken} alt="" className="absolute bottom-[3%] left-[5%] h-[76%] w-[43%] object-contain drop-shadow-xl" />
            <img src={sundaes} alt="" className="absolute bottom-0 right-[3%] h-full w-[59%] object-contain drop-shadow-xl" />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <section id="our-story" aria-labelledby="our-story-heading" className="grid scroll-mt-28 items-center gap-6 md:grid-cols-2 lg:gap-12">
          <div className="max-w-lg">
            <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-[#91431f]">
              <MapPin size={16} aria-hidden="true" /> Salem, Tamil Nadu
            </p>
            <h2 id="our-story-heading" className="text-3xl font-extrabold tracking-tight sm:text-4xl">How Merry Berry started</h2>
            <p className="mt-4 leading-relaxed text-[#634735]">
              Merry Berry opened in Salem in April 2023, bringing sundaes and crispy fried chicken together on one menu.
            </p>
            <p className="mt-3 leading-relaxed text-[#634735]">
              That combination still shapes our menu. We keep exploring new flavours and food pairings while making room for the classics people come back for.
            </p>
          </div>
          <img
            src={salemOutlet}
            alt="Inside a Merry Berry shop, with yellow seating and the food counter"
            loading="lazy"
            className="aspect-[16/9] w-full rounded-3xl object-cover object-[center_42%]"
          />
        </section>

        <section aria-labelledby="about-menu-heading" className="mt-11 sm:mt-15">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3 sm:mb-5">
            <h2 id="about-menu-heading" className="text-3xl font-extrabold tracking-tight sm:text-4xl">On our menu</h2>
            <Link to="/products" className="inline-flex min-h-10 items-center gap-1.5 rounded-sm font-semibold text-[#862b4c] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-3">
              Explore the menu <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {menuHighlights.map(({ title, description, image, alt }) => (
              <article key={title} className="grid min-w-0 grid-cols-[5.5rem_minmax(0,1fr)] overflow-hidden rounded-2xl border border-[#eadcc7] bg-white sm:block">
                <img src={image} alt={alt} loading="lazy" className="h-full min-h-21 w-full object-cover sm:aspect-[16/9] sm:h-auto" />
                <div className="min-w-0 p-3 sm:p-5">
                  <h3 className="font-bold leading-tight sm:text-xl">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#634735]">{description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="about-join-heading" className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#ffedc1] px-5 py-6 sm:mt-14 sm:px-8">
          <h2 id="about-join-heading" className="text-2xl font-bold">Get involved with Merry Berry</h2>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/career" className="inline-flex min-h-10 items-center gap-1.5 rounded-sm font-semibold text-[#73321b] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-3">
              View open roles <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/franchise" className="inline-flex min-h-10 items-center gap-1.5 rounded-sm font-semibold text-[#73321b] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-3">
              Explore franchising <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
