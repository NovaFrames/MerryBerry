import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import first from "../assets/menu/1.jpg";
import second from "../assets/menu/2.jpg";
import third from "../assets/menu/3.jpg";
import fourth from "../assets/menu/4.jpg";

const photos = [
  { src: first, alt: "Sundae with fruit sauce and a cherry" },
  { src: second, alt: "Sundae topped with a wafer and berries" },
  { src: third, alt: "Vanilla sundae topped with a cherry" },
  { src: fourth, alt: "Layered sundae in a tall glass" },
];

export default function RecommendationMenu() {
  return (
    <section aria-labelledby="sundae-gallery-heading" className="bg-[#fff9ef] py-7 sm:py-11">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <h2 id="sundae-gallery-heading" className="text-2xl font-extrabold tracking-tight sm:text-4xl">Merry Berry sundaes</h2>
          <Link to="/products" className="inline-flex min-h-11 items-center gap-1 rounded-sm font-semibold text-[#73321b] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2">
            View products <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {photos.map(({ src, alt }) => (
            <img key={src} src={src} alt={alt} loading="lazy" className="aspect-[4/3] w-full rounded-2xl border border-[#eadcc7] object-cover sm:aspect-[3/2]" />
          ))}
        </div>
      </div>
    </section>
  );
}
