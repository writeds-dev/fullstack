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
    franchiseLocation: "Oviedo, Florida",
    description:
      "We’re new to this journey, but the support from the Tabla team from operations to legal has been amazing. They’ve always been there to guide and encourage us.",
    poster: "/Banner/8.webp",
  },
  {
    id: 2,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/Hasmukh_Patel_Richmond%2C+KY.mp4",
    owner: "Hasmukh Patel",
    franchiseLocation: "Richmond, Kentucky",
    description:
      "Joining Tabla has been an amazing experience! With excellent training and support, every guest is raving about the food, and I couldn’t be happier with the journey.",
    poster: "/Banner/3.webp",
  },
  {
    id: 3,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/Manish+1.mp4",
    owner: "Manish Tuteja",
    franchiseLocation: "Fort Worth, Texas",
    description:
      "Big thanks to the entire Tabla team for their constant support. Everyone works tirelessly to ensure smooth operations and great food. We promise to keep the same taste.",
    poster: "/Banner/5.webp",
  },
  {
    id: 4,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/Karen_Singh_.mp4",
    owner: "Karen Singh",
    franchiseLocation: "Winter Park, Florida",
    description:
      "Coming from Canada on an E2 visa, the support from the team has been incredible. Their guidance and strong system made the process of owning a restaurant truly seamless.",
    poster: "/Banner/4.webp",
  },
  {
    id: 5,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/testimonials/3_test.mp4",
    owner: "Bhushan Sehlat",
    franchiseLocation: "Clermont, Florida",
    description:
      "Tabla offers the complete franchise package - strong leadership, hands-on support, and constant innovation. Their team made every stage, from setup to launch, effortless.",
    poster: "/Banner/1.webp",
  },
  {
    id: 7,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/Shawn%2C+Grapevine%2C+TX.mp4",
    owner: "Shawn",
    franchiseLocation: "Grapevine, Texas",
    description:
      "Working with the Tabla team to open my Grapevine location has been an incredible experience. Their marketing insight and operational support are unlike any other brand.",
    poster: "/Banner/2.webp",
  },
  {
    id: 8,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/testimonials/1_Test.mp4",
    owner: "Abhilash",
    franchiseLocation: "Eden Prairie, Minnesota",
    description:
      "When we started with Tabla, we had absolutely no experience, but the franchise team made the entire journey so easy. They guided us through every step.",
    poster: "/Banner/6.webp",
  },
  {
    id: 9,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/Dhairya_Mistri_Schaumburg_.mp4",
    owner: "Dhairya Mistri",
    franchiseLocation: "Schaumburg, IL",
    description:
      "Tabla has built a strong reputation — guests come in just for the brand and always leave happy. We’re also looking forward to introducing their loyalty program.",
    poster: "/Banner/7.webp",
  },
];

