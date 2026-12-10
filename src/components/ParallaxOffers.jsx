import { Link } from "react-router-dom";
import image from '../assets/special/5.jpg'


const offers = [
  {
    title: "Summer Chill Offer",
    desc: "Buy 1 mango smoothie and get the 2nd at 50% off. Perfect for sharing!",
    img: image,
    tag: "BUY 1 GET 1 50% OFF",
  },
];

const ParallaxOffers = () => {
  return (
    <div className="w-full">
      {offers.map((offer, idx) => (
        <section
          key={idx}
          className="relative flex min-h-64 items-center justify-center bg-cover bg-center bg-scroll py-9 text-center text-white sm:min-h-80 sm:py-12"
          style={{
            backgroundImage: `url(${offer.img})`,
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Content */}
          <div className="relative z-10 max-w-xl px-4">
            <span className="bg-white text-black text-xs px-3 py-1 rounded-full font-semibold mb-4 inline-block">
              {offer.tag}
            </span>
            <h2 className="mb-2 text-3xl font-bold sm:text-4xl">{offer.title}</h2>
            <p className="mb-4 text-base sm:text-lg">{offer.desc}</p>
            <Link to="/enquiry#visit" className="inline-flex min-h-11 items-center rounded-full bg-amber-300 px-5 py-2 font-semibold text-[#2d211b] hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2">
              Visit Merry Berry
            </Link>
          </div>
        </section>
      ))}
    </div>
  );
};

export default ParallaxOffers;
