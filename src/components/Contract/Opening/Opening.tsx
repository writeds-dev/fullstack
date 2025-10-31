'use client';

import React from 'react';
import Image from 'next/image';

const ImageDisplay: React.FC = () => {
  const imageUrl = '/NewPage/Soon.jpg'; 
  const altText = 'tabla franchise'; 

  return (
    <div className="flex flex-col items-center  justify-center ">
     <div className="text-center mb-2 mt-2 mx-auto">
      <div className="bg-red-800 border-2 border-red-900 shadow-2xl p-6  transform hover:scale-[1.02] transition-all duration-300">
        
        {/* Main Heading: White, Bold, Attention-Grabbing */}
        <h1 className="text-2xl md:text-3xl lg:text-2xl font-extrabold text-white tracking-wide uppercase">
          Tabla is Expanding! 
        </h1>
        
        {/* Subtitle/CTA: Clear, Readable */}
        <p className="mt-2 text-lg md:text-xl lg:text-md">
          Get ready for an exciting new chapter. Stay tuned!
        </p>

        {/* --- Location Specific Detail --- */}
        <div className="mt-4 pt-3 border-t border-red-400/50">
          <p className="text-md md:text-md lg:text-xl  text-yellow-300 font-mono tracking-wider">
           Coming In
          </p>
          <p className="text-xl md:text-2xl lg:text-lg  text-white mt-1">
           ✔ Eden Prairie , MN <br /> 1-Nov-2025
            <br />

<hr className='mt-2 mb-2' />
✔ CLERMONT , FL <br /> 9-NOV-2025 
          </p>
        </div>
        {/* ---------------------------------- */}

      </div>
    </div>
      
      <div className="w-full max-w-2xl">
        <Image
          src={imageUrl}
          width={600}
          height={500}
          alt={altText}
          className="w-full h-auto object-cover transform transition duration-300 hover:scale-105"
        />
      </div>
      </div>
  );
};

export default ImageDisplay;
