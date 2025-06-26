import React from 'react';
import Image from 'next/image';

const stats = [
  { value: 'Startup Investment', description: '$185K to $400K for Fast Casual $324K to $629K for Fine Dining' },
  { value: 'Initial Franchise Fee', description: '$36K for Fast Casual $45K for Fine Dining' },
  { value: 'Brand Development Fund', description: 'Contributing 2% of Gross Sales' },
  { value: 'Ongoing Royalty', description: 'Payment of 6% of the Gross Sales for continued support and training' },
];

const AchievementsSection: React.FC = () => {
  return (
    <section className="relative bg-[#033230] text-white py-20 px-4 sm:px-8 lg:px-16 overflow-hidden">
      {/* Background Icon (Right Corner) */}
      <div className="absolute right-10 bottom-10 opacity-50 hidden lg:block">
        <Image
          src="/SVG/invest-1.png"
          alt="Insurance Icon"
          width={150}
          height={150}
        />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
        {/* Left Title */}
        <div className="lg:w-1/3">
          <h2 className="text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-tight">
            Financial<br />
            Requirements
          </h2>
        </div>

        {/* Center Stats + Image */}
        <div className="lg:w-2/3 flex flex-col xl:flex-row gap-8 items-start">
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-[#042f2b] p-6 rounded-md shadow-lg border border-[#0c4943]"
              >
                <h3 className="text-xl font-semibold">{stat.value}</h3>
                <p className="text-sm text-gray-300 mt-1">{stat.description}</p>
              </div>
            ))}
          </div>

          {/* Image on Right */}
          <div className="w-full xl:w-[280px] flex justify-center">
            <Image
              src="/About/invest.webp"
              alt="Investment Overview"
              className="rounded-lg shadow-xl max-w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
