import Image from "next/image";
import Link from "next/link";
import { FinancialData } from "@/app/special-offer-franchise/page";

interface Props {
  content: FinancialData;
}

export default function FinancialRequirement({ content }: Props) {
  return (
    <section className="bg-white px-4 sm:px-6 lg:px-12 py-24">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        {/* Left Content */}
        <div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 flex items-center gap-3 mb-6">
            {content.subheadingIcon && (
              <span className="shrink-0">{content.subheadingIcon()}</span>
            )}
            <span>{content.heading}</span>
          </h2>

          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            {content.description}
          </p>

          <div className="relative rounded-xl overflow-hidden shadow-lg h-64 sm:h-72">
            <Image
              src={content.image.src}
              alt={content.image.alt}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>
        </div>

        {/* Right Features */}
        <div className="space-y-8">
          {content.features.map((item, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-4 p-5 rounded-xl shadow-md ${
                item.wrapperBg || "bg-gray-50"
              }`}
            >
              <div className={`p-3 rounded-full shadow-md ${item.bg}`}>
                {item.icon()}
              </div>

              <div>
                <h3 className="text-lg text-black font-semibold">{item.title}</h3>
                <div className="mt-1 text-sm sm:text-base text-black dark:text-black">
                  {typeof item.description === "string"
                    ? item.description
                    : item.description()}
                </div>
              </div>
            </div>
          ))}

          <div className="pt-6">
            <Link
              href={content.ctaHref}
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-3 text-base font-semibold rounded-lg transition duration-200 shadow-md"
            >
              {content.ctaText}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
