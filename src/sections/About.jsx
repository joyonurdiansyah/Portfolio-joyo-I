import { Code2, Lightbulb, Rocket, Users } from "lucide-react";
import { motion } from "framer-motion";
import {
  staggerContainer,
  staggerItem,
  gridViewportOnce,
} from "@/lib/animations";

const highlights = [
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Berpengalaman mengembangkan aplikasi internal berbasis Laravel dan PHP untuk mendukung kebutuhan perusahaan.",
  },
  {
    icon: Rocket,
    title: "Problem Solving",
    description:
      "Mampu menganalisis dan memecahkan masalah teknis dengan cepat, serta memberikan solusi yang efektif dan efisien.",
  },
  {
    icon: Users,
    title: "Kolaborasi",
    description:
      "Terbiasa berkolaborasi dengan berbagai divisi dalam lingkungan manufaktur untuk mencapai tujuan bersama.",
  },
  {
    icon: Lightbulb,
    title: "Inovasi",
    description:
      "Cepat belajar teknologi terbaru dan siap berkontribusi dalam pengembangan bisnis perusahaan.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={gridViewportOnce}
            className="space-y-8"
          >
            <motion.div variants={staggerItem}>
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                Tentang Saya
              </span>
            </motion.div>

            <motion.h2
              variants={staggerItem}
              className="text-4xl md:text-5xl font-bold leading-tight text-secondary-foreground"
            >
              Membangun solusi digital,
              <span className="font-serif italic font-normal text-white">
                {" "}
                untuk kebutuhan bisnis.
              </span>
            </motion.h2>

            <motion.div
              variants={staggerItem}
              className="space-y-4 text-muted-foreground"
            >
              <p>
                Lulusan Sistem Informasi dengan pengalaman dalam pengembangan
                aplikasi internal, IT Support, dan pengujian aplikasi.
              </p>
              <p>
                Terbiasa mengembangkan aplikasi berbasis Laravel dan MySQL,
                melakukan troubleshooting, mendukung kebutuhan pengguna, serta
                berkolaborasi dengan berbagai divisi dalam lingkungan
                manufaktur.
              </p>
              <p>
                Memiliki kemampuan analitis yang baik, cepat belajar, dan siap
                berkontribusi dalam pengembangan bisnis perusahaan.
              </p>
            </motion.div>

            <motion.div
              variants={staggerItem}
              className="glass rounded-2xl p-6 glow-border"
            >
              <p className="text-lg font-medium italic text-foreground">
                "Komitmen saya adalah memberikan solusi teknologi yang
                bermanfaat, serta siap berkembang bersama perusahaan."
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column - Hilights */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={gridViewportOnce}
            className="grid sm:grid-cols-2 gap-6"
          >
            {highlights.map((item, idx) => (
              <motion.div
                key={idx}
                variants={staggerItem}
                className="glass p-6 rounded-2xl"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