const Testimonial: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [playingId, setPlayingId] = useState<number | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({});
  const [orientations, setOrientations] = useState<Record<number, Orientation>>({});

  // Detect motion preference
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

  const togglePlay = (id: number) => {
    const v = videoRefs.current[id];
    if (!v) return;
    if (v.paused) {
      // Pause others
      Object.entries(videoRefs.current).forEach(([vid, ref]) => {
        if (Number(vid) !== id && ref && !ref.paused) ref.pause();
      });
      v.play();
      setPlayingId(id);
    } else {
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
      o = videoWidth > videoHeight ? "landscape" : videoWidth < videoHeight ? "portrait" : "square";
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
  const scrollLeft = () => scrollBy(-420);
  const scrollRight = () => scrollBy(420);

  return (
    <section className="bg-white py-20 relative overflow-hidden" id="testimonial">
      {/* Background Decor (Subtle) */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange-100/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">

        {/* Header Section */}
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-4 py-1.5 text-sm font-bold tracking-wide text-red-900 shadow-sm mb-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-700"></span>
            </span>
            FRANCHISE SPOTLIGHTS
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight leading-tight">
            Success Stories from <br />
            <span className="text-red-800">
              The Tabla Family
            </span>
          </h2>
          <p className="mt-5 text-xl text-stone-600 font-light leading-relaxed">
            Don't just take our word for it. Hear directly from the owners building their future with us.
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative group/slider">

          {/* Scroll Buttons (Desktop) */}
          <button
            onClick={scrollLeft}
            aria-label="Scroll left"
            className="hidden md:flex absolute left-4 top-[40%] -translate-y-1/2 z-20 w-14 h-14 bg-white/90 backdrop-blur-md border border-stone-200 text-stone-800 rounded-full items-center justify-center shadow-xl hover:bg-red-700 hover:text-white hover:border-red-700 transition-all duration-300 transform hover:scale-110 focus:outline-none"
          >
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={scrollRight}
            aria-label="Scroll right"
            className="hidden md:flex absolute right-4 top-[40%] -translate-y-1/2 z-20 w-14 h-14 bg-white/90 backdrop-blur-md border border-stone-200 text-stone-800 rounded-full items-center justify-center shadow-xl hover:bg-red-700 hover:text-white hover:border-red-700 transition-all duration-300 transform hover:scale-110 focus:outline-none"
          >
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Cards Loop */}
          <div
            ref={sliderRef}
            className="flex gap-8 overflow-x-auto pb-10 px-4 pt-4 snap-x snap-mandatory scroll-smooth no-scrollbar"
          >
            {videosData.map((video) => {
              const o = orientations[video.id];
              const objectClass = !isYouTube(video.videoUrl) && o === "portrait" ? "object-contain" : "object-cover";

              return (
                <article
                  key={video.id}
                  className="min-w-[320px] md:min-w-[400px] lg:min-w-[450px] snap-center"
                >
                  <div className="h-full bg-white rounded-3xl shadow-xl shadow-stone-200/50 border border-white overflow-hidden hover:shadow-2xl hover:shadow-red-900/10 transition-shadow duration-500 flex flex-col">

                    {/* Media Container */}
                    <div className="relative aspect-[16/10] bg-stone-900 group cursor-pointer overflow-hidden" onClick={() => openModal(video)}>
                      {!isYouTube(video.videoUrl) ? (
                        <>
                          <video
                            ref={(el) => { videoRefs.current[video.id] = el; }}
                            className={`absolute inset-0 h-full w-full ${objectClass} opacity-90 group-hover:opacity-60 transition-opacity duration-500`}
                            src={video.videoUrl}
                            playsInline
                            muted
                            preload="metadata"
                            onLoadedMetadata={() => handleMeta(video.id)}
                            poster={playingId !== video.id ? video.poster || "/images/default-thumbnail.jpg" : ""}
                          />
                          {/* Play Button Overlay */}
                          <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${playingId === video.id ? "opacity-0" : "opacity-100"}`}>
                            {/* Pulse Ring */}
                            <div className="absolute w-20 h-20 bg-red-800 rounded-full opacity-20 animate-ping" />
                            {/* Glass Button */}
                            <div className="relative w-16 h-16 bg-white/10 backdrop-blur-md border border-white/40 rounded-full flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-red-700 group-hover:border-red-600 transition-all duration-300 shadow-2xl">
                              <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </div>
                          </div>
                        </>
                      ) : (
                        <iframe
                          className="absolute inset-0 h-full w-full pointer-events-none"
                          src={`${toNoCookie(video.videoUrl)}?autoplay=0&controls=0&modestbranding=1&rel=0`}
                          title={video.owner}
                        />
                      )}
                      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                    </div>

                    {/* Content Section */}
                    <div className="p-8 flex-1 flex flex-col relative">
                      {/* Decorative Quote Icon */}
                      <div className="absolute top-6 right-6 text-red-50 text-6xl font-serif select-none pointer-events-none">❝</div>

                      <div className="relative z-10">
                        <p className="text-stone-600 text-md leading-relaxed  mb-6 line-clamp-4">
                          "{video.description.replace(/^“|”$/g, '')}"
                        </p>

                        <div className="mt-auto flex items-center gap-4 pt-4 border-t border-stone-100">
                          <div className="flex-1">
                            <h4 className="text-stone-900 font-bold text-lg">
                              {video.owner}
                            </h4>
                            <div className="flex items-center gap-1 text-red-700 text-sm font-medium mt-0.5">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                              {video.franchiseLocation}
                            </div>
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

      {/* Modal Overlay */}
      {isModalOpen && selectedVideo && (
        <div
          className="fixed inset-0 bg-stone-900/90 backdrop-blur-lg flex justify-center items-center z-[100] p-4 sm:p-6"
          onClick={(e) => e.target === e.currentTarget && closeModal()}
        >
          <div className="relative bg-black w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10 animate-in fade-in zoom-in duration-300">

            {/* Close button */}
            <button
              className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 hover:bg-red-700 text-white backdrop-blur-sm transition-all duration-200"
              onClick={closeModal}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            <div className="relative aspect-video w-full bg-black">
              {!isYouTube(selectedVideo.videoUrl) ? (
                <video
                  className="absolute inset-0 w-full h-full"
                  src={selectedVideo.videoUrl}
                  controls
                  autoPlay
                  playsInline
                  controlsList="nodownload"
                  poster={selectedVideo.poster || "/images/default-thumbnail.jpg"}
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

            {/* Modal Content Footer */}
            <div className="bg-stone-900 px-6 py-6 text-white border-t border-white/10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold">{selectedVideo.owner}</h3>
                  <p className="text-red-400 text-sm font-medium mt-1">{selectedVideo.franchiseLocation}</p>
                </div>
              </div>
              <p className="mt-4 text-stone-300 text-sm leading-relaxed max-w-4xl">
                "{selectedVideo.description}"
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Testimonial;