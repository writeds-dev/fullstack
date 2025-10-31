"use client";
import React, { useRef, useState } from "react";
import Link from "next/link";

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

  // Helper: Add autoplay parameters for YouTube or Vimeo links
  const getAutoplayUrl = (url: string) => {
    if (!url) return "";
    if (url.includes("youtube.com") || url.includes("youtu.be")) {
      return url.includes("?")
        ? `${url}&autoplay=1&mute=1`
        : `${url}?autoplay=1&mute=1`;
    }
    if (url.includes("vimeo.com")) {
      return url.includes("?")
        ? `${url}&autoplay=1&muted=1`
        : `${url}?autoplay=1&muted=1`;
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
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-black mb-6 leading-tight">
          {content?.heading || "Discover the Opportunity"}
        </h2>

        {/* Description */}
        <p className="text-base sm:text-lg lg:text-xl text-black font-medium mb-10 max-w-3xl mx-auto leading-relaxed tracking-wide">
          {content?.description ||
            "An exciting opportunity to grow your business and reach new heights in the market."}
        </p>

        {/* Video */}
        {content?.videoUrl && (
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl shadow-xl border border-gray-200 mb-10 group">
            {isMp4 ? (
              <>
                <video
                  ref={videoRef}
                  autoPlay
                  muted={isMuted}
                  loop
                  playsInline
                  className="w-full h-full rounded-xl object-cover"
                  poster="/video-poster.jpg"
                >
                  <source src={content.videoUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {/* Control Buttons */}
                <div className="absolute bottom-6 right-6 flex gap-3">
                  {/* Play / Pause */}
                  <button
                    onClick={handlePlayPause}
                    className="bg-white/90 text-gray-900 hover:bg-white backdrop-blur-sm rounded-full p-3 sm:p-4 shadow-md transition duration-300 flex items-center justify-center"
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                  >
                    {isPlaying ? (
                      // Pause Icon
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-6 h-6"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M10 9v6m4-6v6"
                        />
                      </svg>
                    ) : (
                      // Play Icon
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        className="w-6 h-6"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    )}
                  </button>

                  {/* Mute / Unmute */}
                  <button
                    onClick={handleMuteToggle}
                    className="bg-white/90 text-gray-900 hover:bg-white backdrop-blur-sm rounded-full p-3 sm:p-4 shadow-md transition duration-300 flex items-center justify-center"
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                  >
                    {isMuted ? (
                      // Muted (volume off) icon
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-6 h-6"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15.536 8.464L8.464 15.536M9.172 9.172A4 4 0 0112 8h.01c2.21 0 4 1.79 4 4a3.98 3.98 0 01-1.172 2.828M12 8v8"
                        />
                      </svg>
                    ) : (
                      // Unmuted (volume up) icon
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-6 h-6"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M11 5L6 9H3v6h3l5 4V5zM15.54 8.46a5 5 0 010 7.07m2.83-9.9a9 9 0 010 12.73"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </>
            ) : (
              // For YouTube / Vimeo embeds
              <iframe
                title="Video Overview"
                src={getAutoplayUrl(content.videoUrl)}
                className="w-full h-full rounded-xl"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
        )}

        {/* CTA */}
        {content?.ctaHref && content?.ctaText && (
          <Link
            href={content.ctaHref}
            className="inline-block bg-red-800 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-full shadow-md transition-all duration-300"
          >
            {content.ctaText}
          </Link>
        )}
      </div>
    </section>
  );
};

export default VideoSection;
