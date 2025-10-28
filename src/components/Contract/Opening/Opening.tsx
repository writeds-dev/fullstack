'use client';

import React from 'react';
import Image from 'next/image';

const ImageDisplay: React.FC = () => {
  const imageUrl = '/NewPage/Soon.jpg'; 
  const altText = 'tabla franchise'; 

  return (
    <div className="flex flex-col items-center  justify-center mt-5 ">
      <div className="text-center mb-6 border bg-white border-black p-4">
        <h1 className="text-lg font-semibold text-gray-900 tracking-tight">
          Tabla is Coming to a New Location
        </h1>
        <p className="mt-1 text-lg text-gray-600 font-mono">
          Get ready for an exciting new chapter. Stay tuned!
        </p>
      </div>
      
      <div className="w-full max-w-2xl">
        <Image
          src={imageUrl}
          alt={altText}
          className="w-full h-auto object-cover transform transition duration-300 hover:scale-105"
        />
      </div>
      </div>
  );
};

export default ImageDisplay;
