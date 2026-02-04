"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [franchiseOpen, setFranchiseOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  
  const isTestimonialsPage = pathname === "/our-franchisee-testimonials";

  const handleLinkClick = () => {
    setMenuOpen(false);
    setFranchiseOpen(false);
    setAboutOpen(false);
  };

  return (
    <header className="header-area tracking-wide z-50 md:absolute relative top-0 inset-x-0 max-w-6xl mx-auto bg-white shadow-md font-sans">
      <div className={`flex flex-wrap items-center gap-4 px-4 py-3 relative header-inner ${isTestimonialsPage ? 'justify-center' : 'justify-between lg:justify-center'}`}>
        
        {/* --- LOGO SECTION --- */}
        {!isTestimonialsPage && (
          <Link className="cursor-pointer lg:hidden" href="/">
            <Image
              width={150}
              height={62}
              src="/About/logo.png"
              alt="Logo"
              priority
            />
          </Link>
        )}

        {isTestimonialsPage && (
          /* Locked Logo: Click restricted using pointer-events-none and cursor-default */
          <div className="cursor-default pointer-events-none block w-[120px] md:w-[140px]">
            <Image
              src="/shared/logo-new.svg"
              alt="Logo"
              width={140}
              height={60}
              className="h-auto w-full"
              priority
            />
          </div>
        )}

        {/* --- NAVIGATION SECTION --- */}
        {!isTestimonialsPage && (
          <>
            {/* Hamburger Button */}
            <button
              className="lg:hidden ml-auto text-gray-900 p-2 rounded-md focus:outline-none"
              aria-label="Toggle menu"
              onClick={() => setMenuOpen(!menuOpen)}
              type="button"
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

            {/* Desktop Menu */}
            <div id="collapseMenu" className="w-full lg:block max-lg:hidden z-50">
              <div className="lg:flex justify-center items-center">
                {/* Left Desktop Nav */}
                <ul className="lg:flex lg:gap-x-6 relative items-center">
                  <li>
                    <Link href="/franchise-investment" className="header-text text-sm lg:text-[16px] nav-link relative group text-black py-2 block" onClick={handleLinkClick}>
                      Investments
                      <span className="absolute left-0 bottom-0 w-0 group-hover:w-full h-[2px] bg-[#7D0C0C] transition-all duration-300" />
                    </Link>
                  </li>
                  <li className="relative group">
                    <button className="flex items-center text-sm lg:text-[16px] nav-link header-text gap-1 text-black py-2 block">
                      Franchise Model
                      <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                      <span className="absolute left-0 bottom-0 w-0 group-hover:w-full h-[2px] bg-[#7D0C0C] transition-all duration-300" />
                    </button>
                    <ul className="absolute left-1/2 top-full mt-2 -translate-x-1/2 z-50 w-48 bg-white rounded-xl shadow-lg ring-1 ring-black/10 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transform scale-95 group-hover:scale-100 transition-all duration-200 origin-top">
                      <li><Link href="/franchiese-model/fine-dining-franchise" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" onClick={handleLinkClick}>Fine Dine</Link></li>
                      <li><Link href="/franchiese-model/fast-casual-franchise" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" onClick={handleLinkClick}>Fast Casual</Link></li>
                      <li><Link href="/franchiese-model/express" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" onClick={handleLinkClick}>Express</Link></li>
                    </ul>
                  </li>
                  <li>
                    <Link href="/blogs" className="header-text text-sm lg:text-[16px] text-black py-2 block" onClick={handleLinkClick}>Blog</Link>
                  </li>
                </ul>

                {/* Desktop Center Logo */}
                <Link href="/" className="cursor-pointer mx-12 block w-[120px]">
                  <Image src="/shared/logo-new.svg" alt="Logo" width={120} height={50} className="h-auto w-full" priority />
                </Link>

                {/* Right Desktop Nav */}
                <ul className="lg:flex lg:gap-x-6 items-center">
                  <li className="relative group">
                    <button className="flex items-center text-sm lg:text-[16px] nav-link header-text gap-1 text-black py-2 block">
                      About
                      <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                    </button>
                    <ul className="absolute left-1/2 top-full mt-2 -translate-x-1/2 z-50 w-48 bg-white rounded-xl shadow-lg ring-1 ring-black/10 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transform scale-95 group-hover:scale-100 transition-all duration-200 origin-top">
                      <li><Link href="/about" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" onClick={handleLinkClick}>About Tabla</Link></li>
                      <li><Link href="/about/Mission" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" onClick={handleLinkClick}>Our Mission</Link></li>
                    </ul>
                  </li>
                  <li><Link href="/why-choose-us" className="header-text text-black text-sm lg:text-[16px] py-2 block" onClick={handleLinkClick}>Why Choose Us</Link></li>
                  <li><Link href="/Stories" className="header-text text-black text-sm lg:text-[16px] py-2 block" onClick={handleLinkClick}>Footprints</Link></li>
                  <li><Link href="/contact" className="header-text text-black text-sm lg:text-[16px] py-2 block" onClick={handleLinkClick}>Contact</Link></li>
                </ul>
              </div>
            </div>
          </>
        )}
      </div>

      {/* --- MOBILE FULL NAV DROPDOWN --- */}
      {!isTestimonialsPage && menuOpen && (
        <nav className="lg:hidden bg-white border-t border-gray-100 shadow-inner px-6 py-6 overflow-y-auto max-h-[80vh]">
          <ul className="flex flex-col space-y-5">
            <li>
              <Link href="/franchise-investment" className="block text-base font-bold text-gray-900" onClick={handleLinkClick}>
                Investments
              </Link>
            </li>
            
            <li>
              <button onClick={() => setFranchiseOpen(!franchiseOpen)} className="flex items-center justify-between w-full text-base font-bold text-gray-900">
                Franchise Model <ChevronDown className={`w-5 h-5 transition-transform ${franchiseOpen ? "rotate-180" : ""}`} />
              </button>
              {franchiseOpen && (
                <ul className="pl-4 mt-3 space-y-3 border-l-2 border-red-50 text-sm font-medium text-gray-600">
                  <li><Link href="/franchiese-model/fine-dining-franchise" onClick={handleLinkClick} className="block py-1">Fine Dine</Link></li>
                  <li><Link href="/franchiese-model/fast-casual-franchise" onClick={handleLinkClick} className="block py-1">Fast Casual</Link></li>
                  <li><Link href="/franchiese-model/express" onClick={handleLinkClick} className="block py-1">Express</Link></li>
                </ul>
              )}
            </li>

            <li>
              <Link href="/blogs" className="block text-base font-bold text-gray-900" onClick={handleLinkClick}>
                Blog
              </Link>
            </li>

            <li>
              <button onClick={() => setAboutOpen(!aboutOpen)} className="flex items-center justify-between w-full text-base font-bold text-gray-900">
                About <ChevronDown className={`w-5 h-5 transition-transform ${aboutOpen ? "rotate-180" : ""}`} />
              </button>
              {aboutOpen && (
                <ul className="pl-4 mt-3 space-y-3 border-l-2 border-red-50 text-sm font-medium text-gray-600">
                  <li><Link href="/about" onClick={handleLinkClick} className="block py-1">About Tabla</Link></li>
                  <li><Link href="/about/Mission" onClick={handleLinkClick} className="block py-1">Our Mission</Link></li>
                </ul>
              )}
            </li>

            <li><Link href="/why-choose-us" className="block text-base font-bold text-gray-900" onClick={handleLinkClick}>Why Choose Us</Link></li>
            <li><Link href="/Stories" className="block text-base font-bold text-gray-900" onClick={handleLinkClick}>Footprints</Link></li>
            <li><Link href="/contact" className="block text-base font-bold text-gray-900" onClick={handleLinkClick}>Contact</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
}