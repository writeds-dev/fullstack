import "./index.scss";
import Image from "next/image";

export default function Founders() {
  return (
    <>
      <section
        id="founders"
        className="founders bg-gray-50 py-16"
        aria-labelledby="founders-heading"
        role="region"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-20">
          <h2
            id="founders-heading"
            className="text-4xl font-extrabold text-gray-900 mb-8 relative inline-block tracking-wide"
          >
            Meet Our Founders
            <span
              className="block w-32 h-1 rounded-full mt-4
               bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-500
               shadow-md"
              aria-hidden="true"
            />
          </h2>

          {/* Founder 1 */}
          <article
            aria-labelledby="founder-anshu-name"
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            {/* Image with overlay */}
            <figure className="relative rounded-lg overflow-hidden shadow-lg">
              <Image
                width={600}
                height={600}
                src="/shared/AnshuJain.jpg"
                alt="Portrait of Anshu Jain"
                className="object-cover w-full h-full"
                priority
              />
              <figcaption
                className="
                  absolute bottom-0 left-0 w-full
                  bg-gradient-to-t from-black/90 via-black/60 to-transparent
                  backdrop-blur-sm
                  px-8 py-6
                  rounded-b-lg
                  "
              >
                <h3
                  id="founder-anshu-name"
                  className="text-white text-3xl font-semibold"
                >
                  Anshu Jain
                </h3>
                <p className="text-gray-300 uppercase text-sm tracking-wider mt-1">
                  CEO &amp; Founder
                </p>
              </figcaption>
            </figure>

            {/* Text Content */}
            <div>
              <div className="text-gray-800 max-w-xl mx-auto">
                <p className="mb-6 text-lg leading-relaxed tracking-wide">
                  Anshu Jain, who graduated from Ohio State University&apos;s esteemed
                  Fisher College of Business, is an entrepreneur with more than 25
                  years of experience in the hospitality industry. Anshu Jain co-founded
                  both Stealth Management Group and Tabla by uniquely blending strong
                  business acumen along with a very passionate love for authentic Indian
                  cuisine.
                </p>

                <aside
                  className="relative text-lg leading-relaxed tracking-wide border-l-4 border-[#7D0C0C] pl-5 italic bg-yellow-50 rounded-md shadow-sm pb-8"
                  aria-label="About Anshu Jain&apos;s business growth"
                >
                  <p>
                    What started as a single restaurant in 2008 has grown into a franchise
                    in his able hands. Anshu leads the national roll-out of Tabla today,
                    attempting to extend the richness of Indian flavors to communities
                    around the U.S., supporting the success and growth of franchisees
                    through work alongside them.
                  </p>
                  {/* Decorative arrow image */}
                  <div className="flex justify-center mt-4">
                    <img
                      className="w-42 h-auto"
                      src="Contact/border.png"
                      alt=""
                      aria-hidden="true"
                      role="presentation"
                    />
                  </div>
                </aside>
              </div>
            </div>
          </article>

          {/* Founder 2 */}
          <article
            aria-labelledby="founder-nora-name"
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            {/* Text Content */}
            <div className="order-2 md:order-1">
              <div className="max-w-xl mx-auto text-gray-800">
                <aside
                  className="text-lg leading-relaxed tracking-wide border-l-4 border-[#7D0C0C] pl-5 bg-yellow-50 rounded-md shadow-sm italic"
                  aria-label="About Nora Jain&apos;s role and background"
                >
                  <p>
                    Nora Jain is the Co-Founder and COO of Gourmet Chefs, LLC and Tabla
                    Franchise LLC., and the visionary behind the Tabla Restaurant Brand.
                    With a Master&apos;s degree in Structural Engineering from Arizona State
                    University, Nora combines her technical expertise with a deep passion
                    for the culinary arts.
                  </p>
                  <div className="flex justify-center mt-4">
                    <img
                      className="w-42 h-auto"
                      src="Contact/border.png"
                      alt=""
                      aria-hidden="true"
                      role="presentation"
                    />
                  </div>
                </aside>
              </div>
            </div>

            {/* Image with overlay */}
            <figure className="relative rounded-lg overflow-hidden shadow-lg order-1 md:order-2">
              <Image
                width={600}
                height={600}
                src="/shared/NoraJain.jpg"
                alt="Portrait of Nora Jain"
                className="object-cover w-full h-full"
                priority
              />
              <figcaption
                className="
                  absolute bottom-0 left-0 w-full
                  bg-gradient-to-t from-black/90 via-black/60 to-transparent
                  backdrop-blur-sm
                  px-8 py-6
                  rounded-b-lg
                  "
              >
                <h3
                  id="founder-nora-name"
                  className="text-white text-3xl font-semibold"
                >
                  Nora Jain
                </h3>
                <p className="text-gray-300 uppercase text-sm tracking-wider mt-1">
                  Co-Founder &amp; President
                </p>
              </figcaption>
            </figure>
          </article>
        </div>
      </section>
    </>
  );
}
