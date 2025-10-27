"use client";

import React, { useRef, useState } from "react";

interface Video {
  id: number;
  videoUrl: string;
  franchiseLocation: string;
  description: string;
  poster?: string;
}

type Orientation = "landscape" | "portrait" | "square" | null;

const isYouTube = (url: string) => /youtube\.com|youtu\.be/.test(url);
const toNoCookie = (url: string) =>
  url.replace("www.youtube.com", "www.youtube-nocookie.com");

const videosData: Video[] = [
  {
    id: 1,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/testimonials/Richmomd.mp4",
    franchiseLocation: "Richmond, VA",
    description:
      "Experience the rich flavors of authentic Indian cuisine at The Tabla Richmond, where tradition meets modern dining. Located in the heart of Richmond, our restaurant offers a warm, contemporary atmosphere perfect for family dinners, friendly gatherings, and special occasions.",
    poster: "/NewPage/Richmond.jpg",
  },
  {
    id: 2,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/testimonials/2_test.mp4",
    franchiseLocation: "Fort Worth , TX",
    description:
      "Welcome to The Tabla Fort Worth, your destination for bold, vibrant, and authentic Indian flavors. Nestled in one of Texas’s most dynamic cities, our Fort Worth location combines modern style with the comfort of home-cooked meals.",
    poster: "/NewPage/FortWorth.jpg",
  },
  {
    id: 3,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/testimonials/2_test.mp4",
    franchiseLocation: "Schaumburg,IL",
    description:
      "Welcome to The Tabla Fort Worth, your destination for bold, vibrant, and authentic Indian flavors. Nestled in one of Texas’s most dynamic cities, our Fort Worth location combines modern style with the comfort of home-cooked meals.",
    poster: "/NewPage/Schaumburg.jpg",
  },
];

