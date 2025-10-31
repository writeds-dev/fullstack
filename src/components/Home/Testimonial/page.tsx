"use client";

import React, { useRef, useState } from "react";
import "./index.scss";

interface Video {
  id: number;
  videoUrl: string;
  owner: string;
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
      "https://tabla-static.s3.us-east-2.amazonaws.com/testimonials/2_test.mp4",
    owner: "Nagesh & Sowajanya",
    franchiseLocation: "Oviedo , Florida",
    description:
      "We’re new to this journey, but the support from the Tabla team from operations to legal has been amazing. They’ve always been there to guide and encourage us, and we’re proud to be part of the Tabla family.”",
    poster: "/Banner/8.png",
  },
   {
    id: 2,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/Hasmukh_Patel_Richmond%2C+KY.mp4",
    owner: "Hasmukh Patel",
    franchiseLocation: "Richmond , Kentucky",
    description:
      "“Joining Tabla has been an amazing experience! With excellent training and support, every guest is raving about the food, and I couldn’t be happier with the journey so far.”",
    poster: "/Banner/3.png", 
  },
  {
    id: 3,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/Manish+1.mp4",
    owner: "Manish Tuteja",
    franchiseLocation: "FortWorth , Texas",
    description:
      "“Big thanks to the entire Tabla team for their constant support. Everyone works tirelessly to ensure smooth operations and great food. We promise to keep the same taste and quality.”",
    poster: "/Banner/5.png", 
  },
  {
    id: 4,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/Karen_Singh_.mp4",
    owner: "Karen Singh",
    franchiseLocation: "Winter Park , Florida",
    description:
      "I’m Karen Singh, owner of Tabla Cuisine in Winter Park. Coming from Canada on an E2 visa, the support from Nora, Anshu, and the entire Tabla team has been incredible. Their guidance and strong system made the process of owning a restaurant truly seamless”",
    poster: "/Banner/4.png",
  },
  {
    id: 5,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/testimonials/3_test.mp4",
    owner: "Bhushan Sehlat",
    franchiseLocation: "Clermont , Florida",
    description:
      `Tabla offers the complete franchise package - strong leadership, hands-on support, and constant innovation. Their team made every stage, from setup to launch, effortless and exciting.`,
    poster: "/Banner/1.png",
  },
  {
    id: 7,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/Shawn%2C+Grapevine%2C+TX.mp4",
    owner: "Shawn ",
    franchiseLocation: "Grapevine , Texas",
    description:
      "“Working with the Tabla team to open my Grapevine, Texas location has been an incredible experience. Their marketing insight, operational support, and focus on franchisee success are unlike any other brand I’ve seen. I’m excited to officially open soon be a part of the Tabla family.”",
    poster: "/Banner/2.png", 
  },
  {
    id: 8,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/testimonials/1_Test.mp4",
    owner: "Abhilash",
    franchiseLocation: "Eden Prairie , Minnesota",
    description:
      "“When we started with Tabla, we had absolutely no experience, but the franchise team made the entire journey so easy. They guided us through every step and were always it needed”",
    poster: "/Banner/6.png", 
  },
  {
    id: 9,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/Dhairya_Mistri_Schaumburg_.mp4",
    owner: "Dhairya Mistry",
    franchiseLocation: "Schawmburg , IL",
    description:
      "“Tabla has built a strong reputation — guests come in just for the brand and always leave happy with the food. We’re also looking forward to introducing their loyalty program, which connects all existing locations across multiple states.”",
    poster: "/Banner/7.png",
  },
];

