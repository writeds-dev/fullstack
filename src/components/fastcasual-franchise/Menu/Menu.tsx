import { Soup, Pizza, Leaf, ArrowRight } from 'lucide-react';
import Image from "next/image";

const menuFeatures = [
  {
    icon: <Soup className="w-6 h-6 text-white" />,
    title: "Build Your Own Bowl",
    desc: "Chicken Tikka and fresh ingredients to customize your perfect meal.",
    tag: "Signature"
  },
  {
    icon: <Leaf className="w-6 h-6 text-white" />,
    title: "Vegan & Gluten-Free",
    desc: "Wholesome dishes like Gajar Halwa, catering to all dietary needs.",
    tag: "Wholesome"
  },
];

const menuFeatures2 = [
  {
    title: "Signature Pizza",
    desc: "A delightful blend of perfectly crisped crust and rich tomato sauce.",
    icon: <Pizza className="w-6 h-6 text-white" />
  },
  {
    title: "Veggie Supreme",
    desc: "Packed with fresh vegetables and delicious toppings for a healthy bite.",
    icon: <Leaf className="w-6 h-6 text-white" />
  },
];

const MenuHighlightSection = () => {
  return (
    <section className="relative py-32 px-6 md:px-12 lg:px-24 bg-[#FCF9F7] overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-50 rounded-full blur-3xl -mr-48 -mt-48 opacity-60"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-50 rounded-full blur-3xl -ml-48 -mb-48 opacity-60"></div>

      <div className="max-w-7xl mx-auto space-y-32">
        
        {/* FIRST BLOCK: The Fusion Story */}
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32">
          
          {/* Left Content */}
          <div className="lg:w-1/2 z-10">
            <span className="text-[#FF6F61] font-bold tracking-[0.3em] uppercase text-sm mb-4 block">Crafted with Passion</span>
            <h2 className="text-2xl md:text-4xl font-black text-gray-900 leading-[1.1] mb-8">
              Explore Our
              <span className="text-red-800"> Vibrant Menu</span>
            </h2>
            <p className="text-gray-600 text-md lg:text-lg leading-relaxed mb-12 max-w-lg">
              Experience Tabla’s rich fusion of traditional Indian flavors and modern culinary creativity. Every dish tells a story of spice and soul.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {menuFeatures.map((feature, i) => (
                <div key={i} className="group p-6 bg-white rounded-[2rem] shadow-sm border border-orange-50 hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
                  <div className="w-12 h-12 bg-[#FF6F61] rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-orange-200 group-hover:rotate-12 transition-transform">
                    {feature.icon}
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-sm text-gray-500 leading-snug">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image (Floating Style) */}
          <div className="lg:w-1/2 relative group">
            <div className="relative w-72 h-72 sm:w-[500px] sm:h-[500px] mx-auto">
              {/* Outer Decorative Rings */}
              <div className="absolute inset-0 border-[20px] border-white rounded-full shadow-2xl z-0"></div>
              <div className="absolute -inset-4 border-2 border-dashed border-[#FF6F61]/20 rounded-full animate-[spin_20s_linear_infinite] z-0"></div>
              
              <Image
                src="/SVG/burger.webp"
                alt="Main Dish"
                fill
                className="object-contain z-10 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-3"
              />
              
              {/* Floating Ingredients */}
              <div className="absolute -top-10 -left-10 w-24 h-24 animate-bounce duration-[3s]">
                <Image src="/shared/2pizza.webp" alt="deco" width={100} height={100} className="object-contain rotate-12" />
              </div>
              <div className="absolute bottom-10 -right-10 w-20 h-20 animate-bounce duration-[4s]">
                <Image src="/SVG/Pasta.png" alt="deco" width={80} height={80} className="object-contain -rotate-12" />
              </div>
            </div>
          </div>
        </div>

        {/* SECOND BLOCK: The Pizza Craft */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16 lg:gap-32">
          
          {/* Left Image Section */}
          <div className="lg:w-1/2 relative">
             <div className="relative w-full aspect-square bg-[#7D0C0C] rounded-[3rem] overflow-hidden group">
                <Image
                  src="/SVG/p-3.png"
                  alt="Pizza"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-10 left-10 text-white">
                    <p className="text-yellow-500 font-black italic tracking-tighter text-4xl">NEW ARRIVAL</p>
                    <p className="font-light tracking-widest">ARTISAN CRUST SERIES</p>
                </div>
             </div>
             {/* Floating Badge */}
             <div className="absolute -top-10 -right-10 w-32 h-32 bg-white rounded-full shadow-2xl flex flex-col items-center justify-center p-4 text-center border-t-4 border-[#FF6F61]">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Freshness</p>
                <p className="text-2xl font-black text-gray-900 leading-none">100%</p>
                <p className="text-[10px] font-bold text-[#FF6F61]">NATURAL</p>
             </div>
          </div>

          {/* Right Content Block */}
          <div className="lg:w-1/2 space-y-8">
            <h2 className="text-2xl md:text-4xl font-black text-[#7D0C0C] tracking-tighter leading-tight">
              A Symphony of 
              <span className="text-gray-900 font-serif"> Perfect Slices</span>
            </h2>
            <p className="text-gray-600 text-md lg:text-lg leading-relaxed border-l-4 border-yellow-500 pl-6 py-2">
               Experience Tabla’s fusion of fast casual dining and gourmet flavors. Our pizzas are crafted with the finest ingredients for an innovative taste.
            </p>

            <div className="space-y-4">
              {menuFeatures2.map((feature, i) => (
                <div key={i} className="flex items-center gap-6 p-4 bg-white/50 backdrop-blur-sm rounded-2xl border border-white hover:bg-white hover:shadow-lg transition-all">
                  <div className="flex-shrink-0 w-14 h-14 bg-gray-900 rounded-xl flex items-center justify-center text-white">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">{feature.title}</h4>
                    <p className="text-sm text-gray-500">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MenuHighlightSection;