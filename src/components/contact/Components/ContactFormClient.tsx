import Link from "next/link";
import { BsTwitterX } from "react-icons/bs";
import FormClient from "../clientComponent/ClientContactForm";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function ContactForm() {
  return (
    <div className="bg-white min-h-screen py-20 px-4">
      {/* Header Section - More Modern & Clean */}
      <section className="max-w-4xl mx-auto mb-16 text-center">
        <h1 className="text-4xl md:text-6xl font-black text-gray-900 mt-3 mb-6 tracking-tight">
          Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-700 to-red-800">Connect?</span>
        </h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
          Have questions about the Tabla Franchise? Our team is here to help you start your culinary journey.
        </p>
      </section>

      {/* Main Container - Rounded & Soft Shadows */}
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden border border-gray-100 grid grid-cols-1 lg:grid-cols-12">
        
        {/* Left Info Panel - Elegant Dark Theme */}
        <aside className="lg:col-span-5 bg-[#1a1a1a] p-8 md:p-14 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Subtle Background Pattern/Glow */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-red-600/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-6">Contact Details</h2>
            <p className="text-gray-400 mb-10 text-lg">
              Preferred partner for Indian hospitality. Reach out and let's talk business.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-5 group">
                <div className="p-3 bg-white/5 rounded-xl group-hover:bg-red-600 transition-colors duration-300">
                  <Phone size={22} className="text-red-500 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 uppercase tracking-wider font-semibold">Call Us</p>
                  <a href="tel:+16896989212" className="text-xl hover:text-red-400 transition-colors">+1 (689) 698-9212</a>
                </div>
              </div>

              <div className="flex items-start gap-5 group">
                <div className="p-3 bg-white/5 rounded-xl group-hover:bg-red-600 transition-colors duration-300">
                  <Mail size={22} className="text-red-500 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 uppercase tracking-wider font-semibold">Email Us</p>
                  <a href="mailto:info@tablafranchise.com" className="text-xl hover:text-red-400 transition-colors">info@tablafranchise.com</a>
                </div>
              </div>

              <div className="flex items-start gap-5 group">
                <div className="p-3 bg-white/5 rounded-xl group-hover:bg-red-600 transition-colors duration-300">
                  <MapPin size={22} className="text-red-500 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 uppercase tracking-wider font-semibold">Visit Us</p>
                  <p className="text-lg text-gray-200 leading-snug">5829 Grand National Drive, Orlando, FL 32819</p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media & Map area */}
          <div className="mt-16 relative z-10">
             <div className="flex gap-4 mb-8">
                {[
                  { icon: <FaInstagram />, link: "https://www.instagram.com/tablacuisine/" },
                  { icon: <FaFacebook />, link: "https://www.facebook.com/Tablacuisine" },
                  { icon: <BsTwitterX />, link: "https://x.com/tablacuisine" },
                  { icon: <FaYoutube />, link: "https://www.youtube.com/@Tablacuisine" }
                ].map((social, idx) => (
                  <Link 
                    key={idx} 
                    href={social.link} 
                    target="_blank"
                    className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-red-600 hover:-translate-y-1 transition-all duration-300"
                  >
                    <span className="text-xl">{social.icon}</span>
                  </Link>
                ))}
             </div>
             
             {/* Integrated Map View */}
             <div className="rounded-2xl overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-500 shadow-2xl">
                <Image
                  src="/About/map.png"
                  alt="Location Map"
                  width={400}
                  height={200}
                  className="w-full object-cover"
                />
             </div>
          </div>
        </aside>

        {/* Right Form Panel - Clean & Spacious */}
        <section className="lg:col-span-7 p-8 md:p-14 bg-white">
          <div className="max-w-md mx-auto lg:mx-0">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Send us a Message</h3>
            <p className="text-gray-500 mb-10">Typically responds within 24 hours.</p>
            <FormClient />
          </div>
        </section>

      </div>
    </div>
  );
}