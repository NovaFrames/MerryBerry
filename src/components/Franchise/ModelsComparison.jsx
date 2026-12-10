import ModelCard from "./ModelCard";
import kiosk from "../../assets/franchise/f3.png";
import cafe from "../../assets/franchise/franchise2.png";
import lounge from "../../assets/franchise/franchise1.png";

const images = { grab: kiosk, urban: cafe, metro: lounge };

export default function ModelsComparison({ models, onEnquire }) {
  return (
    <section id="formats" aria-labelledby="formats-heading" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-10 sm:px-6 sm:py-13 lg:px-8">
      <div className="mb-5">
        <h2 id="formats-heading" className="text-3xl font-extrabold tracking-tight sm:text-4xl">Compare franchise formats</h2>
        <p className="mt-2 max-w-2xl text-[#634735]">See the space, team and estimated investment for each format.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3 lg:gap-5">
        {models.map((model) => (
          <ModelCard key={model.key} model={model} image={images[model.key]} onEnquire={onEnquire} />
        ))}
      </div>
    </section>
  );
}
