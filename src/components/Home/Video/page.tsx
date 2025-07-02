import React from 'react';

const VideoSection = () => {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-800 mb-6 leading-tight">
          Discover the <span className="text-[#7A1515]">Tabla Franchise</span> Opportunity
        </h2>

        <p className="text-base sm:text-lg lg:text-xl text-gray-700 font-medium mb-10 max-w-3xl mx-auto leading-relaxed tracking-wide">
          Watch our short video to learn how <span className="text-red-600 font-semibold">Tabla</span> is redefining Indian dining across the U.S. — and how <span className="text-red-600 font-semibold">you</span> can be part of this exciting journey.
        </p>

        {/* Video Embed */}
        <div className="aspect-[16/9] w-full overflow-hidden rounded-xl shadow-xl border border-gray-200">
          <iframe
            title="Tabla Franchise Overview"
            src="https://player.vimeo.com/video/951267091?h=a3aa651a1a"
            className="w-full h-full"
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
