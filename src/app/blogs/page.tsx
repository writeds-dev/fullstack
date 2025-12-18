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
export const metadata: Metadata = {
  title: "Franchise Industry Insights & Tips | Tabla Blog",
  description: "Read the latest franchise news, tips, and success stories from Tabla Franchise. Stay informed and inspired!",
  alternates: {
    canonical: "https://www.tablafranchise.com/blogs",
  },
  keywords: ["blog tabla franchise", "tabla franchise news", "articles tabla franchise"],
  openGraph: {
    title: "Franchise Industry Insights & Tips | Tabla Blog",
    description: "Read the latest franchise news, tips, and success stories from Tabla Franchise.",
    url: "https://www.tablafranchise.com/blogs",
    siteName: "Tabla Franchise",
    images: [
      {
        url: "https://www.tablafranchise.com/shared/logo-new.svg",
      },
    ],
    type: "website",
  },
};

async function getBlogs(): Promise<BlogPost[]> {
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

export default async function Blog() {
  const blogs = await getBlogs();
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Tabla Franchise",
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

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Tabla Franchise Blog Posts",
    "itemListElement": blogs.map((blog, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "url": `https://www.tablafranchise.com/blogs/${blog.urlSlug}`,
      "name": blog.title,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      <section id="blog" className="py-24 bg-white dark:bg-gray-200">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-black mb-12">
            Checkout Our <span className="text-red-400">Latest Blogs</span>
          </h2>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.length > 0 ? (
              blogs.map((blog) => (
                <article
                  key={blog._id}
                  className="relative group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-3xl overflow-hidden shadow-lg transition hover:shadow-2xl"
                >
                  <Link href={`/blogs/${blog.urlSlug}`}>
                    <div className="relative w-full h-56 overflow-hidden">
                      <Image
                        src={blog.images.imageUrl?.original || "/placeholder-image.jpg"}
                        alt={blog?.images?.altText || blog.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </Link>

                  <div className="p-6 text-left">
                    <h3 className="text-2xl font-semibold text-gray-900 dark:text-white group-hover:text-red-500 transition-colors duration-300">
                      <Link href={`/blogs/${blog.urlSlug}`}>{blog.title}</Link>
                    </h3>
                    <p className="mt-3 text-gray-600 dark:text-gray-400 line-clamp-3">
                      {blog.shortDescription}
                    </p>
                  </div>
                </article>
              ))
            ) : (
              <p className="col-span-full text-gray-500">No blogs found at the moment.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}