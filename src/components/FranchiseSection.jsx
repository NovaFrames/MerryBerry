import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import ammapet from "../assets/franchise/franchise1.png";
import yercaud from "../assets/franchise/franchise3.png";
import hasthampatti from "../assets/franchise/franchise4.png";

const franchises = [
  { name: "Ammapet Branch", image: ammapet },
  { name: "Yercaud Branch", image: yercaud },
  { name: "Hasthampatti Branch", image: hasthampatti },
];

export default function FranchiseSection() {
  return (
    <section aria-labelledby="franchise-branches-heading" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <h2 id="franchise-branches-heading" className="text-2xl font-extrabold tracking-tight sm:text-4xl">Meet our franchise partners</h2>
        <Link to="/franchise" className="inline-flex min-h-11 items-center gap-1 rounded-sm font-semibold text-[#73321b] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2">
          View franchises <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-3 lg:gap-5">
        {franchises.map(({ name, image }) => (
          <article key={name} className="grid grid-cols-[6rem_minmax(0,1fr)] items-center overflow-hidden rounded-2xl border border-[#eadcc7] bg-white sm:block">
            <img src={image} alt="" loading="lazy" className="h-21 w-full object-cover sm:aspect-[4/3] sm:h-auto" />
            <div className="p-3 sm:p-4">
              <h3 className="font-bold sm:text-lg">{name}</h3>
              <p className="text-sm text-[#634735]">Salem, Tamil Nadu</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
