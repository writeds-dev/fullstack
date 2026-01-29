"use client";
import React, { useRef, useState } from "react";
import Link from "next/link";
import { Play, Pause, Volume2, VolumeX, ArrowRight } from "lucide-react";

export interface VideoContent {
  heading: string;
  highlight?: string;
  description: string;
  videoUrl: string;
  ctaText: string;
  ctaHref: string;
}

interface Props {
  content: VideoContent;
}

const VideoSection: React.FC<Props> = ({ content }) => {
  const isMp4 = content?.videoUrl?.endsWith(".mp4");
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const getAutoplayUrl = (url: string) => {
    if (!url) return "";
    if (url.includes("youtube.com") || url.includes("youtu.be")) {
      return url.includes("?")
        ? `${url}&autoplay=1&mute=1&controls=0&loop=1`
        : `${url}?autoplay=1&mute=1&controls=0&loop=1`;
    }
    if (url.includes("vimeo.com")) {
      return url.includes("?")
        ? `${url}&autoplay=1&muted=1&background=1`
        : `${url}?autoplay=1&muted=1&background=1`;
    }
    return url;
  };

  const handlePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleMuteToggle = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <section className="bg-white py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-6">
          <h2 className="text-xl md:text-5xl font-bold text-gray-900 tracking-tight leading-tight">
            {content?.heading || "Discover the Opportunity"}
          </h2>
          <div className="w-20 h-1 bg-red-800 mx-auto rounded-full" />
          <p className="text-md md:text-xl text-gray-800 font-light ">
            {content?.description ||
              "An exciting opportunity to grow your business and reach new heights in the market."}
          </p>
        </div>

        {/* Video Container */}
        <div className="relative max-w-6xl mx-auto">
          {/* Decorative Back Glow */}
          <div className="absolute -inset-4 bg-gradient-to-r from-red-100 to-gray-100 rounded-[2rem] blur-xl opacity-50 -z-10" />

          {content?.videoUrl && (
            <div className="relative aspect-video w-full overflow-hidden  shadow-2xl ring-1 ring-gray-900/5 bg-black group">
              {isMp4 ? (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    muted={isMuted}
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                    poster="/video-poster.jpg"
                  >
                    <source src={content.videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>

                  {/* Glassmorphism Control Bar */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 px-6 py-3 bg-black/30 backdrop-blur-md rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    
                    {/* Play/Pause */}
                    <button
                      onClick={handlePlayPause}
                      className="text-white hover:text-red-400 transition-colors"
                      aria-label={isPlaying ? "Pause" : "Play"}
                    >
                      {isPlaying ? (
                        <Pause className="w-6 h-6 fill-current" />
                      ) : (
                        <Play className="w-6 h-6 fill-current" />
                      )}
                    </button>

                    <div className="w-px h-4 bg-white/20" />

                    {/* Mute/Unmute */}
                    <button
                      onClick={handleMuteToggle}
                      className="text-white hover:text-red-400 transition-colors"
                      aria-label={isMuted ? "Unmute" : "Mute"}
                    >
                      {isMuted ? (
                        <VolumeX className="w-6 h-6" />
                      ) : (
                        <Volume2 className="w-6 h-6" />
                      )}
                    </button>
                  </div>
                </>
              ) : (
                <iframe
                  title="Video Overview"
                  src={getAutoplayUrl(content.videoUrl)}
                  className="w-full h-full"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          )}
        </div>

        {/* CTA Button */}
        {content?.ctaHref && content?.ctaText && (
          <div className="mt-16 text-center">
            <Link
              href={content.ctaHref}
              className="group inline-flex items-center gap-2 bg-red-800 text-white  text-md md:text-lg px-8 py-4 rounded-full shadow-lg hover:bg-red-900 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              {content.ctaText}
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default VideoSection;