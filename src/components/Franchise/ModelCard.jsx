import { ArrowUpRight } from "lucide-react";

export default function ModelCard({ model, image, onEnquire }) {
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-[#eadcc7] bg-white">
      <img src={image} alt={`${model.name} outlet format`} loading="lazy" className="aspect-[16/9] w-full object-cover" />
      <div className="flex flex-1 flex-col p-5 lg:p-6">
        <h3 className="text-2xl font-bold leading-tight">{model.name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-[#634735]">{model.idealFor}</p>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="rounded-xl bg-[#fff3d8] p-3">
            <dt className="text-[#634735]">Estimated investment</dt>
            <dd className="mt-0.5 text-lg font-bold text-[#73321b]">{model.totalInvestment}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-x-2 border-b border-[#eadcc7] py-1.5">
            <dt className="text-[#634735]">Space</dt>
            <dd className="font-semibold">{model.area}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-x-2 py-1.5">
            <dt className="text-[#634735]">Team</dt>
            <dd className="font-semibold">{model.team}</dd>
          </div>
        </dl>
        <a
          href="#enquiry"
          aria-label={`Enquire about ${model.name}`}
          onClick={() => onEnquire(model.key)}
          className="mt-auto flex min-h-11 items-center justify-between gap-2 rounded-full border border-[#e5c79d] px-4 py-2 font-semibold text-[#73321b] hover:bg-[#ffedc1] focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Enquire <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
