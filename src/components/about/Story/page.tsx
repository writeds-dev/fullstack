import React from "react";
import { Play, MoveRight } from "lucide-react";

const Story = () => {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-6 border-b border-gray-100 pb-12">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-gray-900 leading-[0.85]">
              The <span className="font-serif  text-red-800 lowercase tracking-normal">Story</span> <br />
              <span className="text-gray-800 mt-2">of Tabla.</span>
            </h2>
          </div>
          <div className="max-w-xs">
            <p className="text-gray-500 font-medium text-sm tracking-widest uppercase leading-loose">
              From a family dream in Orlando to a nationwide culinary mission.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: Cinematic Video Panel (7 Cols) */}
          <div className="lg:col-span-7 relative group">
            {/* Minimalist Image behind video for depth */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-red-50 rounded-full -z-10 group-hover:scale-110 transition-transform duration-700"></div>
            
            <div className="relative aspect-video w-full rounded-sm overflow-hidden shadow-[20px_20px_0px_0px_rgba(153,27,27,0.05)] border border-gray-100 bg-black">
              <iframe
                className="w-full h-full object-cover"
                src="https://tabla-static.s3.us-east-2.amazonaws.com/franchise_video_Updated_hpvxea.mp4"
                title="Tabla Legacy Video"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </div>
          </div>

          {/* RIGHT: Sophisticated Content (5 Cols) */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-6">
              <p className="text-2xl text-gray-900 font-light leading-snug">
                "What started as a way to serve a city is now a mission to <span className="text-red-800 font-serif italic">serve the nation.</span>"
              </p>
              <div className="h-1 w-12 bg-red-800"></div>
            </div>

            <div className="space-y-8">
              <p className="text-gray-500 leading-relaxed text-lg">
                We started Tabla in 2008 with a simple vision: authentic, high-quality Indian food. 
                What began as a local restaurant quickly became a community favorite, evolving with every memory shared over our tables.
              </p>

              {/* Founder Quote Card - Very Clean */}
              <div className="bg-gray-50 p-8 border-l-2 border-red-800">
                <p className="text-gray-700  text-lg mb-6">
                  &quot;We added a ballroom to allow guests a space to meet, celebrate, and create memories.&quot;
                </p>
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-red-800 flex items-center justify-center text-white font-bold text-xs uppercase">AJ</div>
                   <div>
                     <p className="text-sm font-bold text-gray-900 uppercase tracking-widest">Anshu Jain</p>
                     <p className="text-xs text-red-800 font-semibold">Founder & CEO</p>
                   </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Story;