const Testimonial: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [playingId, setPlayingId] = useState<number | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({});
  const [orientations, setOrientations] = useState<Record<number, Orientation>>({});
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const openModal = (video: Video) => {
    Object.values(videoRefs.current).forEach((v) => v?.pause());
    setPlayingId(null);
    setSelectedVideo(video);
    setIsModalOpen(true);
    document.documentElement.style.overflow = "hidden";
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedVideo(null);
    document.documentElement.style.overflow = "";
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
        // Handle autoplay block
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

  const scrollLeft = () => scrollBy(-560);
  const scrollRight = () => scrollBy(560);

  // Mobile swipe functionality
  const handleTouchStart = (e: React.TouchEvent) => {
    const touchStartX = e.touches[0].clientX;
    sliderRef.current!.dataset.touchStart = touchStartX.toString();
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEndX = e.changedTouches[0].clientX;
    const touchStartX = parseInt(sliderRef.current!.dataset.touchStart || "0");

    if (touchEndX - touchStartX > 50) scrollLeft();
    if (touchStartX - touchEndX > 50) scrollRight();
  };

  return (
    <section className="bg-white py-5" id="testimonial">
      <div className="container mt-5 mx-auto px-6 md:px-12">
        <header className="mb-10 text-center">
          <p className="inline-flex text-xl items-center gap-2 rounded-full border border-red-200 bg-white px-3 py-1  font-medium text-[#460809] shadow-sm">
            <span className="inline-block h-2 w-2 rounded-full bg-red-800" />
           Franchise Spotlights
          </p>
          <h2 className="mt-4 text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900">
            What <span className="text-[#7a1515]">Partners</span> Say About{" "}
            <span className="text-[#7a1515]">Our Franchise</span>
          </h2>
          <p className="mt-3 text-black text-xl max-w-2xl mx-auto">
            Real experiences from franchise owners across the network.
          </p>
        </header>

        {/* Slider */}
        <div className="relative">
          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [-webkit-overflow-scrolling:touch] no-scrollbar group touch-action-pan-x"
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
                  className="min-w-[260px] sm:min-w-[360px] lg:min-w-[520px] snap-start"
                >
                  <div className="rounded-2xl ring-1 ring-black/5 shadow-sm hover:shadow-2xl hover:-translate-y-0.5 transition overflow-hidden bg-white">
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
                            poster={playingId !== video.id ? video.poster || "/images/default-thumbnail.jpg" : ""} // Poster Logic
                          />
                          <button
                            aria-label={`Play ${video.owner}`}
                            className={`absolute inset-0 m-auto flex items-center justify-center rounded-full w-16 h-16 bg-black/55 text-white text-3xl backdrop-blur-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-700 focus-visible:ring-offset-black/60
                            ${playingId === video.id ? "opacity-0 pointer-events-none" : "opacity-100"}`}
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
                          src={`${toNoCookie(video.videoUrl)}?autoplay=0&controls=1&modestbranding=1&rel=0`}
                          title={video.owner}
                          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          loading="lazy"
                        />
                      )}
                    </div>
                    <div className="p-7 sm:p-6 md:p-8 lg:p-10">
                      <div className="max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto">
                        <div className="flex flex-col h-full">
                          <p className="text-black text-sm sm:text-base leading-relaxed line-clamp-3">
                            {video.description}
                          </p>
                          <div className="mt-4 flex items-center justify-between flex-wrap">
                            <div>
                              <div className="text-gray-900 bg-gray-200 font-semibold text-lg sm:text-md">
                                {video.owner}
                              </div>
                              <div className="text-gray-600 text-sm sm:text-base">
                                {video.franchiseLocation}
                              </div>
                            </div>
                            <button
                              onClick={() => openModal(video)}
                              className="inline-flex items-center gap-2 mt-2 sm:mt-0 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-[#7a1515] focus:outline-none cursor-pointer focus-visible:ring-2 focus-visible:ring-red-700"
                            >
                              Play
                              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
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

          {/* Left and Right Scroll Buttons (Visible on Desktop only) */}
          <div className="absolute left-[-20] top-1/2 transform -translate-y-1/2 hidden md:block">
            <button
              aria-label="Scroll left"
              onClick={scrollLeft}
              className="w-15 h-15 cursor-pointer bg-red-700 text-white rounded-full flex items-center justify-center shadow-md hover:bg-red-800 focus:outline-none"
            >
              ‹
            </button>
          </div>
          <div className="absolute right-[-20] top-1/2 transform -translate-y-1/2 hidden md:block">
            <button
              aria-label="Scroll right"
              onClick={scrollRight}
              className="w-15 h-15 bg-red-700 cursor-pointer text-white rounded-full right-[-20px] flex items-center justify-center shadow-md hover:bg-red-800 focus:outline-none"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && selectedVideo && (
        <div
          className="fixed inset-0 bg-black/65 backdrop-blur-sm flex justify-center items-center z-[60] p-4"
          onClick={(e) => e.target === e.currentTarget && closeModal()}
          role="dialog"
          aria-modal="true"
          aria-label="Video modal"
        >
          <div className="relative bg-white w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden">
            {/* Close button */}
            <button
              className="absolute top-4 right-4 w-12 h-12 flex items-center justify-center rounded-full bg-red-800 text-white text-3xl shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-700 z-10"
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
                    poster={selectedVideo.poster || "https://default-thumbnail-image.jpg"}
                  />
                ) : (
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`${toNoCookie(selectedVideo.videoUrl)}?autoplay=1&controls=1&modestbranding=1&rel=0`}
                    title="Full Video"
                    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                )}
              </div>
            </div>

            {/* Description and other content */}
            <div className="px-5 py-4 sm:px-6 sm:py-5 overflow-y-auto max-h-[300px] sm:max-h-[400px]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-lg font-semibold text-gray-900">
                    {selectedVideo.owner}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {selectedVideo.franchiseLocation}
                  </div>
                </div>
              </div>
              <p className="mt-3 text-gray-700 text-sm">{selectedVideo.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Testimonial;
