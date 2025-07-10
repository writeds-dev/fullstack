export default function FastSection() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl lg:text-4xl font-semibold text-gray-800">Fast Casual Dining</h2>
        <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
          Enjoy handcrafted meals delivered fast, blending the speed of fast food with the comfort and quality of casual dining. 
          Perfect for those who crave both convenience and flavor.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Feature 1 */}
        <div className="p-4 bg-white shadow-md rounded-lg text-center hover:shadow-xl transition-shadow">
          <div className="mb-4">
            <img src="/shared/FastCasual.webp" alt="Feature 1" className="w-full h-40 object-cover rounded-lg" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800">Fast Casual Dining</h3>
          <p className="mt-2 text-gray-600 text-sm">
            Quick service with a relaxed sit-down atmosphere, offering fresh, flavorful dishes for every taste.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="p-4 bg-white shadow-md rounded-lg text-center hover:shadow-xl transition-shadow">
          <div className="mb-4">
            <img src="/FastCasual/menuu.webp" alt="Feature 2" className="w-full h-40 object-cover rounded-lg" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800">Focused Menu</h3>
          <p className="mt-2 text-gray-600 text-sm">
            High-quality Indian dishes with bold flavors, made using the finest ingredients and traditional recipes.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="p-4 bg-white shadow-md rounded-lg text-center hover:shadow-xl transition-shadow">
          <div className="mb-4">
            <img src="/shared/lunch.webp" alt="Feature 3" className="w-full h-40 object-cover rounded-lg" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800">Pre-Order Trays</h3>
          <p className="mt-2 text-gray-600 text-sm">
            Ideal for offices, parties, and events, providing fast, high-quality meals in bulk.
          </p>
        </div>

        {/* Feature 4 */}
        <div className="p-4 bg-white shadow-md rounded-lg text-center hover:shadow-xl transition-shadow">
          <div className="mb-4">
            <img src="/FastCasual/fc-10.png" alt="Feature 4" className="w-full h-40 object-cover rounded-lg" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800">Healthy Side Options</h3>
          <p className="mt-2 text-gray-600 text-sm">
            Fresh salads, grain bowls, and grilled options that complement your meal while maintaining a healthy lifestyle.
          </p>
        </div>
      </div>
    </div>
  );
}
