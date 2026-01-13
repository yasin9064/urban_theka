"use client";

import Image from "next/image";

const galleryImages = [
  "/images/Gallery/1.png",
  "/images/Gallery/2.png",
  "/images/Gallery/3.png",
  "/images/Gallery/4.png",
  "/images/Gallery/5.png",
  "/images/Gallery/6.png",
  "/images/Gallery/7.png",
  "/images/Gallery/8.png",
  "/images/Gallery/9.png",
  "/images/Gallery/10.png",
  "/images/Gallery/11.png",
  "/images/Gallery/12.png",
  "/images/Gallery/13.png",
  "/images/Gallery/14.png",
  "/images/Gallery/15.png",
  "/images/Gallery/16.png",
  "/images/Gallery/17.png",
  "/images/Gallery/18.png",
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-16 bg-stone-50 overflow-hidden">
      <div className="container mx-auto px-4 mb-12">
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-4 text-stone-900">Gallery</h2>
          <p className="text-stone-600">A glimpse into our cozy world.</p>
        </div>
      </div>

      <div className="relative w-full hover-pause">
        <div className="flex w-max animate-scroll gap-4">
          {galleryImages.map((src, index) => (
            <div
              key={`original-${index}`}
              className="relative w-80 aspect-[4/3] shrink-0 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition group"
            >
              <Image
                src={src}
                alt={`Gallery Image ${index + 1}`}
                fill
                className="object-cover group-hover:scale-110 transition duration-700"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          ))}
          
          {galleryImages.map((src, index) => (
            <div
              key={`duplicate-${index}`}
              className="relative w-80 aspect-[4/3] shrink-0 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition group"
            >
              <Image
                src={src}
                alt={`Gallery Image ${index + 1}`}
                fill
                className="object-cover group-hover:scale-110 transition duration-700"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
