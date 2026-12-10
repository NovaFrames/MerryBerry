import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import iceCream from "../assets/home/22.png";

const stats = [
  { value: "42+", label: "Flavours" },
  { value: "15+", label: "Branches" },
  { value: "280+", label: "Happy customers" },
  { value: "30+", label: "Team members" },
];

export default function OurStory() {
  return (
    <section aria-labelledby="home-story-heading" className="bg-[#fff9ef] py-8 text-[#2d211b] sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-4 rounded-3xl bg-[#fbeaf0] p-5 sm:grid-cols-[1fr_0.9fr] sm:p-7 lg:gap-8 lg:p-10">
          <div>
            <h2 id="home-story-heading" className="text-2xl font-extrabold tracking-tight sm:text-4xl">Our story</h2>
            <p className="mt-2 max-w-md leading-relaxed text-[#634735]">Merry Berry started in Salem, bringing together ice cream, sundaes and crispy fried chicken.</p>
            <Link to="/about" className="mt-2 inline-flex min-h-11 items-center gap-1 rounded-sm font-semibold text-[#862b4c] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2">
              About Merry Berry <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <img src={iceCream} alt="" className="mx-auto h-32 w-full object-contain sm:h-44 lg:h-52" loading="lazy" />
        </div>
        <dl className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4">
          {stats.map(({ value, label }) => (
            <div key={label} className="rounded-xl border border-[#eadcc7] bg-white px-3 py-2.5 text-center sm:p-4">
              <dt className="text-sm text-[#634735]">{label}</dt>
              <dd className="text-xl font-bold text-[#73321b] sm:text-2xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
