import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import fries from "../assets/special/1.jpg";
import mojito from "../assets/special/2.jpg";
import sandwich from "../assets/special/3.jpg";
import chicken from "../assets/special/4.jpg";

const dishes = [
  { image: fries, name: "French Fries" },
  { image: mojito, name: "Mojito" },
  { image: sandwich, name: "Sandwich" },
  { image: chicken, name: "Chicken Fries" },
];

export default function Gallery() {
  return (
    <section aria-labelledby="menu-gallery-heading" className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-11 lg:px-8">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <h2 id="menu-gallery-heading" className="text-2xl font-extrabold tracking-tight sm:text-4xl">Snacks and drinks</h2>
        <Link to="/products" className="inline-flex min-h-11 items-center gap-1 rounded-sm font-semibold text-[#73321b] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2">
          Explore the menu <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
        {dishes.map(({ image, name }) => (
          <figure key={name} className="overflow-hidden rounded-2xl border border-[#eadcc7] bg-white">
            <img src={image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover sm:aspect-[3/2]" />
            <figcaption className="px-3 py-2.5 text-sm font-semibold sm:px-4 sm:text-base">{name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
