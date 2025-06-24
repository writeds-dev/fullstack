
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import { Metadata } from "next";
import Head from "next/head";

interface BlogPost {
  isFav: boolean;
  _id: string;
  urlSlug: string;
  title: string;
  shortDescription: string;
  images: {
    imageUrl: { original: string };
    altText: string;
  };
  type: "BLOG";
  createdAt: string;
  updatedAt: string;
}

async function getBlogs() {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/website/activity?pagination=true&type=BLOG&page=1&limit=5000&website=TABLAFRANCHISE`
    );
    return response.data?.data || [];
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return [];
  }
}

export const metadata: Metadata = {
  title: "Franchise Industry Insights & Tips | Tabla Blog",
  description: "Read the latest franchise news, tips, and success stories from Tabla Franchise. Stay informed and inspired!",
};

export default async function Blog() {
  const blogs: BlogPost[] = await getBlogs();

  return (
    <>
      <Head>
        <title>Franchise Industry Insights & Tips | Tabla Blog</title>
        <link rel="canonical" href="https://www.tablafranchise.com/blogs" />
        <meta name="description" content="Read the latest franchise news, tips, and success stories from Tabla Franchise." />
        <meta name="keywords" content="blog tabla franchise, tabla franchise news, articles tabla franchise" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Franchise Industry Insights & Tips | Tabla Blog",
              alternateName: "Tabla Franchise",
              url: "https://www.tablafranchise.com/blogs",
              logo: "https://www.tablafranchise.com/shared/logo-new.svg",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+1 (689) 698-9212",
                contactType: "customer service",
                areaServed: "US",
              },
              sameAs: [
                "https://www.facebook.com/Tablacuisine",
                "https://x.com/tablacuisine",
                "https://www.instagram.com/tablacuisine/",
                "https://www.youtube.com/@Tablacuisine",
              ],
            }),
          }}
        />
      </Head>

      <main className="bg-white dark:bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <header className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Explore Our <span className="text-red-600">Latest Blogs</span>
            </h1>
            <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto font-medium leading-relaxed tracking-wide">
  Stay updated with the latest insights, success stories, and expert tips from the world of franchising.
</p>

          </header>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {blogs.map((blog) => (
              <article
                key={blog._id}
                className="bg-white border border-gray-200 rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
              >
                <Link href={`/blogs/${blog.urlSlug}`} className="block relative h-60">
                  <Image
                    src={blog.images.imageUrl.original}
                    alt={blog.images.altText || "Blog image"}
                    fill
                    className="object-cover rounded-t-2xl p-2 transition-transform duration-300 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </Link>

                <div className="p-6">
                  <h2 className="text-2xl font-bold text-gray-900 hover:text-red-700 transition-colors duration-300 mb-3 leading-snug line-clamp-2">
  <Link
    href={`/blogs/${blog.urlSlug}`}
    className="focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-sm"
    aria-label={`Read blog titled ${blog.title}`}
  >
    {blog.title}
  </Link>
</h2>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {blog.shortDescription}
                  </p>

                 <Link
  href={`/blogs/${blog.urlSlug}`}
  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-red-600 rounded-full hover:bg-red-700 transition-colors duration-300 shadow-md focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
  aria-label={`Read more about ${blog.title}`}
>
  Read More
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
</Link>

                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
