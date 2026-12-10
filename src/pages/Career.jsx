import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, BriefcaseBusiness, MapPin, Search } from "lucide-react";
import CareerFormModal from "../components/CareerFormModal";
import ImageWithFallback from "../components/ImageWithFallback";
import { getCareers } from "../utils/service";
import mascot from "../assets/career/image.png";
import sundaeMaker from "../assets/career/sundae-maker.jpg";
import milkshakeMaker from "../assets/career/milkshake-maker.jpg";

const formatSalary = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

const cardBackgrounds = ["bg-[#f8e6ee]", "bg-[#fff0c7]", "bg-[#e8f3fb]"];

const rolePhotos = [
  {
    title: /\bsundae\b/i,
    productImage: "1755768993140_c3.png",
    src: sundaeMaker,
    alt: "A dessert shop worker scooping ice cream into a sundae glass",
  },
  {
    title: /\bmilk[ -]?shake\b/i,
    productImage: "1755760769863_c1.png",
    src: milkshakeMaker,
    alt: "A shop worker pouring a strawberry milkshake from a blender into a glass",
  },
];

function JobCard({ job, background, onApply }) {
  const isSample = job.title?.trim().toLowerCase() === "sample";
  const listingImage = !isSample && typeof job.image === "string" ? job.image : null;
  const rolePhoto = rolePhotos.find(({ title, productImage }) =>
    title.test(job.title) && (!listingImage || listingImage.includes(productImage)),
  );
  const salaryOptions = Array.isArray(job.salary)
    ? job.salary.filter((option) => option?.amount || option?.type)
    : [];

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-[#eadcc7] bg-white">
      <div className={`grid h-36 place-items-center overflow-hidden sm:h-44 ${background}`}>
        {rolePhoto ? (
          <img src={rolePhoto.src} alt={rolePhoto.alt} className="h-36 w-full object-cover sm:h-44" loading="lazy" />
        ) : listingImage ? (
          <ImageWithFallback
            src={listingImage}
            alt=""
            className="h-32 w-full px-4 object-contain sm:h-38"
            loading="lazy"
          />
        ) : (
          <span className="grid size-16 place-items-center rounded-2xl bg-white/60 text-[#7c513c]">
            <BriefcaseBusiness size={30} aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="break-words text-xl font-bold leading-tight sm:text-2xl">{job.title}</h3>
        {job.location && (
          <p className="mt-2 flex items-start gap-1.5 text-sm font-medium text-[#755342]">
            <MapPin size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
            {job.location}
          </p>
        )}
        {job.description && (
          <p className="mt-3 whitespace-pre-line break-words text-sm leading-relaxed text-stone-700 sm:text-base">{job.description}</p>
        )}
        <div className="mt-auto pt-5">
          {salaryOptions.length > 0 && (
            <ul className="mb-4 space-y-1.5 text-sm">
              {salaryOptions.map(({ type, amount }, index) => (
                <li key={index} className="flex flex-wrap items-baseline justify-between gap-x-2 rounded-xl bg-[#fff8eb] px-3 py-2">
                  {type && <span className="font-medium text-[#694937]">{type}</span>}
                  {amount && (
                    <span className="font-semibold">
                      {Number.isFinite(Number(amount)) ? formatSalary.format(Number(amount)) : amount}
                      <span className="font-normal text-stone-600"> / month</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
          <button
            type="button"
            aria-label={`Apply for ${job.title}`}
            aria-haspopup="dialog"
            onClick={onApply}
            className="inline-flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-full border border-[#e5c79d] px-4 py-2 font-semibold transition-colors hover:border-amber-400 hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9d4f21]"
          >
            Apply now <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Career() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");

  useEffect(() => {
    let active = true;
    getCareers().then(
      (data) => {
        if (active) {
          setJobs(data.filter((job) => job.active !== false));
          setStatus("ready");
        }
      },
      () => {
        if (active) setStatus("error");
      },
    );
    return () => {
      active = false;
    };
  }, [attempt]);

  const locations = [...new Set(jobs.map((job) => job.location).filter(Boolean))]
    .sort((first, second) => first.localeCompare(second));
  const searchTerm = query.trim().toLowerCase();
  const visibleJobs = jobs.filter((job) => {
    const matchesSearch = [job.title, job.description, job.location].some(
      (value) => value?.toLowerCase().includes(searchTerm),
    );
    return matchesSearch && (!location || job.location === location);
  });

  function clearFilters() {
    setQuery("");
    setLocation("");
  }

  return (
    <main className="min-h-screen bg-[#fff9ef] pb-10 pt-8 text-[#2d211b] sm:pb-14 sm:pt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="relative isolate grid overflow-hidden rounded-[2rem] bg-[#ffedc1] md:grid-cols-[1.12fr_0.88fr] md:items-center">
          <div className="relative z-10 px-6 pt-7 sm:px-10 sm:pt-9 md:py-10 lg:px-14">
            <h1 className="max-w-xl text-[clamp(2.45rem,6.7vw,4.65rem)] font-extrabold leading-[0.97] tracking-tight">
              Work at <span className="block text-[#9a421f]">Merry Berry.</span>
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#614632] sm:text-lg">
              Help us make sundaes, blend milkshakes and serve the food our customers come back for.
            </p>
            <a
              href="#open-roles"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#73321b] px-5 py-2.5 font-semibold text-white transition-colors hover:bg-[#542515] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#73321b]"
            >
              View open roles <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
          <div aria-hidden="true" className="relative mx-auto h-39 w-full max-w-lg sm:h-48 md:h-70 lg:h-76">
            <div className="absolute -bottom-27 left-1/2 size-64 -translate-x-1/2 rounded-full bg-[#ffdb8b] md:-bottom-32 md:size-90" />
            <img src={mascot} alt="" className="absolute bottom-0 left-1/2 h-[108%] w-full -translate-x-1/2 object-contain object-bottom drop-shadow-[0_8px_8px_rgba(112,66,31,0.15)] md:h-[96%]" />
          </div>
        </header>

        <section id="open-roles" aria-labelledby="open-roles-heading" className="mt-9 scroll-mt-28 sm:mt-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="open-roles-heading" className="text-3xl font-extrabold tracking-tight sm:text-4xl">Open roles</h2>
              {status === "ready" && jobs.length > 0 && (
                <p role="status" className="mt-1 text-sm text-[#684b3a]">
                  {visibleJobs.length} {visibleJobs.length === 1 ? "opening" : "openings"}
                </p>
              )}
            </div>
            {jobs.length > 0 && (
              <div className="grid w-full min-w-0 gap-2 min-[375px]:grid-flow-col min-[375px]:auto-cols-fr sm:w-auto">
                <div className="relative min-w-0">
                  <Search size={17} aria-hidden="true" className="pointer-events-none absolute left-3 top-3.5 text-stone-500" />
                  <input
                    type="search"
                    aria-label="Search openings"
                    placeholder="Search roles"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="min-h-11 w-full rounded-xl border border-[#e5d5bf] bg-white py-2 pl-9 pr-3 text-base focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#9a421f]"
                  />
                </div>
                {locations.length > 1 && (
                  <select
                    aria-label="Filter by location"
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                    className="min-h-11 w-full min-w-0 cursor-pointer rounded-xl border border-[#e5d5bf] bg-white px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#9a421f]"
                  >
                    <option value="">All locations</option>
                    {locations.map((place) => <option key={place}>{place}</option>)}
                  </select>
                )}
              </div>
            )}
          </div>

          {status === "loading" && <p role="status" className="py-8 text-stone-600">Loading openings…</p>}
          {status === "error" && (
            <div role="status" className="rounded-2xl border border-[#eadcc7] bg-white p-5">
              <p>We couldn’t load the openings.</p>
              <button type="button" onClick={() => {
                setStatus("loading");
                setAttempt((value) => value + 1);
              }} className="mt-2 cursor-pointer font-semibold text-[#8c3c1d] underline underline-offset-4">
                Try again
              </button>
            </div>
          )}
          {status === "ready" && visibleJobs.length === 0 && (
            <div className="rounded-2xl border border-[#eadcc7] bg-white p-5">
              <p>{jobs.length ? "No openings match your filters." : "There are no open roles right now."}</p>
              {jobs.length > 0 && (
                <button type="button" onClick={clearFilters} className="mt-2 cursor-pointer font-semibold text-[#8c3c1d] underline underline-offset-4">
                  Clear filters
                </button>
              )}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {visibleJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                background={cardBackgrounds[jobs.indexOf(job) % cardBackgrounds.length]}
                onApply={() => setSelectedJob(job)}
              />
            ))}
          </div>
        </section>
      </div>
      {selectedJob && (
        <CareerFormModal jobTitle={selectedJob.title} onClose={() => setSelectedJob(null)} />
      )}
    </main>
  );
}
