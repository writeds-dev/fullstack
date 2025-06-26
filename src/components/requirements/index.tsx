'use client';

import Image from 'next/image';
import { CheckCircle } from 'lucide-react';

export default function SummitIntro() {
  return (
    <section className="py-16 px-4 sm:px-8 md:px-20 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Image Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="row-span-2 h-full">
            <Image
              src="/SVG/r-3.jpg"
              alt="Speaker"
              width={400}
              height={500}
              className="rounded-xl border shadow-md object-cover w-full h-full"
            />
          </div>
          <Image
            src="/SVG/r-1.webp"
            alt="Audience 1"
            width={200}
            height={200}
            className="rounded-xl border shadow-md object-cover w-full h-full"
          />
          <Image
            src="/SVG/r-2.webp"
            alt="Audience 2"
            width={200}
            height={200}
            className="rounded-xl border shadow-md object-cover w-full h-full"
          />
        </div>

        {/* Right Content */}
        <div className="space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
            FINANCIAL REQUIREMENTS
          </h2>

          <ul className="text-gray-700 text-base leading-relaxed space-y-4">
            {[
              {
                title: 'Startup Investment',
                detail:
                  ' $185K to $400K for Fast Casual, $324K to $629K for Fine Dining',
              },
              {
                title: 'Initial Franchise Fee',
                detail: '$36K for Fast Casual, $45K for Fine Dining',
              },
              {
                title: 'Brand Development Fund',
                detail: 'Contributing 2% of Gross Sales',
              },
              {
                title: 'Ongoing Royalty',
                detail:
                  '6% of Gross Sales for continued support and training',
              },
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                <div>
                  <strong>{item.title}:</strong> <br />
                  {item.detail}
                </div>
              </li>
            ))}
          </ul>

          <div className="pt-4">
            <a
              href="#home-form"
              className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-lg shadow transition duration-300"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
