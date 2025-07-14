// components/Home/VideoSection.tsx
import React from 'react';
import Link from 'next/link';
import { VideoContent } from '@/app/special-offer-franchise/page';

interface Props {
  content: VideoContent;
}

const VideoSection: React.FC<Props> = ({ content }) => {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-800 mb-6 leading-tight">
          Discover the <span className="text-[#7A1515]">{content.highlight}</span> Opportunity
        </h2>

        <p className="text-base sm:text-lg lg:text-xl text-gray-700 font-medium mb-10 max-w-3xl mx-auto leading-relaxed tracking-wide">
          {content.description}
        </p>

        <div className="aspect-[16/9] w-full overflow-hidden rounded-xl shadow-xl border border-gray-200 mb-10">
          <iframe
            title="Tabla Franchise Overview"
            src={content.videoUrl}
            className="w-full h-full"
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>

        <Link
          href={content.ctaHref}
          className="inline-block bg-red-800 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-full shadow-md transition-all duration-300"
        >
          {content.ctaText}
        </Link>
      </div>
    </section>
  );
};

export default VideoSection;
