
"use client"
import React from 'react'
import { useEffect, useState } from 'react';

const headings = [
  { title: 'Own Your Future', subtitle: 'Become a Tabla Franchisee Today' },
  { title: 'Serve Excellence', subtitle: 'Join the Tabla Legacy' },
  { title: 'A Taste of Success', subtitle: 'Launch Your Tabla Franchise' },
  { title: 'Craft Your Legacy', subtitle: 'Partner with Tabla Today' },
  { title: 'Elevate Dining', subtitle: 'Embark on Your Tabla Journey' },
  { title: 'Lead the Table', subtitle: 'Franchise with Tabla' },
];
const InvestmentTags = () => {
     const [index, setIndex] = useState(0);
    useEffect(() => {
    const iv = setInterval(() => {
      setIndex(i => (i + 1) % headings.length);
    }, 5000);
    return () => clearInterval(iv);
  }, []);
  return (
    <div>

    <div className="relative hidden sm:flex justify-center w-full">
  <div
    className="bg-white border border-gray-200 rounded-xl shadow-md p-6 sm:p-8 w-full max-w-sm md:absolute md:-bottom-12 md:left-1/2 md:-translate-x-1/2 transition duration-300 ease-in-out hover:shadow-lg"
    role="complementary"
  >
    <h4 className="text-lg sm:text-xl font-semibold text-gray-800 text-center mb-2">
      {headings[index].title}
    </h4>
    <hr className="w-12 border-t-2 border-yellow-400 mx-auto mb-4" />
    <p className="text-gray-600 text-sm sm:text-base text-center leading-relaxed">
      {headings[index].subtitle}
    </p>
  </div>
</div>
    </div>
  )
}

export default InvestmentTags