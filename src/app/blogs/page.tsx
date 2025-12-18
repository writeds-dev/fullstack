import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import { Metadata } from "next";

interface BlogPost {
  isFav: boolean;
  _id: string;
  urlSlug: string;
  title: string;
  shortDescription: string;
  images: {
    imageUrl: {
      original: string;
    };
    altText: string;
  };
  type: "BLOG";
  createdAt: string;
  updatedAt: string;
}

async function getBlogs() {
  try {
    const response = await axios.get(
      "https://api.tablacuisine.com/api/website/activity?pagination=true&type=BLOG&page=1&limit=5000&website=TABLAFRANCHISE"
    );
    return response.data?.data || [];
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return [];
  }
}

export const metadata: Metadata = {
  title: "Franchise Industry Insights & Tips | Tabla Blog",
  description:
    "Read the latest franchise news, tips, and success stories from Tabla Franchise. Stay informed and inspired!",
  keywords: "blog tabla franchise, tabla franchise news, articles tabla franchise",
  alternates: {
    canonical: "https://www.tablafranchise.com/blogs",
  },
};

export default async function Blog() {
  const blogs: BlogPost[] = await getBlogs();

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Franchise Industry Insights & Tips | Tabla Blog",
    "alternateName": "Tabla Franchise",
    "url": "https://www.tablafranchise.com/blogs",
    "logo": "https://www.tablafranchise.com/shared/logo-new.svg",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1 (689) 698-9212",
      "contactType": "customer service",
      "areaServed": "US",
    },
    "sameAs": [
      "https://www.facebook.com/Tablacuisine",
      "https://x.com/tablacuisine",
      "https://www.instagram.com/tablacuisine/",
      "https://www.youtube.com/@Tablacuisine",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />

      <section className="min-h-screen bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-4">
              Checkout Our{" "}
              <span className="text-red-800 relative inline-block">
                Latest Blogs
              </span>
            </h2>
            <p className="text-gray-600 text-lg sm:text-xl mt-6 max-w-2xl mx-auto">
              Discover franchise insights, success stories, and expert tips to grow your business
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {blogs.map((blog) => (
              <article
                key={blog._id}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-red-500/20 hover:-translate-y-2"
              >
                <Link href={`/blogs/${blog.urlSlug}`} className="block">
                  <div className="relative w-full h-64 overflow-hidden bg-gray-100">
                    <Image
                      src={blog.images.imageUrl?.original}
                      alt={blog?.images?.altText || "Blog image"}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-500 text-white shadow-lg">
                        {blog.type}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-red-500 transition-colors duration-300">
                      {blog.title}
                    </h3>

                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
                      {blog.shortDescription}
                    </p>
                    <div className="flex items-center text-red-500 font-semibold text-sm group-hover:gap-2 transition-all duration-300">
                      <span>Read More</span>
                      <svg
                        className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
          {blogs.length === 0 && (
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No blogs available</h3>
              <p className="text-gray-600">Check back soon for new franchise insights and stories!</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}