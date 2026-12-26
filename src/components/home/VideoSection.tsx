import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ProductBowl from "@/components/common/ProductBowl";
import AutoScrollRow from "@/components/common/AutoScrollRow";
import SectionHeading from "@/components/common/SectionHeading";
import { videos, videoSection } from "@/config/content";
import { useInView, usePrefersReducedMotion } from "@/hooks/useVisibility";
import { sampleProducts } from "@/services/sample/catalog";
import type { VideoItem } from "@/types";

/**
 * One video card, in the upright shape of an Instagram reel (9:16). The video starts by itself, repeats, and has no sound.
 * It only plays while it is on screen (saves data and battery), and a Pause button is always there.
 * Visitors who ask their device for reduced motion get it paused until they press Play.
 * `isCopy` marks the extra copy the scrolling row keeps so it can loop: its button is left out of the Tab order.
 */
function VideoCard({ video, isCopy = false }: { video: VideoItem; isCopy?: boolean }) {
  const reducedMotion = usePrefersReducedMotion();
  const frameBox = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLVideoElement>(null);
  const youtubeRef = useRef<HTMLIFrameElement>(null);
  const inView = useInView(frameBox);
  const [pausedByVisitor, setPausedByVisitor] = useState<boolean | null>(null); // null = visitor has not touched it yet
  const [ready, setReady] = useState(false);
  const [youtubeMounted, setYoutubeMounted] = useState(false);

  const paused = pausedByVisitor ?? reducedMotion;
  const shouldPlay = inView && !paused;
  const source: "file" | "youtube" | null = video.file ? "file" : video.youtubeId ? "youtube" : null;
  const art = sampleProducts.find((p) => p.slug === video.artSlug)?.art;

  // Own video file: play and pause with visibility and the Pause button. Always muted.
  useEffect(() => {
    const el = fileRef.current;
    if (!el || source !== "file") return;
    el.muted = true;
    if (shouldPlay) void el.play().catch(() => undefined);
    else el.pause();
  }, [shouldPlay, source]);

  // YouTube: load the player the first time it should play, then steer it with player commands.
  useEffect(() => {
    if (source === "youtube" && shouldPlay) setYoutubeMounted(true);
  }, [shouldPlay, source]);
  useEffect(() => {
    const frame = youtubeRef.current?.contentWindow;
    if (!frame || !youtubeMounted) return;
    frame.postMessage(JSON.stringify({ event: "command", func: shouldPlay ? "playVideo" : "pauseVideo", args: [] }), "*");
  }, [shouldPlay, youtubeMounted]);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:rounded-3xl">
      <div ref={frameBox} className="relative aspect-[9/16] w-full overflow-hidden md:max-h-[var(--watch-img-h)] bg-[radial-gradient(circle_at_50%_30%,#237a4f,#0f3a29_72%)]">
        {/* Placeholder picture: shown until the video is ready, and the only thing shown while there is no video. */}
        {video.thumbnail ? (
          <img src={video.thumbnail} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        ) : art ? (
          <ProductBowl art={art} seed={`video-${video.id}`} className="absolute left-1/2 top-1/2 w-[78%] -translate-x-1/2 -translate-y-1/2" />
        ) : null}

        {source === "file" && (
          <video
            ref={fileRef}
            src={video.file}
            poster={video.thumbnail}
            muted
            loop
            playsInline
            preload="metadata"
            disablePictureInPicture
            aria-label={video.title}
            onLoadedData={() => setReady(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
          />
        )}
        {source === "youtube" && youtubeMounted && (
          <iframe
            ref={youtubeRef}
            title={video.title}
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${video.youtubeId}&controls=0&playsinline=1&rel=0&modestbranding=1&disablekb=1&enablejsapi=1`}
            allow="autoplay; encrypted-media; picture-in-picture"
            className="pointer-events-none absolute inset-0 h-full w-full"
            tabIndex={-1}
          />
        )}

        {source ? (
          <button
            type="button"
            onClick={() => setPausedByVisitor(!paused)}
            aria-pressed={paused}
            aria-label={paused ? `Play video: ${video.title}` : `Pause video: ${video.title}`}
            tabIndex={isCopy ? -1 : undefined}
            className="absolute bottom-2.5 right-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-forest-dark/75 text-cream shadow-card backdrop-blur-sm transition hover:bg-forest-dark sm:bottom-3 sm:right-3 sm:h-11 sm:w-11"
          >
            {paused ? <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" /> : <Pause className="h-5 w-5 fill-current" aria-hidden="true" />}
          </button>
        ) : (
          <>
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest-dark/85 via-forest-dark/10 to-transparent" />
            <span className="absolute right-2.5 top-2.5 rounded-full bg-forest-dark/80 px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-wider text-gold-light sm:right-3 sm:top-3 sm:px-3 sm:text-[0.65rem]">Coming soon</span>
          </>
        )}
      </div>
      <div className="p-3 sm:p-4">
        <h3 className="text-base font-semibold leading-snug text-forest sm:text-lg">{video.title}</h3>
        {video.subtitle && <p className="mt-0.5 text-xs text-muted sm:text-sm">{video.subtitle}</p>}
      </div>
    </article>
  );
}

/**
 * Card widths: two videos across on a phone, then three, four and five as the screen gets wider. From 1280px all five
 * show at once (then the row starts to drift). On a phone and tablet the picture is the upright 9:16 shape of an
 * Instagram reel. On a laptop or desktop it is capped to the room the screen height leaves (--watch-img-h: what is
 * left after the header, heading and caption), so the whole section, card boxes included, fits on one screen.
 * On a short screen the picture is therefore a little less tall than 9:16, and a video fills it (cropped, never stretched).
 */
const videoCardWidth =
  "w-[calc((100cqw-0.75rem)/2)] md:w-[calc((100cqw-2.5rem)/3)] lg:w-[calc((100cqw-3.75rem)/4)] xl:w-[calc((100cqw-5rem)/5)]";

/**
 * Section F: the Instagram videos, in one row that drifts slowly to the left and loops.
 * Each plays by itself, on a loop, without sound. Add or change them in config/content.ts.
 */
export default function VideoSection() {
  return (
    <section aria-labelledby="video-title" className="py-10 [--watch-img-h:max(20rem,calc(100svh-27rem))] sm:py-12 lg:py-8">
      <div className="container-x">
        <div id="video-title">
          <SectionHeading label="Watch" title={videoSection.title} intro={videoSection.intro} maxWidthClassName="max-w-4xl" />
        </div>
        <div className="mt-6 sm:mt-8">
          <AutoScrollRow
            count={videos.length}
            label="Watch videos"
            itemClassName={videoCardWidth}
            gapClassName="gap-3 pr-3 md:gap-5 md:pr-5"
            renderItem={(i, isCopy) => <VideoCard video={videos[i]} isCopy={isCopy} />}
          />
        </div>
      </div>
    </section>
  );
}
