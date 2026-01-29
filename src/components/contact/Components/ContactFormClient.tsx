import Link from "next/link";
import { BsTwitterX } from "react-icons/bs";
import FormClient from "../clientComponent/ClientContactForm";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { Phone, Mail, MapPin, ArrowRight, Home } from "lucide-react"; // Added 'Home' icon

export default function ContactModern() {

  const galleryImages = [
    "/Insta/1.jpg",
    "/Insta/2.jpg",
    "/Insta/3.jpg",
    "/Insta/4.jpg",
  ];

  // Specific Google Maps Link for Tabla Orlando
  const googleMapsLink = "https://www.google.com/maps/search/?api=1&query=Tabla+Indian+Restaurant+5829+Grand+National+Drive+Orlando+FL";

  return (
    <div className="bg-stone-50 min-h-screen font-sans selection:bg-red-600 selection:text-white">
      
      {/* 1. HERO BANNER */}
      <div className="relative w-full h-[60vh] min-h-[500px] bg-stone-900 flex flex-col items-center justify-center text-center px-4">
        <div className="absolute inset-0 z-0">
          <Image
            src="/Home/orlando.webp"
            alt="Tabla Interior"
            fill
            className="object-cover"
            priority
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-stone-900/90" />
        </div>

        {/* Text Content */}
        <div className="relative z-10 max-w-4xl space-y-6 -mt-10">
          <div className="inline-block px-3 py-1 border border-red-500/50 rounded-full bg-red-900/20 backdrop-blur-sm mb-2">
            <span className="text-white text-xs font-bold tracking-[0.2em] uppercase">Connect With Us</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif text-white tracking-tight drop-shadow-xl">
            Get in <span className="">Touch</span>
          </h1>
          <p className="text-lg md:text-xl text-stone-300 font-light max-w-2xl mx-auto leading-relaxed">
            Whether it's a franchise inquiry, catering request, or just to say hello, we are here to serve you.
          </p>
        </div>
      </div>

      {/* 2. OVERLAPPING MAIN SECTION */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 md:px-8 pb-20 -mt-24">
        <div className="bg-white rounded-3xl shadow-2xl shadow-stone-900/10 overflow-hidden border border-stone-100">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* LEFT: Contact Info */}
            <div className="lg:col-span-5 bg-black text-white p-10 md:p-14 flex flex-col justify-between relative overflow-hidden">
              {/* Decorative Pattern */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>

              <div>
                <h3 className="text-2xl font-serif mb-8">Contact Information</h3>

                <div className="space-y-8">
                  {/* Address */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-red-600 transition-colors duration-300">
                      <MapPin className="w-5 h-5 text-stone-200" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg text-stone-100">Location</h4>
                      <p className="text-stone-400 mt-1 leading-relaxed">
                        5829 Grand National Drive,<br />Orlando, FL 32819
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-red-600 transition-colors duration-300">
                      <Phone className="w-5 h-5 text-stone-200" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg text-stone-100">Call Us</h4>
                      <a href="tel:+16896989212" className="text-stone-400 mt-1 block hover:text-white transition-colors">
                        +1 (689) 698-9212
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-red-600 transition-colors duration-300">
                      <Mail className="w-5 h-5 text-stone-200" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg text-stone-100">Write to Us</h4>
                      <a href="mailto:info@tablafranchise.com" className="text-stone-400 mt-1 block hover:text-white transition-colors">
                        info@tablafranchise.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Socials Bottom */}
              <div className="mt-16">
                <p className="text-stone-400 text-sm mb-4">Follow our journey</p>
                <div className="flex gap-3">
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
                      className="w-10 h-10 flex items-center justify-center rounded-full border border-stone-700 hover:border-red-600 hover:bg-red-600 text-stone-400 hover:text-white transition-all duration-300"
                    >
                      {social.icon}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: Form Section */}
            <div className="lg:col-span-7 p-10 md:p-14 bg-white">
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-serif text-stone-900">Send us a Message</h2>
                <p className="text-stone-500 mt-2">
                  Questions about catering, events, or franchising? We'd love to hear from you.
                </p>
              </div>

              <div className="w-full">
                <FormClient />
              </div>
            </div>

          </div>
        </div>
      </div>
      <div className="w-full h-[500px] relative z-0 group">
        <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.636665074214!2d-81.44855792379555!3d28.46543669051834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88e77e3782b369c3%3A0x6b1cc461623565e3!2sTabla%20Indian%20Restaurant!5e0!3m2!1sen!2sus!4v1709665547432!5m2!1sen!2sus" 
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Tabla Orlando Location"
            className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
        ></iframe>

        {/* --- HOUSE MARKER OVERLAY --- */}
        <a 
          href={googleMapsLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 group/marker cursor-pointer"
        >
          {/* Pulsing ring effect */}
          <div className="absolute inset-0 bg-red-600 rounded-full animate-ping opacity-20"></div>
          
          {/* The Marker Body */}
          <div className="relative bg-red-600 p-4 rounded-full shadow-2xl border-4 border-white transform transition-transform duration-300 group-hover/marker:scale-110 group-hover/marker:-translate-y-2">
            <Home className="text-white w-6 h-6 md:w-8 md:h-8" />
          </div>

          {/* Tooltip Label (Visible on hover) */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white px-4 py-1.5 rounded-full shadow-xl opacity-0 group-hover/marker:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            <span className="text-stone-900 text-sm font-bold flex items-center gap-1">
              View on Maps <ArrowRight size={12} className="text-red-600"/>
            </span>
          </div>
        </a>

      </div>

      {/* 3. GALLERY STRIP */}
      <section className="py-16 border-t border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-red-600 font-bold uppercase tracking-wider text-xs">@TablaCuisine</span>
              <h3 className="text-3xl font-serif text-stone-900 mt-2">Look What's New With Tabla</h3>
            </div>
            <Link href="https://www.instagram.com/tablacuisine/" target="_blank" className="group flex items-center gap-2 text-stone-800 font-medium hover:text-red-600 transition-colors pb-1 border-b border-stone-300 hover:border-red-600">
              View full gallery <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {galleryImages.map((src, index) => (
              <div key={index} className="relative aspect-[4/5] md:aspect-square overflow-hidden rounded-xl group cursor-pointer shadow-md">
                <Image
                  src={src}
                  alt={`Gallery image ${index + 1}`}
                  fill
                  className="object-contain transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                  <FaInstagram className="text-white text-3xl drop-shadow-md" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MAP SECTION (FULL SPREAD) */}
      

    </div>
  );
}