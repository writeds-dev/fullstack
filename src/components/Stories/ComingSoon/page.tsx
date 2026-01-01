
import { MapPin } from "lucide-react";

const RoadmapSection = () => {
  const locations = [
    { city: "Lexington", state: "KY", status: "Coming Soon" },
    { city: "Boston", state: "MA", status: "Coming Soon" },
    { city: "Grapevine", state: "TX", status: "Coming Soon" },
    { city: "St. Petersburg", state: "FL", status: "Coming Soon" },
  ];

  return (
    <div className="bg-gray-50 py-20 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-red-800 font-bold tracking-wider uppercase text-sm">
            Our Footprint Grows
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-2 mb-4">
            Expanding the Flavors
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We are bringing our signature dining experience to new cities. 
            Check out where we are landing next!
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Vertical Line (Hidden on mobile, visible on md+) */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {locations.map((loc, index) => (
              <div
                key={index}
                className={`relative flex items-center md:justify-between ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Dot on the line */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-red-600 rounded-full border-4 border-white shadow-md transform -translate-x-1/2 z-10"></div>

                {/* Spacer for the other side (Desktop only) */}
                <div className="hidden md:block w-5/12" />

                {/* Content Card */}
                <div className="ml-16 md:ml-0 w-full md:w-5/12">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group cursor-default">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <MapPin className="w-4 h-4 text-red-500" />
                          <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">
                            Location {index + 1}
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 group-hover:text-red-700 transition-colors">
                          {loc.city}, <span className="text-gray-400">{loc.state}</span>
                        </h3>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          loc.status === "Now Open"
                            ? "bg-green-100 text-green-700"
                            : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {loc.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoadmapSection;