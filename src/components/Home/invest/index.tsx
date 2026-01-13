import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

export interface InvestContent {
  heading: string;
  subheading: string;
  paragraph: string;
  ctaText: string;
  ctaHref: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

const InvestMagazine = ({
  heading,
  subheading,
  paragraph,
  ctaText,
  ctaHref,
  image,
}: InvestContent) => {
  return (
    <section className="bg-[#f8f5f2] py-24 lg:py-32" aria-labelledby="invest-heading">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        
        <div className="relative flex flex-col lg:block">
          
          {/* 1. The Image (Aligned Right) */}
          <div className="lg:w-[60%] lg:ml-auto relative h-[400px] lg:h-[700px] rounded-[2rem] overflow-hidden shadow-xl">
             <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                priority
             />
             {/* Gradient for subtle depth */}
             <div className="absolute inset-0 bg-black/10" />
          </div>

          {/* 2. The Content Box (Overlapping from Left) */}
          {/* On Desktop: absolute position to overlap. On Mobile: stack below naturally. */}
          <div className="relative lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:left-0 lg:w-[45%] z-10 mt-[-50px] lg:mt-0 px-4 lg:px-0">
             
             <div className="bg-white p-10 md:p-14 rounded-[2rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)]">
                <div className="w-12 h-1 bg-red-800 mb-8" />
                
                <h2 id="invest-heading" className="text-2xl lg:text-5xl font-serif text-gray-900 mb-4 leading-tight">
                  {heading}
                </h2>
                <p className="text-lg text-red-800 font-medium  mb-8">
                  {subheading}
                </p>

                <div 
                  className="text-gray-500 text-lg leading-relaxed mb-10"
                  dangerouslySetInnerHTML={{
                    __html: paragraph.replace(
                      'Fast Casual', 
                      '<a href="#" class="text-gray-900 font-semibold underline decoration-red-800 decoration-2 underline-offset-4">Fast Casual</a>'
                    )
                  }}
                />

                <div className="flex items-center justify-between border-t border-gray-100 pt-8">
                    <a
                      href={ctaHref}
                      className="group flex items-center gap-2 text-gray-900 font-bold tracking-widest uppercase hover:text-red-800 transition-colors"
                    >
                      {ctaText}
                      <span className="bg-gray-100 p-2 rounded-full group-hover:bg-red-800 group-hover:text-white transition-all">
                         <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </a>
                    <div className="hidden sm:block text-xs font-mono text-gray-400">
                        EST. 2008
                    </div>
                </div>
             </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default InvestMagazine;