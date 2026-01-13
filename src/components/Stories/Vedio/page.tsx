"use client";

import React, { useRef, useState, useCallback } from "react";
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
    videoUrl: "https://tabla-static.s3.us-east-2.amazonaws.com/testimonials/Richmomd.mp4",
    franchiseLocation: "Richmond, KY",
    description: "Experience the rich flavors of authentic Indian cuisine at The Tabla Richmond. Located in the heart of Richmond, our restaurant offers a warm, contemporary atmosphere perfect for family dinners and special occasions.",
    poster: "/Thumbnail/Richmond.webp",
  },
  {
    id: 2,
    videoUrl: "https://tabla-static.s3.us-east-2.amazonaws.com/Fort_worth_grand_Opening_2_+(1).mp4",
    franchiseLocation: "Fort Worth, TX",
    description: "Welcome to The Tabla Fort Worth. Nestled in one of Texas’s most dynamic cities, our location combines modern style with the comfort of home-cooked meals, bringing bold spices to the local community.",
    poster: "/Thumbnail/Fort-Worth.webp",
  },
  {
    id: 3,
    videoUrl: "https://tabla-static.s3.us-east-2.amazonaws.com/Schamburg_09+(1).mp4",
    franchiseLocation: "Schaumburg, IL",
    description: "Experience the true taste of India at Tabla Schaumburg. We bring you a menu crafted with passion and authentic spices for a culinary journey that you will never forget.",
    poster: "/Thumbnail/Schaumburg.webp",
  },
  {
    id: 4,
    videoUrl: "/Vedio/Clermont.mp4", 
    franchiseLocation: "Clermont, FL",
    description: "Bringing the vibrant flavors of India to Clermont! Experience a world-class culinary journey with our authentic spices and specially crafted menu that celebrates tradition in every bite.",
    poster: "/Thumbnail/Clermont.webp",
  },
  {
    id: 5,
    videoUrl: "/Vedio/Colony.mp4",
    franchiseLocation: "The Colony, TX",
    description: "Discover the perfect blend of taste and tradition at Tabla Colony. We serve authentic Indian delicacies prepared with passion, bringing a true taste of India to the heart of Texas.",
    poster: "/Thumbnail/Colony.webp",
  },
  {
    id: 6, 
    videoUrl: "/Vedio/Eden.mp4",
    franchiseLocation: "Eden Prairie, MN",
    description: "Experience the ultimate Indian flavors at Tabla To Go Eden Prairie. From our signature biryanis to authentic tandoori delights, we bring the heart of Indian cuisine straight to your neighborhood in Minnesota.",
    poster: "/Thumbnail/Eden-Prarie.webp", 
  },
];

const ExpandableText = ({ text }: { text: string }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const maxLength = 100;

  return (
    <div className="mb-4" onClick={(e) => e.stopPropagation()}>
      <p className={`text-gray-600 text-sm leading-relaxed transition-all duration-500 ${isExpanded ? "" : "line-clamp-2"}`}>
        {text}
      </p>
      {text.length > maxLength && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-2 text-[10px] font-bold text-red-700 hover:text-red-900 uppercase tracking-widest flex items-center gap-1 focus:outline-none transition-colors"
        >
          {isExpanded ? (
            <>Collapse <ChevronUp className="w-3 h-3" /></>
          ) : (
            <>Read More <ChevronDown className="w-3 h-3" /></>
          )}
        </button>
      )}
    </div>
  );
};

const isYouTube = (url: string) => /youtube\.com|youtu\.be/.test(url);
const toNoCookie = (url: string) => url.replace("www.youtube.com", "www.youtube-nocookie.com");

