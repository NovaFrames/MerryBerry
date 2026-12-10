import { useState } from "react";
import { Play } from "lucide-react";
import yercaud from "../assets/franchise/franchise3.png";

const videos = [
  { name: "Yercaud Outlet", id: "L2nc49ZazRc" },
  { name: "AVR Roundana Outlet", id: "WjeJ6EVWSCs" },
  { name: "Mall Outlet", id: "70zf8Qz6fEE" },
  { name: "4 Roads Outlet", id: "YK1s_npmM38" },
];

export default function FranchiseVideos() {
  const [selected, setSelected] = useState(videos[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section aria-labelledby="outlet-videos-heading" className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-13 lg:px-8">
      <h2 id="outlet-videos-heading" className="mb-5 text-3xl font-extrabold tracking-tight sm:text-4xl">Hear from our outlets</h2>
      <div className="grid gap-3 md:grid-cols-[1.35fr_1fr] lg:gap-5">
        <div id="franchise-outlet-video" className="relative aspect-video overflow-hidden rounded-3xl bg-[#ffedc1]">
          {isPlaying ? (
            <iframe
              title={`Merry Berry ${selected.name} video`}
              src={`https://www.youtube-nocookie.com/embed/${selected.id}?autoplay=1&rel=0`}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="size-full"
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label={`Play ${selected.name} video`}
              className="group relative flex size-full cursor-pointer items-center justify-center text-white focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-amber-500"
            >
              {selected.id === videos[0].id && (
                <img src={yercaud} alt="" loading="lazy" className="absolute inset-0 size-full object-cover object-[center_32%]" />
              )}
              <span aria-hidden="true" className="absolute inset-0 bg-[#321c13]/35" />
              <span className="relative grid size-14 place-items-center rounded-full bg-[#73321b] group-hover:bg-[#542515]">
                <Play size={23} aria-hidden="true" fill="currentColor" />
              </span>
            </button>
          )}
        </div>
        <div role="group" aria-label="Choose an outlet video" className="grid content-start gap-2 min-[375px]:grid-cols-2 md:grid-cols-1">
          {videos.map((video) => (
            <button
              type="button"
              key={video.id}
              aria-controls="franchise-outlet-video"
              aria-pressed={selected.id === video.id}
              onClick={() => {
                if (selected.id === video.id) return;
                setSelected(video);
                setIsPlaying(false);
              }}
              className="flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-xl border border-[#eadcc7] bg-white px-3 py-2 text-left text-sm font-semibold sm:px-4 sm:text-base hover:border-[#bd794d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#73321b] aria-pressed:border-[#d29a5a] aria-pressed:bg-[#ffedc1]"
            >
              {video.name}
              <Play size={15} aria-hidden="true" className="shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
