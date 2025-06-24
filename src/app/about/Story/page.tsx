"use client"

import React from 'react'
import { useRef, useState } from 'react';

const Story = () => {
    const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);

const toggleSound = () => {
  if (!videoRef.current) {
    console.error("Video element is not mounted yet.");
    return;
  }

  const muted = !videoRef.current.muted;
  videoRef.current.muted = muted;
  setIsMuted(muted);
};
  return (
    <div>
        <section className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-r from-[#f9f6f2] to-[#ffffff] overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')]"
            aria-hidden="true"
          />
          <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col md:flex-row items-center gap-12 md:gap-20">
        
            {/* Text Content */}
            <div className="flex-1 bg-white rounded-3xl shadow-xl p-8 sm:p-12 md:p-16 border-2 border-[#f1d8c0] max-w-full min-w-0 transition-all transform hover:scale-105 hover:shadow-2xl hover:border-[#7D0C0C] relative overflow-hidden">
          {/* Card Background Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#f9f6f2] to-[#ffffff] opacity-30 pointer-events-none rounded-3xl"></div>
        
          {/* Content */}
          <div className="relative z-10">
            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 sm:mb-8 border-l-8 border-[#7D0C0C] pl-6 sm:pl-8 text-[#7D0C0C] drop-shadow-lg">
              Our Story
            </h2>
        
            {/* Paragraph Content */}
            <div className="text-gray-700 text-sm sm:text-base md:text-lg lg:text-xl space-y-6 sm:space-y-8 leading-relaxed tracking-wide mb-8">
              <p>
                We started Tabla in 2008 with a vision to bring authentic and high-quality Indian food to our hometown, Orlando.
              </p>
              <p>
                What began as a local restaurant quickly became a community favorite. Later, we added a ballroom to allow guests a welcoming space to meet, celebrate, and create memories over delicious food.
              </p>
            </div>
          </div>
        </div>
        
        
          {/* Video Content */}
        <div className="flex-1 w-full h-[350px] sm:h-[450px] md:h-[500px] lg:h-[600px] relative rounded-3xl shadow-2xl overflow-hidden transform transition-transform duration-300 ease-in-out hover:scale-105">
          <div className="relative w-full h-full">
            <video
              ref={videoRef}
              className="w-full h-full object-cover rounded-3xl md:rounded-none sm:rounded-3xl"
              src="https://res.cloudinary.com/dv1bullaf/video/upload/v1750096864/xeeivtvypgnxua1ekpgy.mp4"
              autoPlay
              muted={isMuted}
              loop
              playsInline
            />
            <button
              onClick={toggleSound}
              className="absolute bottom-4 right-4 bg-black bg-opacity-50 text-white px-4 py-2 rounded-full text-sm hover:bg-opacity-75 transition duration-200"
              aria-label={isMuted ? "Unmute video" : "Mute video"}
            >
              {isMuted ? '🔇 Unmute' : '🔊 Mute'}
            </button>
          </div>
        </div>
        
        
          </div>
          <blockquote className="mt-8 sm:mt-10 bg-[#ffe6d1] border-l-8 border-[#d35400] p-4 sm:p-6 rounded-xl shadow-lg italic text-[#b94800] text-sm sm:text-lg font-semibold relative select-text mx-auto max-w-[80%] sm:max-w-[60%] transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
          {/* Quote Icon */}
          <svg
            className="absolute top-3 sm:top-4 left-3 sm:left-4 w-8 sm:w-9 h-8 sm:h-9 text-[#d35400] opacity-70"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M7.17 6A5.994 5.994 0 0 0 2 12c0 3.31 2.69 6 6 6v-2a4 4 0 0 1 0-8h1V6H7.17zm10 0A5.994 5.994 0 0 0 12 12c0 3.31 2.69 6 6 6v-2a4 4 0 0 1 0-8h1V6h-1.83z" />
          </svg>
        
          {/* Quote Text */}
          <p className="pl-8 sm:pl-10 relative z-10 text-base sm:text-lg leading-relaxed">
            “The passion and drive to take <span className="font-bold text-[#b94800]">Tabla</span> to the next step—closer to the dream of becoming a franchise and evolving as a company. What started as a way to serve a city is now a mission to serve the nation.”
          </p>
        
          {/* Bottom Gradient Effect */}
          <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-[#d35400] to-[#f7bc4b] rounded-b-xl"></div>
        </blockquote>
        
        </section>
    </div>
  )
}

export default Story