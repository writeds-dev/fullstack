import React from 'react';
import {
  Search,
  Calendar,
  Settings,
  MapPin,
  Home,
  Users,
  Wallet,
  Target,
} from 'lucide-react';

const cards = [
  {
    id: 1,
    title: 'Guest Friendliness',
    Icon: Search,
    desc: 'We prioritize our guests in our every action and decision.',
    color: 'text-red-500',
    bgColor: 'bg-red-100',
  },
  {
    id: 2,
    title: 'Hospitality',
    Icon: Calendar,
    desc: 'We aim to welcome everyone with warmth, care, and respect.',
    color: 'text-purple-500',
    bgColor: 'bg-purple-100',
  },
  {
    id: 3,
    title: 'Integrity',
    Icon: Settings,
    desc: 'We uphold ethical standards in all our operations.',
    color: 'text-orange-500',
    bgColor: 'bg-orange-100',
  },
  {
    id: 4,
    title: 'Creative',
    Icon: MapPin,
    desc: 'Our talented kitchen staff strive to innovate and bring new flavors to the table.',
    color: 'text-teal-500',
    bgColor: 'bg-teal-100',
  },
  {
    id: 5,
    title: 'Committed',
    Icon: Home,
    desc: 'We are committed to our mission, our guests, and our team.',
    color: 'text-sky-500',
    bgColor: 'bg-sky-100',
  },
  {
    id: 6,
    title: 'Teamwork',
    Icon: Users,
    desc: 'Our team exhibits collaborative culture to achieve excellence together.',
    color: 'text-blue-700',
    bgColor: 'bg-blue-100',
  },
  {
    id: 7,
    title: 'Authenticity',
    Icon: Wallet,
    desc: 'We are always true to our roots and traditions.',
    color: 'text-green-500',
    bgColor: 'bg-green-100',
  },
  {
    id: 8,
    title: 'Eco Friendliness',
    Icon: Target,
    desc: 'We commit to environmental sustainability through eco-friendly practices.',
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-100',
  },
];

const Values = () => {
  return (
    <section className="relative bg-gradient-to-b from-white via-[#fff8f2] to-white py-24 px-6 sm:px-10 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-[#7D0C0C] mb-6" id="core-values">
          Our Core Values
        </h2>
        <div className="w-24 h-1 mx-auto bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-full mb-12" />

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          role="list"
          aria-labelledby="core-values"
          aria-describedby="core-values-desc"
        >
          {cards.map(({ id, title, Icon, desc, color, bgColor }) => (
            <div
              key={id}
              role="listitem"
              aria-labelledby={`card-title-${id}`}
              aria-describedby={`card-desc-${id}`}
              className="relative bg-white rounded-2xl shadow-lg p-6 text-left border border-gray-100 
                         hover:shadow-xl transition-all duration-300 group 
                         focus-within:outline-4 focus-within:outline-offset-4 focus-within:outline-[#7D0C0C]"
              tabIndex={0} // Make the entire card focusable
              aria-label={`Card for ${title} core value`} // Descriptive label for screen readers
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 mb-4 flex items-center justify-center rounded-full ${bgColor} ${color} shadow-md`}
                aria-hidden="true" // The icon is purely decorative
              >
                <Icon className="w-7 h-7" />
              </div>

              {/* Title */}
              <h3
                id={`card-title-${id}`}
                className="text-2xl font-extrabold text-gray-900 mb-2 tracking-tight relative 
                           transition-all duration-300 group-hover:text-[#7D0C0C] group-hover:tracking-wider"
              >
                {title}
                <span
                  className="block w-10 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mt-2"
                  aria-hidden="true"
                />
              </h3>

              {/* Description */}
              <p
                id={`card-desc-${id}`}
                className="text-base text-gray-700 leading-relaxed tracking-wide font-medium 
                           transition-colors duration-300 group-hover:text-[#7D0C0C] "
              >
                {desc}
              </p>

              {/* Hover Bar */}
              <div className="absolute bottom-0 left-6 w-0 h-1 bg-gradient-to-r from-yellow-400 to-red-400 rounded-full transition-all duration-500 group-hover:w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;