const Testimonial: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  const openModal = useCallback((video: Video) => {
    setSelectedVideo(video);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedVideo(null);
    document.body.style.overflow = "";
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (sliderRef.current) {
      const scrollAmount = direction === "left" ? -400 : 400;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="bg-white py-20 relative overflow-hidden">
      {/* Abstract Background Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-50 rounded-full blur-[100px] -z-10 opacity-60 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-50 rounded-full blur-[100px] -z-10 opacity-40 -translate-x-1/3 translate-y-1/3" />

      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-red-700 font-bold tracking-[0.2em] text-md uppercase mb-3">Community Stories</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
              Experience the <span className="text-red-800">Tabla Vibe</span>
            </h3>
            <p className="text-gray-500 text-lg font-thin leading-relaxed">
              Happy guests, vibrant interiors, and authentic spices—watch the stories behind our successful locations across the USA.
            </p>
          </div>
          
          {/* Controls */}
          <div className="flex gap-3">
            <button 
              onClick={() => scroll("left")} 
              className="p-4 rounded-full border border-gray-100 bg-red-800 shadow-lg cursor-pointer shadow-gray-200/40 hover:bg-red-700 hover:text-white transition-all active:scale-90"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => scroll("right")} 
              className="p-4 rounded-full border border-gray-100 bg-red-800 cursor-pointer shadow-lg shadow-gray-200/40 hover:bg-red-700 hover:text-white transition-all active:scale-90"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div
          ref={sliderRef}
          className="flex gap-8 overflow-x-auto pb-12 hide-scrollbar snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {videosData.map((video) => (
            <div key={video.id} className="flex-none w-[320px] md:w-[420px] snap-start group">
              <div 
                onClick={() => openModal(video)}
                className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer h-full flex flex-col"
              >
                {/* Visual Area */}
                <div className="relative aspect-[16/11] overflow-hidden">
                  <img
                    src={video.poster}
                    alt={video.franchiseLocation}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  
                  {/* Floating Tag */}
                  <div className="absolute top-5 left-5 z-10">
                    <div className="bg-white/80 backdrop-blur-md px-4 py-2 rounded-2xl flex items-center gap-2 shadow-sm border border-white/20">
                      <MapPin className="w-3.5 h-3.5 text-red-700" />
                      <span className="text-[10px] font-bold text-gray-800 uppercase tracking-widest">{video.franchiseLocation}</span>
                    </div>
                  </div>

                  {/* Play Trigger */}
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 text-white flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-transform duration-500">
                      <Play className="w-6 h-6 fill-current ml-1" />
                    </div>
                  </div>
                </div>

                {/* Text Content */}
                <div className="p-10 flex-1 flex flex-col">
                  <h4 className="text-2xl font-black text-gray-900 mb-4 group-hover:text-red-700 transition-colors">
                    {video.franchiseLocation}
                  </h4>
                  <ExpandableText text={video.description} />
                  
                  <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-red-700 tracking-[0.2em] uppercase">Watch Highlight</span>
                    <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center group-hover:bg-red-700 group-hover:text-white transition-all">
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- Refined Full Screen Modal --- */}
      {isModalOpen && selectedVideo && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-in fade-in zoom-in-95 duration-300"
          onClick={closeModal}
        >
          <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl" />
          
          <div 
            className="relative w-full max-w-6xl aspect-video bg-black rounded-[2rem] overflow-hidden shadow-2xl ring-1 ring-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="absolute top-0 left-0 right-0 z-20 flex justify-between items-center p-6 bg-gradient-to-b from-black/80 to-transparent">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-700 rounded-lg">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <span className="text-white font-bold text-xl tracking-tight">
                  {selectedVideo.franchiseLocation}
                </span>
              </div>
              <button 
                onClick={closeModal}
                className="p-3 rounded-full bg-white/10 text-white hover:bg-red-700 transition-all active:scale-90"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content Player */}
            <div className="w-full h-full">
              {isYouTube(selectedVideo.videoUrl) ? (
                <iframe
                  className="w-full h-full"
                  src={`${toNoCookie(selectedVideo.videoUrl)}?autoplay=1&controls=1&rel=0&modestbranding=1`}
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