import { useEffect, useState } from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import chicken from "../assets/Icecreams/1.png";
import sundae from "../assets/Icecreams/2.png";
import raspberry from "../assets/Icecreams/3.png";

const highlights = [
  {
    name: "Fried Chicken",
    description: "Golden, crispy chicken served in a Merry Berry bucket.",
    background: "#fff1cd",
    accent: "#ffdc87",
    ink: "#783815",
    image: chicken,
  },
  {
    name: "Chocolate Sundae",
    description: "A scoop of chocolate ice cream topped with a cherry and a wafer roll.",
    background: "#f6effc",
    accent: "#e8d4f7",
    ink: "#5c257e",
    image: sundae,
  },
  {
    name: "Raspberry Shake",
    description: "A creamy raspberry shake finished with a swirl of berry sauce.",
    background: "#ffedf2",
    accent: "#fbcddc",
    ink: "#91304f",
    image: raspberry,
  },
];

function PreviewButton({ item, direction, onClick }) {
  const Arrow = direction === "Previous" ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      aria-label={`${direction} item, ${item.name}`}
      onClick={onClick}
      className="group grid size-11 cursor-pointer place-items-center self-center justify-self-center rounded-full border border-black/10 bg-white/65 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 md:h-auto md:w-full md:max-w-44 md:gap-1 md:rounded-3xl md:px-3 md:py-4"
    >
      <img
        src={item.image}
        alt=""
        loading="lazy"
        className="hidden size-28 object-contain motion-safe:transition-transform motion-safe:group-hover:scale-105 md:block"
      />
      <span className="flex items-center justify-center gap-1.5 md:text-center md:text-sm md:font-semibold">
        {direction === "Previous" && <Arrow aria-hidden="true" className="size-5 shrink-0 md:size-4" />}
        <span className="hidden md:inline">{item.name}</span>
        {direction === "Next" && <Arrow aria-hidden="true" className="size-5 shrink-0 md:size-4" />}
      </span>
    </button>
  );
}

export default function FlavorSlider() {
  const [index, setIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const reduceMotion = useReducedMotion();

  const current = highlights[index];
  const previous = (index + highlights.length - 1) % highlights.length;
  const next = (index + 1) % highlights.length;

  useEffect(() => {
    if (!autoRotate || reduceMotion) return;

    const timer = window.setTimeout(() => setIndex(next), 5000);
    return () => window.clearTimeout(timer);
  }, [autoRotate, next, reduceMotion]);

  function selectItem(itemIndex) {
    setAutoRotate(false);
    setIndex(itemIndex);
  }

  return (
    <section
      aria-labelledby="menu-highlights-heading"
      aria-roledescription="carousel"
      className="bg-[#fff9ef] px-4 py-4 sm:px-6 sm:py-6 lg:px-8"
    >
      <div
        className="mx-auto max-w-[90rem] rounded-[1.75rem] px-3 py-4 text-center motion-safe:transition-colors motion-safe:duration-500 sm:rounded-[2rem] sm:px-6 sm:py-5"
        style={{ backgroundColor: current.background, color: current.ink }}
      >
        <h2 id="menu-highlights-heading" className="text-sm font-semibold">On the menu</h2>

        <div className="mx-auto mt-1 grid max-w-3xl grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] gap-x-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)_minmax(0,1fr)] md:gap-x-4">
          <PreviewButton item={highlights[previous]} direction="Previous" onClick={() => selectItem(previous)} />

          <div className="min-w-0" aria-live={autoRotate && !reduceMotion ? "off" : "polite"}>
            <Motion.div
              key={current.name}
              role="group"
              aria-roledescription="slide"
              aria-label={current.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.3 }}
            >
              <h3 className="grid min-h-[2.5em] place-items-center text-[clamp(1.8rem,5vw,3rem)] font-extrabold leading-tight tracking-tight sm:min-h-[1.25em]">
                {current.name}
              </h3>
              <div className="relative isolate mx-auto flex aspect-square w-full max-w-[19rem] items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-[10%] -z-10 rounded-full"
                  style={{ backgroundColor: current.accent }}
                />
                <img
                  src={current.image}
                  alt=""
                  loading="lazy"
                  className="size-full object-contain drop-shadow-[0_12px_10px_rgba(45,33,27,0.18)]"
                />
              </div>
              <p className="mx-auto min-h-[4.25rem] max-w-sm text-sm leading-5 sm:min-h-12 sm:text-base sm:leading-6">
                {current.description}
              </p>
            </Motion.div>
          </div>

          <PreviewButton item={highlights[next]} direction="Next" onClick={() => selectItem(next)} />
        </div>

        <div role="group" aria-label="Select a menu highlight" className="relative mx-auto mt-1 flex w-fit items-center rounded-full border border-black/10 bg-white/65 px-1">
          {highlights.map((item, itemIndex) => (
            <button
              key={item.name}
              type="button"
              aria-label={item.name}
              aria-pressed={index === itemIndex}
              onClick={() => selectItem(itemIndex)}
              className="group grid size-10 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-current opacity-40 transition-all group-hover:opacity-75 group-aria-pressed:w-5 group-aria-pressed:opacity-100"
              />
            </button>
          ))}
          {!reduceMotion && (
            <button
              type="button"
              aria-label={autoRotate ? "Pause menu highlights" : "Play menu highlights"}
              onClick={() => setAutoRotate((playing) => !playing)}
              className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-1"
            >
              {autoRotate ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
