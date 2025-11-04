import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { BsLinkedin, BsTwitterX } from "react-icons/bs"; // Correct import for TwitterX icon
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-100 py-12 px-6 md:px-12 lg:px-24 border-t border-gray-300">
      <div className="max-w-7xl mx-auto">
        {/*
          Updated to a 4-column layout on medium screens (md:grid-cols-4)
          to properly align the map in its own dedicated space.
        */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Logo & About (Full width on mobile, 1/4 on desktop) */}
          <div className="md:col-span-1">
            <Image
              width={160}
              height={62}
              src="/shared/logo-new.svg"
              alt="Tabla Franchise Logo"
              priority
            />
            <p className="mt-6 text-[14px] text-gray-700">
              We cherish the awesome reviews and feedback from guests. Join us as
              a Franchise owner and be a part of our shared celebrations.
            </p>
          </div>

          {/* Column 2: Contact Info (Full width on mobile, 1/4 on desktop) */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact Us</h3>
            <ul className="space-y-2 text-[14px] text-gray-700">
              <li>
                <Link href="mailto:info@tablafranchise.com" className="hover:underline">
                  info@tablafranchise.com
                </Link>
              </li>
              <li>
                <Link href="mailto:sales@tablafranchise.com" className="hover:underline">
                  sales@tablafranchise.com
                </Link>
              </li>
              <li>
                <Link href="tel:+16896989212" className="hover:underline">
                  +1 (689) 698-9212
                </Link>
              </li>
              <li>5829 Grand National Dr, Suite F, Orlando, FL 32819, United States</li>
            </ul>
          </div>

          {/* Column 3: Social Media (Full width on mobile, 1/4 on desktop) */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <Link
                href="https://www.instagram.com/tablacuisine/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Tablacuisine on Instagram (opens in a new window)"
                className="text-pink-500 hover:text-pink-600"
              >
                <FaInstagram size={24} />
              </Link>
              <Link
                href="https://www.facebook.com/Tablacuisine"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Tablacuisine on Facebook (opens in a new window)"
                className="text-blue-600 hover:text-blue-700"
              >
                <FaFacebook size={24} />
              </Link>
              <Link
                href="https://x.com/tablacuisine"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Tablacuisine on Twitter (opens in a new window)"
                className="text-black hover:text-black"
              >
                <BsTwitterX size={24} />
              </Link>
                <Link
                href="https://www.linkedin.com/company/tabla-franchise"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Tablacuisine on Twitter (opens in a new window)"
                className="text-blue-600 hover:text-blue"
              >
                <BsLinkedin size={24} />
              </Link>
              <Link
                href="https://www.youtube.com/@Tablacuisine"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Tablacuisine on YouTube (opens in a new window)"
                className="text-red-600 hover:text-red-700"
              >
                <FaYoutube size={24} />
              </Link>
            </div>
          </div>

          {/* Column 4: Location Map (Full width on mobile, 1/4 on desktop) */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Location Map</h3>
            {/* The map height is kept low (180px) to balance column heights */}
            <iframe
              // NOTE: Replace this placeholder with the ACTUAL Google Maps embed URL
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.0814750521718!2d-81.45751492450485!3d28.47709287575007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88e77fb31dc59eb9%3A0xdce112e9aa603068!2sTabla%20Franchise%20LLC!5e0!3m2!1sen!2sus!4v1761918337753!5m2!1sen!2sus%22" 
              width="100%"
              height="180" 
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Location"
              className="rounded-lg shadow-md"
            ></iframe>
          </div>
        </div>
        {/* End of 4-Column Grid */}

        {/* Legal Info */}
        <div className="mt-10 text-center text-sm text-gray-600 border-t border-gray-300 pt-6">
          <p>
            © {new Date().getFullYear()} Tabla Franchise |{" "}
            <Link
              href="https://www.tablacuisine.com/terms-and-condition"
              className="hover:underline"
            >
              Terms & Conditions
            </Link>{" "}
            |{" "}
            <Link
              href="https://www.tablacuisine.com/privacy-policy"
              className="hover:underline"
            >
              Privacy Policy
            </Link>
          </p>

          <p className="mt-4">
            We comply with all franchise laws. We are not offering franchises in HI, IN, ND, RI, SD, or WA until we are registered, as required by law.
          </p>
        </div>
      </div>
    </footer>
  );
}