import { useEffect, useRef, useState } from "react";
import cafeFilm from "@/assets/rabbit-hole-cafe-vibe.mp4.asset.json";
import cafeFilmPoster from "@/assets/rabbit-hole-cafe-vibe-poster.jpg.asset.json";
import { PhotoImage } from "./PhotoImage";

export function CafeAtmosphereSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || failed) return;
    if (reducedMotion) {
      video.pause();
      return;
    }
    void video.play().catch(() => undefined);
  }, [failed, reducedMotion]);

  return (
    <section aria-labelledby="cafe-atmosphere-title" className="border-t border-border py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-sans text-[11px] font-bold uppercase text-accent">A moment at the counter</p>
            <h2 id="cafe-atmosphere-title" className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              Inside the Rabbit Hole
            </h2>
          </div>
        </div>
        <figure className="mx-auto max-w-[886px] overflow-hidden rounded-sm border border-border bg-card">
          {failed ? (
            <PhotoImage
              src={cafeFilmPoster.url}
              alt="Coffee and a small dessert on the counter at Coffee + Design Rabbit Hole"
              width={886}
              height={494}
              className="block aspect-[886/494] w-full object-cover object-center"
            />
          ) : (
            <video
              ref={videoRef}
              src={cafeFilm.url}
              poster={cafeFilmPoster.url}
              width={886}
              height={494}
              autoPlay={!reducedMotion}
              loop
              muted
              playsInline
              preload="metadata"
              controls
              aria-label="A continuous look at Coffee + Design Rabbit Hole"
              className="block aspect-[886/494] w-full object-cover object-center"
              onError={() => setFailed(true)}
            />
          )}
          <figcaption className="border-t border-border px-4 py-2.5 font-sans text-xs text-muted-foreground">
            A look inside Coffee + Design Rabbit Hole.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}