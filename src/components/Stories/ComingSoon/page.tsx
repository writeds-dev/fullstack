import React from "react";
import {  Clock } from "lucide-react"; 
const StatsSection = () => {
  const locations = [
    { number: "1", name: "Colony, Texas" },
    { number: "2", name: "Grapevine, Texas" },
    { number: "3", name: "Clermont, FL" },
    { number: "4", name: "Minneapolis, MN" },
  ];

  return (
    <div className="bg-white py-16 px-8">
      <div className="max-w-7xl  mx-auto text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-6 flex justify-center items-center space-x-4">
        
          <span>COMING SOON</span>
          <Clock className="text-gray-600 text-3xl" /> 
        </h1>
        <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
          We&apose;s excited to announce that we&apos;s expanding our reach! A new location is opening soon to serve even more customers with our top-notch services. Stay tuned for updates on our grand opening!
        </p>

        <div className="relative grid grid-cols-1  sm:grid-cols-2 md:grid-cols-4 gap-12">
          {locations.map((location, index) => (
            <React.Fragment key={index}>
              {/* Card */}
              <div className="flex flex-col items-center py-10 mt-10   bg-white py-8 px-6  shadow-xl transition transform hover:scale-105 hover:shadow-2xl duration-300 relative">
                <div className="absolute top-0 left-0 text-9xl font-bold text-black ml-2 transform -translate-x-12 -translate-y-12 -z-10 opacity-60">
                  {location.number}
                </div>
                <span className="text-2xl font-semibold text-green-900">{location.name}</span>
              </div>

              {/* Dotted Arrow */}
              {index < locations.length - 1 && (
                <div className={`absolute ${index === 0 ? 'left-1/4' : index === 1 ? 'left-2/4' : 'right-1/4'} top-12 w-1/2`}>
                  <svg
                    aria-hidden="true"
                    className="w-full h-4 animate-pulse"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0 2 L8 2 M8 2 L4 0 M8 2 L4 4"
                      stroke="gray"
                      strokeLinecap="round"
                      strokeDasharray="4"
                    />
                  </svg>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
