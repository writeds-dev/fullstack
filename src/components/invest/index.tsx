import "./index.scss";
import Image from "next/image";


export default function Invest() {
  return (
    <div className="invest relative py-12 bg-green-900 overflow-hidden">
     
      <Image
        width={250}
        height={250}
        src="/shared/onion.webp"
        alt="Decorative onion"
        className="onion-img absolute top-4 left-4 opacity-50 pointer-events-none select-none"
      />

      <div className="max-w-6xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Section */}
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Are you ready to{" "}
            <span className="text-orange-600">invest?</span>
          </h2>
          <h3 className="text-lg md:text-xl font-normal text-white max-w-lg leading-relaxed">
            Tabla is recognised as a premium restaurant brand in Central Florida area. Now we offer this opportunity to franchise owners in new markets. We offer fresh, flavorful and authentic Indian Fusion Cuisine to guests with two ownership models for franchise owners: Full Service Fine Dining & Fast Casual with a limited menu.
          </h3>
          <a
            href="#apply-now"
            className="inline-block bg-orange-600 text-white px-8 py-3 rounded-lg text-lg font-semibold shadow-md hover:bg-orange-700 transition"
          >
            Get Started Today
          </a>
        </div>

        {/* Right Section */}
        <div className="relative rounded-xl overflow-hidden   max-w-md mx-auto md:mx-0">
          <Image
  width={800}
  height={700}
  src="/Contact/new.webp"
  alt="Invest"
  className="object-cover w-full h-full"
  priority
/>

        </div>
      </div>
    </div>
  );
}
