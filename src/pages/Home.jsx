import { useEffect, useState } from 'react';
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import FlavorSlider from '../components/FlavorSlider';
import ParallaxOffers from '../components/ParallaxOffers';
import OurStory from '../components/OurStory';
import Gallery from '../components/Gallery';
import Details from '../components/Details';
import CraftedSection from '../components/CraftedSection';
import fries from '../assets/home/7.png';
import snack from '../assets/home/8.png';
import chocolateShake from '../assets/home/104.png';
import berryShake from '../assets/home/105.png';
import greenShake from '../assets/home/106.png';
import chicken from '../assets/home/12.png';
import chocolateSundae from '../assets/home/100.png';
import redSundae from '../assets/home/102.png';
import berrySundae from '../assets/home/101.png';
import SpecialOffers from '../components/SpecialOffers';
import FranchiseSection from '../components/FranchiseSection';

const slides = [
  { name: 'Ice Cream', color: '#fdebf1', accent: '#f5c7d8', ink: '#842447', images: [chocolateSundae, redSundae, berrySundae] },
  { name: 'Chicken & Fries', color: '#fff1cf', accent: '#ffdb86', ink: '#824417', images: [fries, chicken, snack] },
  { name: 'Milkshakes', color: '#e8f4fb', accent: '#c4e4f4', ink: '#245478', images: [chocolateShake, berryShake, greenShake] },
];

function HomeHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const reduceMotion = useReducedMotion();
  const active = slides[activeIndex];

  useEffect(() => {
    if (isPaused || isHovered || hasFocus || reduceMotion) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isPaused, isHovered, hasFocus, reduceMotion]);

  return (
    <header
      className="pb-5 pt-8 text-[#2d211b] motion-safe:transition-colors motion-safe:duration-500 sm:pb-9 sm:pt-12 lg:pb-11"
      style={{ backgroundColor: active.color, '--hero-ink': active.ink }}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-5 px-4 sm:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12 lg:px-8">
        <div>
          <h1 className="text-[clamp(2.65rem,7.9vw,4.65rem)] font-extrabold leading-[0.98] tracking-tight lg:text-[clamp(3.35rem,5.15vw,4.65rem)]">
            Ice cream.
            <span className="block text-[var(--hero-ink)] motion-safe:transition-colors">Fried chicken.</span>
          </h1>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-[#634735] sm:mt-6 sm:text-lg">
            From loaded sundaes and thick shakes to crispy chicken and golden fries.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-8">
            <Link
              to="/products"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[var(--hero-ink)] px-5 py-3 font-semibold text-white motion-safe:transition-colors hover:bg-[#2d211b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hero-ink)] sm:px-6"
            >
              Explore the menu <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link
              to="/about"
              className="rounded-sm font-semibold text-[#634735] underline decoration-current underline-offset-4 hover:text-[var(--hero-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hero-ink)]"
            >
              Our story
            </Link>
          </div>
        </div>
        <section
          aria-label="Featured food"
          aria-roledescription="carousel"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
          }}
          className="min-w-0"
        >
          <div
            id="home-featured-food"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative isolate aspect-[1.55] sm:aspect-[1.65] lg:aspect-[1.5]"
          >
            <AnimatePresence initial={false}>
              <Motion.div
                key={active.name}
                role="group"
                aria-roledescription="slide"
                aria-label={active.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.4 }}
                className="pointer-events-none absolute inset-0"
              >
                <Motion.div
                  aria-hidden="true"
                  initial={reduceMotion ? false : { scale: 0.6 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: reduceMotion ? 0 : 0.55, ease: 'easeOut' }}
                  className="absolute inset-x-[13%] top-1/2 aspect-square -translate-y-1/2 rounded-full"
                  style={{ background: `radial-gradient(circle, ${active.accent} 22%, transparent 70%)` }}
                />
                <div className="absolute inset-x-[2%] inset-y-[8%] grid grid-cols-3 grid-rows-[minmax(0,1fr)] items-center">
                  {active.images.map((src, index) => (
                    <img
                      key={src}
                      src={src}
                      alt=""
                      className={`h-full min-h-0 w-[128%] max-w-none justify-self-center object-contain drop-shadow-[0_15px_12px_rgba(65,38,26,0.24)] ${index === 1 ? 'relative z-10 scale-115' : 'scale-95'}`}
                    />
                  ))}
                </div>
              </Motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-2 flex items-stretch justify-center gap-1.5 sm:mt-3 sm:gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.name}
                type="button"
                aria-controls="home-featured-food"
                aria-pressed={activeIndex === index}
                onFocus={() => setHasFocus(true)}
                onClick={() => setActiveIndex(index)}
                className="min-h-11 min-w-0 flex-1 cursor-pointer rounded-2xl border border-black/10 bg-white/65 px-1.5 py-1 text-xs leading-tight sm:flex-none sm:rounded-full font-semibold motion-safe:transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hero-ink)] aria-pressed:border-transparent aria-pressed:bg-[var(--hero-ink)] aria-pressed:text-white sm:px-4 sm:text-sm"
              >
                {slide.name}
              </button>
            ))}
            {!reduceMotion && (
              <button
                type="button"
                aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                title={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                onFocus={() => setHasFocus(false)}
                onClick={() => setIsPaused((paused) => !paused)}
                className="grid size-11 shrink-0 cursor-pointer self-center place-items-center rounded-full border border-black/10 bg-white/65 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hero-ink)]"
              >
                {isPaused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
              </button>
            )}
          </div>
        </section>
      </div>
    </header>
  );
}

export default function Home() {
  return (
    <main>
      <HomeHero />

      <SpecialOffers />
      <ParallaxOffers />
      <OurStory />
      <FlavorSlider />
      <FranchiseSection />
      <Details />
      <CraftedSection />
      <Gallery />
    </main>
  );
}
