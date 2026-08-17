import { useState } from "react";
import { Lightbox } from "@/components/Lightbox";
import { motion } from "framer-motion";
import {
  staggerContainer,
  staggerItem,
  gridViewportOnce,
  useMarqueeShift,
} from "@/lib/animations";

const certifications = [
  {
    src: "/projects/certification/php-programming-course.webp",
    caption: "PHP Programming Course",
  },
  {
    src: "/projects/certification/intensive-bootcamp-with-react-js.webp",
    caption: "Intensive Bootcamp React JS",
  },
  {
    src: "/projects/certification/seminar-how-to-build-a-rest-api-with-laravel.webp",
    caption: "Seminar REST API dengan Laravel",
  },
  {
    src: "/projects/certification/bwa-blade-templating-laravel.webp",
    caption: "BWA Blade Templating Laravel",
  },
  {
    src: "/projects/certification/bwa-eloquent-laravel.webp",
    caption: "BWA Eloquent Laravel",
  },
  {
    src: "/projects/certification/sertifikat-decision-support-system.webp",
    caption: "Sertifikat Decision Support System",
  },
  {
    src: "/projects/certification/sertifikat-oracle-academy.webp",
    caption: "Sertifikat Oracle Academy",
  },
  {
    src: "/projects/certification/skillvull-css-dasar.webp",
    caption: "Skillvull CSS Dasar",
  },
  {
    src: "/projects/certification/web-and-mobile-testing-qa-tester.webp",
    caption: "Web and Mobile Testing QA Tester",
  },
];

export const Certifications = () => {
  const [activeCert, setActiveCert] = useState(null);
  const marqueeShift = useMarqueeShift(30);

  return (
    <section id="certifications" className="py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2
       w-[800px] h-[800px] bg-primary/5
        rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
      />
      <div
        className="container mx-auto 
      px-6 relative z-10"
      >
        {/* Section Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={gridViewportOnce}
          className="text-center max-w-3xl 
        mx-auto mb-16"
        >
          <motion.span
            variants={staggerItem}
            className="text-secondary-foreground 
          text-sm font-medium tracking-wider 
          uppercase"
          >
            Sertifikasi
          </motion.span>
          <motion.h2
            variants={staggerItem}
            className="text-4xl md:text-5xl 
          font-bold mt-4 mb-6 text-secondary-foreground"
          >
            Bukti kompetensi{" "}
            <span
              className="font-serif italic 
            font-normal text-white"
            >
              lewat sertifikasi.
            </span>
          </motion.h2>
          <motion.p
            variants={staggerItem}
            className="text-muted-foreground"
          >
            Sertifikasi dan pelatihan yang pernah saya ikuti untuk terus
            mengasah kemampuan di bidang pengembangan web dan IT.
          </motion.p>
        </motion.div>

        {/* Marquee */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative overflow-hidden">
            <div
              className="absolute left-0 top-0 bottom-0 w-20 sm:w-32
             bg-gradient-to-r from-background to-transparent z-10"
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-20 sm:w-32
             bg-gradient-to-l from-background to-transparent z-10"
            />
            <motion.div style={{ x: marqueeShift }}>
              <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
                {[...certifications, ...certifications].map((cert, idx) => (
                  <div key={`${cert.caption}-${idx}`} className="flex-shrink-0 px-3">
                    <button
                      onClick={() => setActiveCert(idx % certifications.length)}
                      className="group block w-[260px] sm:w-[320px] text-left"
                    >
                      <div className="overflow-hidden rounded-2xl border border-white/10 bg-surface">
                        <img
                          src={cert.src}
                          alt={cert.caption}
                          loading="lazy"
                          className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="mt-3 text-sm font-medium text-foreground">
                        {cert.caption}
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={activeCert !== null}
        index={activeCert || 0}
        items={certifications}
        onClose={() => setActiveCert(null)}
      />
    </section>
  );
};