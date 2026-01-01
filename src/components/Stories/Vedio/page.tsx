"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, MapPin, X, ChevronDown, ChevronUp } from "lucide-react";

interface Video {
  id: number;
  videoUrl: string;
  franchiseLocation: string;
  description: string;
  poster?: string;
}

const videosData: Video[] = [
  {
    id: 1,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/testimonials/Richmomd.mp4",
    franchiseLocation: "Richmond, KY",
    description:
      "Experience the rich flavors of authentic Indian cuisine at The Tabla Richmond. Located in the heart of Richmond, our restaurant offers a warm, contemporary atmosphere perfect for family dinners and special occasions.",
    poster: "/NewPage/Richmond.jpg",
  },
  {
    id: 2,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/Fort_worth_grand_Opening_2_+(1).mp4",
    franchiseLocation: "Fort Worth, TX",
    description:
      "Welcome to The Tabla Fort Worth. Nestled in one of Texas’s most dynamic cities, our location combines modern style with the comfort of home-cooked meals, bringing bold spices to the local community.",
    poster: "/NewPage/FortWorth.jpg",
  },
  {
    id: 3,
    videoUrl:
      "https://tabla-static.s3.us-east-2.amazonaws.com/Schamburg_09+(1).mp4",
    franchiseLocation: "Schaumburg, IL",
    description:
      "Experience the true taste of India at Tabla Schaumburg. We bring you a menu crafted with passion and authentic spices for a culinary journey that you will never forget.",
    poster: "/NewPage/Schaumburg.jpg",
  },
];

// --- Helper Component for Read More Logic ---
const ExpandableText = ({ text }: { text: string }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const maxLength = 100; // Itne characters ke baad "Read More" dikhega

  // Agar text chhota hai, toh normal dikhao
  if (text.length <= maxLength) {
    return <p className="text-gray-600 text-sm leading-relaxed mb-4">{text}</p>;
  }

  return (
    <div 
      className="mb-4" 
      onClick={(e) => e.stopPropagation()} // Stop modal from opening when clicking text
    >
      <p className={`text-gray-600 text-sm leading-relaxed transition-all duration-300 ${isExpanded ? "" : "line-clamp-3"}`}>
        {text}
      </p>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="mt-2 text-xs font-bold text-red-700 hover:text-red-800 uppercase tracking-wide flex items-center gap-1 focus:outline-none"
      >
        {isExpanded ? (
          <>Read Less <ChevronUp className="w-3 h-3" /></>
        ) : (
          <>Read More <ChevronDown className="w-3 h-3" /></>
        )}
      </button>
    </div>
  );
};

const isYouTube = (url: string) => /youtube\.com|youtu\.be/.test(url);
const toNoCookie = (url: string) =>
  url.replace("www.youtube.com", "www.youtube-nocookie.com");

const Testimonial: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  // --- Modal Logic ---
  const openModal = (video: Video) => {
    setSelectedVideo(video);
    setIsModalOpen(true);
    if (typeof document !== "undefined")
      document.documentElement.style.overflow = "hidden";
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedVideo(null);
    if (typeof document !== "undefined")
      document.documentElement.style.overflow = "";
  };

  // --- Scroll Logic ---
  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -350, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 350, behavior: "smooth" });
    }
  };

  return (
    <section className="bg-neutral-50 py-16 md:py-24 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-red-100 rounded-full blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-30 translate-x-1/3 translate-y-1/3" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">

        {/* Header Section */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-red-700 font-semibold tracking-wider text-sm uppercase mb-2 block">
            Experience the Tabla Journey
          </span>
          <p className="text-gray-500 text-lg">
            From vibrant interiors to happy guests, watch the stories behind our 8+ successful locations.
          </p>
        </div>

        {/* Carousel Controls (Desktop) */}
        <div className="hidden md:flex justify-end gap-3 mb-6 px-2">
          <button
            onClick={scrollLeft}
            className="p-3 rounded-full border border-gray-200 bg-white hover:bg-gray-50 hover:border-red-200 transition-colors shadow-sm group"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600 group-hover:text-red-700" />
          </button>
          <button
            onClick={scrollRight}
            className="p-3 rounded-full border border-gray-200 bg-white hover:bg-gray-50 hover:border-red-200 transition-colors shadow-sm group"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-red-700" />
          </button>
        </div>

        {/* Slider Container */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto pb-12 snap-x snap-mandatory scroll-smooth hide-scrollbar px-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {videosData.map((video) => (
            <div
              key={video.id}
              className="flex-none w-[300px] md:w-[380px] snap-start group"
            >
              <div
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 h-full flex flex-col cursor-pointer"
                onClick={() => openModal(video)}
              >
                {/* Video Thumbnail Area */}
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-900">
                  {/* Poster/Thumbnail */}
                  {video.poster ? (
                    <img
                      src={video.poster}
                      alt={video.franchiseLocation}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                    />
                  ) : (
                    <video
                      src={video.videoUrl}
                      className="w-full h-full object-cover opacity-90"
                      muted
                      playsInline
                    />
                  )}

                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Play className="w-6 h-6 text-white fill-current ml-1" />
                    </div>
                  </div>

                  {/* Location Tag (Floating) */}
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur text-gray-900 text-xs font-bold px-3 py-1.5 rounded-full flex items-center shadow-sm">
                    <MapPin className="w-3 h-3 mr-1 text-red-600" />
                    {video.franchiseLocation}
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-red-700 transition-colors">
                    {video.franchiseLocation}
                  </h3>
                  <ExpandableText text={video.description} />

                  <div className="mt-auto pt-4 border-t border-gray-100 flex items-center text-red-700 font-medium text-sm group-hover:translate-x-1 transition-transform">
                    Watch Story <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- Full Screen Modal --- */}
      {isModalOpen && selectedVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-5xl bg-black rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header / Close */}
            <div className="absolute top-0 left-0 right-0 z-20 flex justify-between items-center p-4 bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
              <span className="text-white font-medium text-lg ml-2 drop-shadow-md pointer-events-auto">
                {selectedVideo.franchiseLocation}
              </span>
              <button
                onClick={closeModal}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur transition-colors pointer-events-auto"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player */}
            <div className="aspect-video w-full bg-black">
              {isYouTube(selectedVideo.videoUrl) ? (
                <iframe
                  className="w-full h-full"
                  src={`${toNoCookie(selectedVideo.videoUrl)}?autoplay=1&controls=1&rel=0`}
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              ) : (
                <video
                  className="w-full h-full object-contain"
                  src={selectedVideo.videoUrl}
                  controls
                  autoPlay
                  playsInline
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Testimonial;