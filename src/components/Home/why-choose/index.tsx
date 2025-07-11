import Link from "next/link";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import './index.scss';

const images = [
  { src: "/Home/fortworth.webp"},
  { src: "/Home/Laknona.webp" },
  { src: "/Home/orlando.webp"},
  { src: "/Home/ovideo.webp"},
  { src: "/Home/Schamburg.webp"},
];

const extendedImages = [...images, images[0]];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto text-center">
        <span className="text-sm sm:text-base font-semibold text-gray-600 uppercase tracking-wider">
          Why Choose Us?
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mt-4 leading-tight">
          <span className="text-red-700">Tabla — Your Indian Restaurant</span>
          <span className="block">Franchise Partner in the U.S.</span>
        </h2>

        {/* Grid Layout */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          
          {/* Image Slider with Caption Below */}
          <div className="relative w-full h-auto overflow-hidden rounded-xl shadow-lg">
            <div className="image-slider space-y-10">
              {extendedImages.map((item, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="relative w-full h-[500px] rounded-xl overflow-hidden shadow-md">
                    <Image
                      src={item.src}
                      alt={`Tabla Slide ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>
                
              ))}
              
            </div>
            
          </div>

          {/* Content Section */}
          <div className="space-y-8 text-left">
            {/* Franchise Intro */}
            <div>
              <div className="mb-6">
                <h3 className="text-3xl font-extrabold text-gray-900 tracking-tight relative inline-block">
                  Why Franchise with Tabla?
                  <span className="block h-1 w-20 bg-red-900 rounded-full mt-2"></span>
                </h3>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                Partnering with Tabla Restaurant Franchise means more than just business — it&apos;s a step into
                a legacy of modern Indian fine dining excellence. With proven systems, ongoing support, and
                a beloved menu, you&apos;re investing in more than a brand — you&apos;re joining a family of growth,
                flavor, and success.
              </p>
            </div>

            {/* Benefits List */}
            <div>
              <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                Key Benefits
              </h4>
              <ul className="space-y-5">
                {[
                  {
                    title: "Strong Marketing & Tech Support",
                    description:
                      "From digital marketing to reservation tech — we've got you covered.",
                  },
                  {
                    title: "Proven Success Across the U.S.",
                    description:
                      "A fast-growing Indian brand with locations thriving nationwide.",
                  },
                  {
                    title: "Franchise Support You Can Count On",
                    description:
                      "We guide you from setup to growth with ongoing mentorship.",
                  },
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="pt-1 text-orange-600">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xl font-semibold text-gray-900">{item.title}</p>
                      <p className="text-lg text-gray-600 mt-1">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <Link
                href="#home-form"
                className="inline-block bg-orange-600 hover:bg-orange-700 text-white text-base font-semibold px-6 py-3 rounded-full shadow-md transition-all duration-300"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
