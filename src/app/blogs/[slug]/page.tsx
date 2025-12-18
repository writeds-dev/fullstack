import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import { notFound } from "next/navigation";
import React from "react";
import { Metadata } from "next";
import "./index.scss";
import { FaCheckCircle, FaCompass, FaStar } from "react-icons/fa";
import ContactExpert from "@/components/Contract/Advertise/Advertise";
import ImageDisplay from "@/components/Contract/Opening/Opening";

interface BlogImage {
  imageUrl: {
    original: string;
    key: string;
  };
  altText: string;
}

interface BlogData {
  _id: string;
  urlSlug: string;
  title: string;
  shortDescription: string;
  metaData: {
    title: string;
    keyword: string;
    description: string;
  };
  body: {
    blocks: Array<{
      type: string;
      id: string;
      data: {
        level?: number;
        text?: string;
        style?: string;
        items?: string[];
        caption?: string;
        file?: { url?: string };
        title?: string;
        message?: string;
        code?: string;
        content?: string[][];
      };
      tunes?: {
        textVariant?: string;
      };
    }>;
  };
  writer: {
    name: string;
    description: string;
    image: BlogImage;
  };
  activityDate: string;
  images: BlogImage;
}

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

function decodeHtmlEntities(str: string) {
  return str
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) =>
      String.fromCharCode(parseInt(hex, 16))
    );
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const blogResponse = await axios.get(
    `https://api.tablacuisine.com/api/website/activity/${slug}?website=TABLAFRANCHISE`
  );
  const blog: BlogData | undefined = blogResponse.data?.data;
  if (!blog) {
    notFound();
  }
  const blogDetails = await axios.get(
    `https://api.tablacuisine.com/api/website/activity?pagination=true&type=BLOG&page=1&limit=6&website=TABLAFRANCHISE`
  );

  const blogList: BlogData[] = (blogDetails.data?.data || []).filter(
    (res: BlogData) => res._id !== blog._id
  );

  const headings =
    blog?.body?.blocks
      ?.filter(
        (b) =>
          b.type === "header" &&
          b.data?.text &&
          b.id &&
          (b.data.level ?? 2) === 2
      )
      .map((b) => ({
        id: b.id,
        text: decodeHtmlEntities(
          (b.data.text || "").replace(/<[^>]*>/g, "").trim()
        ),
      })) ?? [];

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blog.title,
    "description": blog.shortDescription,
    "image": blog.images?.imageUrl?.original || "",
    "datePublished": blog.activityDate,
    "dateModified": blog.activityDate,
    "author": {
      "@type": "Person",
      "name": blog.writer?.name || "Tabla Franchise Team",
      "description": blog.writer?.description || "",
      "image": blog.writer?.image?.imageUrl?.original || ""
    },
    "publisher": {
      "@type": "Organization",
      "name": "Tabla Franchise",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.tablafranchise.com/shared/logo-new.svg"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.tablafranchise.com/blogs/${blog.urlSlug}`
    }
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.tablafranchise.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blogs",
        "item": "https://www.tablafranchise.com/blogs"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": blog.title,
        "item": `https://www.tablafranchise.com/blogs/${blog.urlSlug}`
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <div className="bg-white dark:bg-gray-200 min-h-screen blog-detail-page">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex pt-6 bread-outer" aria-label="Breadcrumb">
            <ol className="inline-flex mt-20 flex-wrap items-start space-x-1 md:space-x-2 rtl:space-x-reverse">
              <li className="inline-flex items-center">
                <Link
                  href="/"
                  className="inline-flex items-center text-sm font-medium text-gray-800 hover:text-red-700"
                >
                  <svg
                    className="w-3 h-3 me-2.5"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z" />
                  </svg>
                  Home
                </Link>
              </li>
              <li>
                <div className="flex items-center">
                  <svg
                    className="rtl:rotate-180 w-3 h-3 text-gray-400 mx-1"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 6 10"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="m1 9 4-4-4-4"
                    />
                  </svg>
                  <Link
                    href="/blogs"
                    className="ms-1 text-sm font-medium text-gray-800 hover:text-red-700 md:ms-2"
                  >
                    Blogs
                  </Link>
                </div>
              </li>
              <li className="hidden md:block" aria-current="page">
                <div className="flex items-center">
                  <svg
                    className="rtl:rotate-180 w-3 h-3 text-gray-400 mx-1"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 6 10"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="m1 9 4-4-4-4"
                    />
                  </svg>
                  <span className="ms-1 text-sm font-medium text-gray-600 md:ms-2">
                    {blog?.urlSlug}
                  </span>
                </div>
              </li>
            </ol>
          </nav>
        </div>

        <section id="blog-details" className="pb-12 pt-12">
          <div className="max-w-7xl px-4 mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <div className="relative mb-4">
                <Image
                  width={900}
                  height={400}
                  className="object-cover mb-2 rounded-xl"
                  src={blog?.images?.imageUrl?.original || ""}
                  alt={blog?.images?.altText || blog?.title || "Blog image"}
                />
                <div className="absolute top-4 left-4 text-white bg-black bg-opacity-60 px-4 py-1 rounded-md">
                  <span className="font-semibold">
                    {new Date(blog?.activityDate).getDate()}
                  </span>
                  <span className="ml-1">
                    {monthNames[new Date(blog?.activityDate).getMonth()]}
                  </span>
                </div>
              </div>
              {blog?.body?.blocks.map((elem) => {
                switch (elem.type) {
                  case "header":
                    return (
                      <React.Fragment key={elem.id}>
                        {elem.data.level === 1 && (
                          <h1
                            id={elem.id}
                            className="text-3xl font-semibold mb-4 text-red-700 scroll-mt-24"
                            dangerouslySetInnerHTML={{ __html: elem.data.text || "" }}
                          />
                        )}
                        {elem.data.level === 2 && (
                          <h2
                            id={elem.id}
                            className="text-2xl font-semibold mb-4 text-gray-800 scroll-mt-24"
                            dangerouslySetInnerHTML={{ __html: elem.data.text || "" }}
                          />
                        )}
                        {elem.data.level === 3 && (
                          <h3
                            id={elem.id}
                            className="text-xl font-semibold mb-4 text-gray-800 scroll-mt-24"
                            dangerouslySetInnerHTML={{ __html: elem.data.text || "" }}
                          />
                        )}
                        {elem.data.level === 4 && (
                          <h4
                            id={elem.id}
                            className="text-lg font-semibold mb-4 text-gray-800 scroll-mt-24"
                            dangerouslySetInnerHTML={{ __html: elem.data.text || "" }}
                          />
                        )}
                        {elem.data.level === 5 && (
                          <h5
                            id={elem.id}
                            className="text-md font-semibold mb-4 text-gray-800 scroll-mt-24"
                            dangerouslySetInnerHTML={{ __html: elem.data.text || "" }}
                          />
                        )}
                        {elem.data.level === 6 && (
                          <h6
                            id={elem.id}
                            className="text-sm font-semibold mb-4 text-gray-800 scroll-mt-24"
                            dangerouslySetInnerHTML={{ __html: elem.data.text || "" }}
                          />
                        )}
                      </React.Fragment>
                    );

                  case "paragraph":
                    return (
                      <React.Fragment key={elem.id}>
                        <p
                          id={elem.id}
                          className="text-gray-800 mb-4"
                          dangerouslySetInnerHTML={{ __html: elem.data.text || "" }}
                        />
                      </React.Fragment>
                    );

                  case "unordered-list":
                    return (
                      <div id={elem.id} key={elem.id} className="mb-4">
                        <ul className="list-disc pl-6 space-y-2">
                          {elem.data.items?.map((item, index) => (
                            <li
                              key={index}
                              className="text-gray-800"
                              dangerouslySetInnerHTML={{ __html: item || "" }}
                            />
                          ))}
                        </ul>
                      </div>
                    );

                  case "ordered-list":
                    return (
                      <div id={elem.id} key={elem.id} className="mb-4">
                        <ol className="list-decimal pl-6 space-y-2">
                          {elem.data.items?.map((item, index) => (
                            <li
                              key={index}
                              className="text-gray-800"
                              dangerouslySetInnerHTML={{ __html: item || "" }}
                            />
                          ))}
                        </ol>
                      </div>
                    );

                  case "image":
                    return (
                      <div id={elem.id} className="relative mb-6" key={elem.id}>
                        <Image
                          className="max-w-full rounded-lg mb-4"
                          src={elem.data.file?.url || ""}
                          alt={(elem?.data?.caption || blog?.title || "Image") + ""}
                          width={900}
                          height={500}
                        />
                      </div>
                    );

                  case "list":
                    return (
                      <div id={elem.id} className="mb-6" key={elem.id}>
                        <ul className="list-disc pl-6 space-y-2">
                          {elem.data.items?.map((item, index) => (
                            <li
                              key={index}
                              className="text-gray-800 text-base"
                              dangerouslySetInnerHTML={{ __html: item || "" }}
                            />
                          ))}
                        </ul>
                      </div>
                    );

                  default:
                    return null;
                }
              })}
            </div>
            <div className="p-6 pt-0 md:col-span-1 md:self-start">
              {headings.length > 0 && (
                <>
                  <div className="hidden xl:block">
                    <aside className="sticky top-24 bg-gradient-to-tr from-gray-100 via-white to-gray-200 border p-4 shadow-md">
                      <h2 className="text-xl font-semibold text-center underline bg-red-800 text-white p-4 mb-3 flex items-center justify-center gap-2">
                        <FaCompass size={20} />
                        Blog Highlights
                      </h2>
                      <nav aria-label="Article sections">
                        <ul className="space-y-2 max-h-[70vh] overflow-auto pr-1 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                          {headings.map((h) => (
                            <li key={h.id}>
                              <a
                                href={`#${h.id}`}
                                className="flex items-center gap-2 px-3 py-2 rounded-md transition bg-white hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:underline"
                              >
                                <span className="flex items-center justify-center h-7 w-7 rounded-full text-green-500 transition-transform duration-200 ease-in-out hover:scale-110">
                                  <FaCheckCircle size={16} />
                                </span>
                                <span className="font-normal text-gray-800">{h.text}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </nav>
                    </aside>
                  </div>
                  <div className="hidden xl:block" aria-hidden="true">
                    <div style={{ width: "18rem", height: 0 }} />
                  </div>
                </>
              )}
              <h2 className="text-xl font-semibold text-white bg-red-800 p-5 mt-5 sm:mt-0 lg:mt-3 mb-6 flex items-center gap-3">
                <FaStar size={24} />
                Featured Posts
              </h2>

              <div className="space-y-6">
                {blogList.map((b) => (
                  <div key={b._id} className="flex flex-col space-y-4 border-b pb-4">
                    <Image
                      width={400}
                      height={140}
                      className="object-cover mb-2 rounded-lg"
                      src={b.images?.imageUrl?.original || ""}
                      alt={b.images?.altText || b.title || "Blog Image"}
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        <Link
                          href={`/blogs/${b.urlSlug}`}
                          className="hover:text-blue-500 transition"
                        >
                          {b?.title}
                        </Link>
                      </h3>
                      <p className="text-gray-600 text-sm">{b.shortDescription}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="">
                <h1 className="text-white text-xl bg-red-800 font-semibold p-5"> ✦︎ In the Spotlight</h1>
                <ImageDisplay />
              </div>

              <ContactExpert />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const blogResponse = await axios.get(
    `https://api.tablacuisine.com/api/website/activity/${slug}?website=TABLAFRANCHISE`
  );
  const blog = blogResponse.data?.data;

  if (!blog) {
    return {
      title: "Blog not found",
      description: "The blog you're looking for does not exist.",
    };
  }

  return {
    title: blog.metaData?.title || blog.title,
    description: blog.metaData?.description || blog.shortDescription,
    keywords: blog.metaData?.keyword?.split(",") || [],
    alternates: {
      canonical: `https://www.tablafranchise.com/blogs/${blog.urlSlug}`,
    },
    openGraph: {
      title: blog.metaData?.title || blog.title,
      description: blog.metaData?.description || blog.shortDescription,
      images: [
        {
          url: blog.images?.imageUrl?.original || "",
          alt: blog.images?.altText || "Blog Image",
        },
      ],
      url: `https://www.tablafranchise.com/blogs/${blog.urlSlug}`,
      type: "article",
      publishedTime: blog.activityDate,
    },
    twitter: {
      card: "summary_large_image",
      title: blog.metaData?.title || blog.title,
      description: blog.metaData?.description || blog.shortDescription,
      images: [blog.images?.imageUrl?.original || ""],
    },
  };
}