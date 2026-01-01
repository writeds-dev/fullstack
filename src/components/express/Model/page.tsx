import React from 'react';
import { Wallet, Store, TrendingUp } from 'lucide-react';
// NEW: Import motion from framer-motion for animation
import { motion } from 'framer-motion';

const TablaExpressTimeline = () => {
  // Define the SVG path string here so we can use it for both the visual line and the animation path
  const pathDefinition = "M50,150 C250,150 350,250 500,250 C650,250 750,100 950,100";

  const steps = [
    {
      id: '01',
      icon: <Wallet className="w-6 h-6 text-red-800" />,
      title: 'Low CapEx Entry',
      description: 'Start your journey with just ~$185k. Optimized for quick setup and faster break-even.',
      position: 'left-0 top-24',
    },
    {
      id: '02',
      icon: <Store className="w-6 h-6 text-red-800" />,
      title: 'Compact Footprint',
      description: 'Requires only 800-1200 sqft. Perfect design for food courts, kiosks, and busy streets.',
      position: 'left-1/3 top-48',
    },
    {
      id: '03',
      icon: <TrendingUp className="w-6 h-6 text-red-800" />,
      title: 'High ROI Model',
      description: 'Simplified menu and high-speed service designed for high volume sales and returns.',
      position: 'right-0 top-12',
    },
  ];

  return (
    <section className="bg-white py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-24">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 max-w-md leading-tight">
            The <span className="text-red-800">Express</span> Model Advantage
          </h2>
          <p className="text-gray-600 max-w-xl mt-6 md:mt-0">
            Join the revolution of modern Indian cuisine. Our Express model offers 
            a streamlined, high-profit franchise opportunity designed for efficiency and speed.
          </p>
        </div>

        {/* Timeline Section (Desktop Only) */}
        <div className="relative h-96 hidden md:block">
          {/* Curved Dashed Line SVG */}
          <svg
            className="absolute top-0 left-0 w-full h-full pointer-events-none z-0"
            viewBox="0 0 1000 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d={pathDefinition} // Used the constant variable here
              stroke="#ea580c" 
              strokeWidth="2"
              strokeDasharray="8 8"
              strokeLinecap="round"
            />
          </svg>

          {/* NEW: Jumping Ball Animation */}
          {/* We use offset-path CSS property animated by Framer Motion */}
          <motion.div
            className="absolute top-0 left-0 z-20"
            style={{ 
              // This tells the element to follow the SVG path path
              offsetPath: `path('${pathDefinition}')`,
              // Center the ball on the path anchor point
              offsetAnchor: 'center center' 
            }}
            // Animate the distance along the path from 0% to 100%
            animate={{ offsetDistance: ["0%", "100%"] }}
            transition={{
              duration: 6, // Defines how long one full jump takes
              ease: "easeInOut", // Smooth start and end
              repeat: Infinity, // Loop forever
              repeatType: "loop",
              repeatDelay: 0.5 // Wait half a second before restarting
            }}
          >
            {/* The Ball itself looks better with a slight glow effect */}
            <div className="w-6 h-6 bg-red-700 rounded-full shadow-[0_0_15px_rgba(220,38,38,0.6)] border-2 border-white"></div>
          </motion.div>
          {/* End Animation */}


          {/* Steps */}
          {steps.map((step) => (
            <div key={step.id} className={`absolute ${step.position} flex items-start`}>
              <div className="relative flex flex-col items-center">
                {/* Icon - Added z-10 to keep it above the path but below the ball if needed */}
                <div className="w-14 h-14 bg-white border-2 border-orange-600 rounded-full flex items-center justify-center z-10 shadow-lg shadow-orange-100">
                  {step.icon}
                </div>
                
                {/* Large Number Background */}
                <span className="absolute -top-8 left-10 text-9xl font-bold text-gray-100 select-none z-0">
                  {step.id}
                </span>

                {/* Content */}
                <div className="ml-20 mt-4 w-64">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View Fallback (Stacked) - No animation here as it's vertical */}
        <div className="md:hidden space-y-12">
           {steps.map((step) => (
             <div key={step.id} className="relative pl-8 border-l-2 border-dashed border-orange-200">
                <div className="absolute -left-3 top-0 bg-white p-1">
                   <div className="w-4 h-4 rounded-full bg-red-800"></div>
                </div>
                <div className="flex items-center gap-4 mb-3">
                   <div className="p-2 bg-orange-50 rounded-lg border border-orange-100">
                      {step.icon}
                   </div>
                   <span className="text-4xl font-bold text-gray-200">{step.id}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
             </div>
           ))}
        </div>

      </div>
    </section>
  );
};

export default TablaExpressTimeline;