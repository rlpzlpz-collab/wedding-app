"use client";

import { motion } from "motion/react";
import { useInView } from "react-intersection-observer";
import { useTranslation } from "react-i18next";

export const GalleryPreview = () => {
  const { t } = useTranslation("home");

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  // Mock gallery images
  const galleryImages = [
    {
      id: 1,
      src: "/assets/images/gallery/Foto1.webp",
      description: t("gallery.first-photo"),
    },
    {
      id: 2,
      src: "/assets/images/gallery/Foto2.webp",
      description: t("gallery.recent-photo"),
    },
    {
      id: 3,
      src: "/assets/images/gallery/Foto3.webp",
      description: t("gallery.paris"),
    },
    {
      id: 4,
      src: "/assets/images/gallery/Foto4.webp",
      description: t("gallery.proposal"),
    },
    {
      id: 5,
      src: "/assets/images/gallery/Foto5.webp",
      description: t("gallery.adventure"),
    },
    {
      id: 6,
      src: "/assets/images/gallery/Foto6.webp",
      description: t("gallery.travel"),
    },
  ];

  return (
    <div
      ref={ref}
      className="py-20 px-4 bg-gradient-to-br from-white via-gray-100 to-[#c3d0e1c0]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-gray-800 mb-4">
            {t("gallery.journey-title")}
          </h2>
          <div className="w-24 h-px bg-[#608F76] mx-auto mb-6"></div>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            {t("gallery.journey-subtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: inView ? 1 : 0, scale: inView ? 1 : 0.8 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative aspect-square bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              {/* Foto */}
              <img
                src={image.src}
                alt={image.description}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-end">
                <div className="p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-xs sm:text-sm md:text-base font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {image.description}
                  </p>
                </div>
              </div>

              {/* Decorative corner */}
              <div className="absolute top-2 right-2 w-6 h-6 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