const Testimonial: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [playingId, setPlayingId] = useState<number | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({});
  const [orientations, setOrientations] = useState<Record<number, Orientation>>(
    {}
  );
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const openModal = (video: Video) => {
    Object.values(videoRefs.current).forEach((v) => v?.pause());
    setPlayingId(null);
    setSelectedVideo(video);
    setIsModalOpen(true);
    if (typeof document !== "undefined") {
      document.documentElement.style.overflow = "hidden";
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedVideo(null);
    if (typeof document !== "undefined") {
      document.documentElement.style.overflow = "";
    }
  };

  const playVideo = async (id: number) => {
    Object.entries(videoRefs.current).forEach(([vid, ref]) => {
      if (Number(vid) !== id && ref && !ref.paused) ref.pause();
    });
    const current = videoRefs.current[id];
    if (current) {
      try {
        await current.play();
        setPlayingId(id);
      } catch {
        // autoplay blocked
      }
    }
  };

  const togglePlay = (id: number) => {
    const v = videoRefs.current[id];
    if (!v) return;
    if (v.paused) playVideo(id);
    else {
      v.pause();
      if (playingId === id) setPlayingId(null);
    }
  };

  const handleMeta = (id: number) => {
    const v = videoRefs.current[id];
    if (!v) return;
    const { videoWidth, videoHeight } = v;
    let o: Orientation = null;
    if (videoWidth && videoHeight) {
      if (videoWidth > videoHeight) o = "landscape";
      else if (videoWidth < videoHeight) o = "portrait";
      else o = "square";
    }
    setOrientations((prev) => ({ ...prev, [id]: o }));
  };

  // Scroll helpers
  const scrollBy = (px: number) => {
    if (!sliderRef.current) return;
    sliderRef.current.scrollBy({
      left: px,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  // Calculate one-card step based on actual card width + gap
  const getScrollStep = () => {
    if (!sliderRef.current) return 420;
    const firstCard =
      sliderRef.current.querySelector<HTMLElement>("article[data-vid]");
    if (!firstCard) return 420;
    const gap = 16; // gap-4 = 1rem (16px)
    return firstCard.offsetWidth + gap;
  };

  const scrollLeft = () => scrollBy(-getScrollStep());
  const scrollRight = () => scrollBy(getScrollStep());

  // Mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    const touchStartX = e.touches[0].clientX;
    if (sliderRef.current) {
      (sliderRef.current as any).dataset.touchStart = touchStartX.toString();
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!sliderRef.current) return;
    const touchEndX = e.changedTouches[0].clientX;
    const touchStartX = parseInt(
      (sliderRef.current as any).dataset.touchStart || "0",
      10
    );

    if (touchEndX - touchStartX > 50) scrollLeft();
    if (touchStartX - touchEndX > 50) scrollRight();
  };

  return (
    <section className="bg-white py-10" id="testimonial">
      <div className="container mx-auto px-4 md:px-8">
        <header className="mb-8 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-3 py-1 text-[15px] font-medium text-red-800 shadow-sm">
            <span className="inline-block  h-2 w-2 rounded-full bg-red-700" />
           Experience the Tabla Journey
          </p>
          <h2 className="mt-3 text-2xl md:text-4xl font-extrabold tracking-tight text-gray-900">
           From vibrant spaces to happy guests, watch how our franchises flourish.
          </h2>
          <p className="mt-2 text-gray-600 max-w-xl mx-auto text-sm">
           Expand Your Reach with 8+ Franchise Locations
          </p>
        </header>

        {/* Slider */}
        <div className="relative">
          <div
            ref={sliderRef}
            className="flex gap-4 overflow-x-auto lg:justify-center flex  pb-3 snap-x snap-mandatory scroll-smooth [-webkit-overflow-scrolling:touch] no-scrollbar group touch-action-pan-x"
            aria-label="Testimonials slider"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {videosData.map((video) => {
              const o = orientations[video.id];
              const objectClass =
                !isYouTube(video.videoUrl) && o === "portrait"
                  ? "object-contain"
                  : "object-cover";

              return (
                <article
                  key={video.id}
                  data-vid={video.id}
                  // FIX: fixed widths so all cards are consistent per breakpoint
                  className="flex-none w-[260px] sm:w-[320px] lg:w-[380px] snap-start"
                >
                  <div className="h-full rounded-xl ring-1 ring-black/5 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition overflow-hidden bg-white flex flex-col">
                    {/* Media */}
                    <div className="relative aspect-video w-full bg-black">
                      {!isYouTube(video.videoUrl) ? (
                        <>
                          <video
                            ref={(el) => {
                              videoRefs.current[video.id] = el;
                            }}
                            className={`absolute inset-0 h-full w-full ${objectClass}`}
                            src={video.videoUrl}
                            playsInline
                            preload="metadata"
                            muted
                            onLoadedMetadata={() => handleMeta(video.id)}
                            poster={
                              playingId !== video.id
                                ? video.poster || "/images/default-thumbnail.jpg"
                                : ""
                            }
                          />
                          <button
                            aria-label={`Play ${"ok"}`}
                            className={`absolute inset-0 m-auto flex items-center justify-center rounded-full w-12 h-12 bg-black/55 text-white text-2xl backdrop-blur-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-700 focus-visible:ring-offset-black/60 ${
                              playingId === video.id
                                ? "opacity-0 pointer-events-none"
                                : "opacity-100"
                            }`}
                            onClick={(e) => {
                              e.stopPropagation();
                              togglePlay(video.id);
                              openModal(video);
                            }}
                          >
                            ▶
                          </button>
                        </>
                      ) : (
                        <iframe
                          className="absolute inset-0 h-full w-full rounded-none"
                          src={`${toNoCookie(
                            video.videoUrl
                          )}?autoplay=0&controls=1&modestbranding=1&rel=0`}
                          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          loading="lazy"
                          title={`Video ${video.id}`}
                        />
                      )}
                    </div>

                    {/* Text */}
                    <div className="p-5 sm:p-5 md:p-6 flex-1 flex">
                      <div className="w-full">
                        <div className="flex flex-col h-full">
                          {/* FIX: fixed height so descriptions align across cards */}
                          <p className="text-black text-[13px] sm:text-sm leading-relaxed line-clamp-3 h-[60px] sm:h-[66px]">
                            {video.description}
                          </p>
                          <div className="mt-3 flex items-center justify-between flex-wrap">
                            <div>
                              <div className="text-black text-xl sm:text-sm lg:text-xl font-bold">
                                {video.franchiseLocation}
                              </div>
                            </div>
                            <button
                              onClick={() => openModal(video)}
                            >
                              Play
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                aria-hidden
                              >
                                <path fill="currentColor" d="M8 5v14l11-7z" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal (unchanged size) */}
      {isModalOpen && selectedVideo && (
        <div
          className="fixed inset-0 bg-black/65 backdrop-blur-sm flex justify-center items-center z-[60] p-4"
          onClick={(e) => e.target === e.currentTarget && closeModal()}
          role="dialog"
          aria-modal="true"
          aria-label="Video modal"
        >
          <div className="relative bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden">
            {/* Close */}
            <button
              className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center rounded-full bg-red-800 text-white text-2xl shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-700 z-10"
              onClick={closeModal}
              aria-label="Close"
            >
              ×
            </button>

            <div className="bg-black">
              <div className="relative aspect-video w-full">
                {!isYouTube(selectedVideo.videoUrl) ? (
                  <video
                    className="absolute inset-0 w-full h-full object-contain"
                    src={selectedVideo.videoUrl}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    controlsList="nodownload"
                    disablePictureInPicture
                    poster={
                      selectedVideo.poster ||
                      "https://default-thumbnail-image.jpg"
                    }
                  />
                ) : (
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`${toNoCookie(
                      selectedVideo.videoUrl
                    )}?autoplay=1&controls=1&modestbranding=1&rel=0`}
                    title="Full Video"
                    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                )}
              </div>
            </div>

            <div className="px-4 py-3 sm:px-5 sm:py-4 overflow-y-auto max-h-[320px]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-gray-600 text-sm">
                    {selectedVideo.franchiseLocation}
                  </div>
                </div>
              </div>
              <p className="mt-2 text-gray-700 text-sm">
                {selectedVideo.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Testimonial;
