import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import film from "@/assets/matcha-oat-latte-creation.mp4.asset.json";
import firstFrame from "@/assets/matcha-creation-first.jpg.asset.json";
import finalFrame from "@/assets/matcha-creation-final.jpg.asset.json";
import { matchaFrameTime } from "./matcha-scroll";
import { PhotoImage } from "./PhotoImage";

export function MatchaFilmSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<"scroll" | "still" | "manual">("scroll");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMode(preference.matches ? "still" : "scroll");
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video || mode !== "scroll" || failed) return;
    let frame = 0;
    let seekStarted = 0;
    let slowSeeks = 0;
    let disposed = false;
    let fallbackTimer = 0;

    const synchronize = () => {
      frame = 0;
      if (disposed || video.readyState < 1 || !Number.isFinite(video.duration)) return;
      const rect = section.getBoundingClientRect();
      const sticky = section.querySelector<HTMLElement>(".matcha-film-pin");
      if (!sticky) return;
      const distance = section.offsetHeight - sticky.offsetHeight;
      const progress = (64 - rect.top) / Math.max(1, distance);
      section.dataset['complete'] = String(progress >= 0.85);
      // Do not interrupt an in-flight decode; seeked catches up to the latest scroll position.
      if (video.seeking) return;
      const target = matchaFrameTime(progress, video.duration);
      if (Math.abs(video.currentTime - target) < 1 / 48) return;
      seekStarted = performance.now();
      video.currentTime = target;
      window.clearTimeout(fallbackTimer);
      fallbackTimer = window.setTimeout(() => {
        if (!disposed && window.matchMedia("(max-width: 640px)").matches && video.seeking) setMode("still");
      }, 1800);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(synchronize);
    };
    const onSeeked = () => {
      window.clearTimeout(fallbackTimer);
      if (performance.now() - seekStarted > 500) slowSeeks += 1;
      else slowSeeks = 0;
      if (slowSeeks >= 3 && window.matchMedia("(max-width: 640px)").matches) setMode("still");
      else schedule();
    };
    video.pause();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    video.addEventListener("loadedmetadata", schedule);
    video.addEventListener("loadeddata", schedule);
    video.addEventListener("seeked", onSeeked);
    schedule();
    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(fallbackTimer);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      video.removeEventListener("loadedmetadata", schedule);
      video.removeEventListener("loadeddata", schedule);
      video.removeEventListener("seeked", onSeeked);
    };
  }, [mode, failed]);

  return (
    <section ref={sectionRef} id="matcha-film" aria-labelledby="matcha-film-title" className="matcha-film" data-mode={failed ? "still" : mode}>
      <div className="matcha-film-pin">
        <div className="matcha-film-heading">
          <p className="font-sans text-[10px] font-bold uppercase">The art of matcha</p>
          <h2 id="matcha-film-title" className="mt-2 font-display text-3xl font-semibold sm:text-4xl">Crafted to perfection</h2>
          <p className="matcha-film-copy mt-3 font-sans text-sm leading-relaxed">Premium matcha, creamy oat milk, and a moment worth slowing down. Every layer carefully crafted.</p>
        </div>
        <figure className="matcha-film-stage">
          {mode === "still" || failed ? (
            <PhotoImage src={finalFrame.url} width={720} height={1280} alt="Completed matcha oat latte with silky white cold foam" className="matcha-film-media matcha-film-frame" />
          ) : (
            <video ref={videoRef} src={film.url} poster={firstFrame.url} width={720} height={1280} muted playsInline preload="metadata" controls={mode === "manual"} aria-label="Matcha oat latte preparation" className="matcha-film-media matcha-film-frame" onError={() => setFailed(true)} />
          )}
          <figcaption className="matcha-film-caption font-sans">Matcha Oat Latte · Uji ceremonial matcha + Oatside oat milk · ₱265</figcaption>
        </figure>
        <div className="matcha-film-footer">
          {mode === "still" && !failed ? <Button variant="ghost" className="matcha-film-link" onClick={() => setMode("manual")}><Play />Play film</Button> : null}
          <Button asChild variant="ghost" className="matcha-film-link"><a href="#menu">Discover our menu<ArrowUpRight /></a></Button>
        </div>
      </div>
    </section>
  );
}