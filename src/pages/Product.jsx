import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, LayoutGrid, X } from "lucide-react";
import { getCachedCatalog, refreshCatalog } from "../utils/productCatalog";
import ImageWithFallback from "../components/ImageWithFallback";
import iceCream from "../assets/Icecreams/icecream.png";
import chicken from "../assets/Icecreams/chicken.png";
import milkShake from "../assets/Icecreams/milkshake.png";
import burger from "../assets/Icecreams/burger.png";
import mojito from "../assets/Icecreams/mojito.png";
import sandwich from "../assets/Icecreams/sandwich.png";

const categories = [
  { id: "ice-cream", name: "Ice Cream", image: iceCream },
  { id: "fried-chicken", name: "Fried Chicken", image: chicken },
  { id: "milk-shake", name: "Milkshakes", image: milkShake },
  { id: "burger", name: "Burgers", image: burger },
  { id: "mojito", name: "Mojitos", image: mojito },
  { id: "sandwich", name: "Sandwiches", image: sandwich },
];

function ProductDetails({ product, category, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element.open) element.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="product-details-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-3xl bg-[#fff9ef] p-0 text-[#2d211b] shadow-2xl backdrop:bg-[#2d211b]/65"
    >
      <div className="relative">
        <button
          type="button"
          aria-label="Close product details"
          onClick={() => dialog.current.close()}
          className="absolute right-4 top-4 z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-[#2d211b] shadow-sm hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
        >
          <X size={22} aria-hidden="true" />
        </button>
        <div className="aspect-[4/3] bg-white">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            fallbackSrc={category.image}
            className="size-full object-contain"
          />
        </div>
        <div className="px-6 py-6 sm:px-8">
          <p className="mb-2 text-sm font-semibold text-amber-800">{category.name}</p>
          <h2 id="product-details-title" className="text-3xl font-bold leading-tight">
            {product.name}
          </h2>
          {product.description && (
            <p className="mt-3 whitespace-pre-line leading-relaxed text-stone-700">
              {product.description}
            </p>
          )}
        </div>
      </div>
    </dialog>
  );
}

export default function Product() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState(getCachedCatalog);

  useEffect(() => {
    let active = true;

    refreshCatalog().then(
      (data) => {
        if (active) setProducts(data);
      },
      () => {}, // Keep showing the last available catalog if Firebase is offline.
    );

    return () => {
      active = false;
    };
  }, []);

  const sections = categories
    .map((category) => ({
      ...category,
      products: products.filter((product) => product.category === category.id),
    }))
    .filter((category) => category.products.length > 0);
  const activeCategory = sections.some(({ id }) => id === selectedCategory) ? selectedCategory : null;

  return (
    <main className="min-h-screen bg-[#fff9ef] pb-10 pt-8 text-[#2d211b] sm:pb-14 sm:pt-11">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="relative isolate grid overflow-hidden rounded-[2rem] bg-[#ffedb8] px-5 pt-6 sm:px-10 md:min-h-72 md:grid-cols-[1.1fr_1fr] md:items-center md:py-9 lg:px-14">
          <div className="relative z-10">
            <h1 className="text-[clamp(2.25rem,8vw,4.5rem)] font-extrabold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Food Gallery
            </h1>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-[#634735] sm:text-lg">
              From loaded sundaes and thick milkshakes to crispy fried chicken.
            </p>
          </div>
          <div aria-hidden="true" className="pointer-events-none relative mx-auto h-26 w-full max-w-md sm:h-44 md:h-56">
            <div className="absolute -bottom-20 left-1/2 size-64 -translate-x-1/2 rounded-full bg-[#ffd572] md:-bottom-32 md:size-[23rem]" />
            <img src={chicken} alt="" className="absolute bottom-1 left-[8%] h-[77%] w-[48%] -rotate-8 object-contain drop-shadow-xl md:bottom-0" />
            <img src={iceCream} alt="" className="absolute bottom-1 right-[6%] h-[95%] w-[52%] rotate-8 object-contain drop-shadow-xl md:-bottom-2" />
          </div>
        </header>

        {sections.length === 0 && (
          <p className="mt-12 text-center text-stone-600">No products are listed yet.</p>
        )}

        {sections.length > 0 && (
          <div role="group" aria-label="Filter by category" className="mt-5 flex gap-2 overflow-x-auto overscroll-x-contain px-1 py-1 sm:mt-8 sm:flex-wrap sm:overflow-visible">
            {[{ id: null, name: "All items" }, ...sections].map(({ id, name }) => (
              <button
                key={id ?? "all"}
                type="button"
                aria-pressed={activeCategory === id}
                onClick={() => setSelectedCategory(id)}
                className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#e7d8c2] bg-white px-3.5 py-2 text-sm font-semibold transition-colors hover:border-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 aria-pressed:border-amber-400 aria-pressed:bg-amber-300 sm:px-4"
              >
                {id === null && <LayoutGrid size={15} aria-hidden="true" />}
                {name}
              </button>
            ))}
          </div>
        )}

        <div className="mt-6 space-y-8 sm:mt-9 sm:space-y-12">
          {sections
            .filter((category) => activeCategory === null || activeCategory === category.id)
            .map((category) => (
              <section key={category.id} aria-labelledby={`heading-${category.id}`}>
                <div className="mb-4 flex items-center gap-5 sm:mb-5">
                  <h2 id={`heading-${category.id}`} className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {category.name}
                  </h2>
                  <span aria-hidden="true" className="h-px flex-1 bg-[#e7d8c2]" />
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
                  {category.products.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => setSelectedProduct({ product, category })}
                      className="group flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#ecdcc7] bg-white text-left shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
                    >
                      <div className="aspect-square w-full overflow-hidden bg-orange-50 sm:aspect-[3/2]">
                        <ImageWithFallback
                          src={product.image}
                          alt=""
                          fallbackSrc={category.image}
                          loading="lazy"
                          className="size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                        />
                      </div>
                      <div className="flex min-h-16 w-full flex-1 items-center justify-between gap-2 p-3 sm:px-4">
                        <span className="min-w-0 break-words text-sm font-semibold leading-snug sm:text-base">
                          {product.name}
                        </span>
                        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-amber-100 text-amber-950 transition-colors group-hover:bg-amber-300 sm:size-8">
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            ))}
        </div>
      </div>

      {selectedProduct && (
        <ProductDetails {...selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </main>
  );
}
