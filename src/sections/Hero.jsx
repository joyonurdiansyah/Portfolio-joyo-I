import { Button } from "@/components/Button";
import {
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
  Download,
} from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";
import { motion } from "framer-motion";
import {
  staggerContainer,
  staggerItem,
  useMarqueeShift,
  useSkew,
} from "@/lib/animations";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "PHP",
  "Laravel",
  "Vue JS",
  "Node.js",
  "MySQL",
  "Cypress",
  "Postman",
  "jQuery",
  "Ajax",
  "Git",
  "GitHub",
  "Figma",
  "Photoshop",
  "Linux",
  "SNMP",
];

export const Hero = () => {
  const skew = useSkew();
  const marqueeShift = useMarqueeShift(30);

  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center">
      {/* Bg */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.webp"
          alt="Hero image"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
      </div>

      {/* Green Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#2F6FED",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${
                15 + Math.random() * 20
              }s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-16 pb-12 md:pt-24 md:pb-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="space-y-5 md:space-y-6"
          >
            <motion.div variants={staggerItem}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Web Developer • IT Support
              </span>
            </motion.div>

            {/* Headline */}
            <div className="space-y-2.5 md:space-y-3">
              <motion.h1
                variants={staggerItem}
                style={{ skewY: skew }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
              >
                Membangun <span className="text-primary glow-text">solusi</span>
                <br />
                digital untuk bisnis
                <br />
                <span className="font-serif italic font-normal text-white">
                  yang lebih baik.
                </span>
              </motion.h1>
              <motion.p
                variants={staggerItem}
                className="text-sm md:text-base text-muted-foreground max-w-lg"
              >
                Halo, saya Joyo Nurdiansyah — lulusan Sistem Informasi dengan
                pengalaman dalam pengembangan aplikasi internal, IT Support, dan
                pengujian aplikasi. Terbiasa mengembangkan aplikasi berbasis
                Laravel dan MySQL, serta berkolaborasi dengan berbagai divisi di
                lingkungan manufaktur.
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div
              variants={staggerItem}
              className="flex flex-wrap gap-3"
            >
              <Button size="lg" href="https://wa.me/6281316133984">
                Contact Me <ArrowRight className="w-5 h-5" />
              </Button>
              <AnimatedBorderButton href="https://drive.google.com/uc?export=download&id=19IcF-0z3-mbIRNr8ABty1JsGKCIgwNDH">
                <Download className="w-5 h-5" />
                Download CV
              </AnimatedBorderButton>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={staggerItem}
              className="flex flex-wrap items-center gap-4"
            >
              <span className="text-sm text-muted-foreground">Ikuti saya: </span>
              {[
                { icon: Github, href: "https://github.com/joyonurdiansyah" },
                { icon: Linkedin, href: "https://linkedin.com/in/joyo-nurdiansyah" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  {<social.icon className="w-5 h-5" />}
                </a>
              ))}
            </motion.div>
          </motion.div>
          {/* Right Column - Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="relative"
          >
            {/* Profile Image */}
            <div className="relative max-w-sm mx-auto">
              <div
                className="absolute inset-0 
              rounded-3xl bg-gradient-to-br 
              from-primary/30 via-transparent 
              to-primary/10 blur-2xl animate-pulse"
              />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src="/projects/porto/foto-profile-formal.webp"
                  alt="Joyo Nurdiansyah"
                  className="w-full aspect-[4/5] object-cover rounded-2xl"
                />

                {/* Floating Badge */}
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">
                      Available for work
                    </span>
                  </div>
                </div>
                {/* Stats Badge */}
                <div className="absolute -top-4 -left-4 bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-xl px-4 py-3 shadow-lg shadow-black/50 animate-float animation-delay-500">
                  <div className="text-2xl font-bold text-primary">3+</div>
                  <div className="text-xs text-white/90">
                    Tahun Pengalaman
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="py-16 md:py-24 lg:py-28"
        >
          <p className="text-sm text-muted-foreground mb-4 text-center">
            Teknologi yang saya gunakan
          </p>
          <div className="relative overflow-hidden">
            <div
              className="absolute left-0 top-0 bottom-0 w-32
             bg-gradient-to-r from-background to-transparent z-10"
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-32
             bg-gradient-to-l from-background to-transparent z-10"
            />
            <motion.div style={{ x: marqueeShift }}>
              <div className="flex animate-marquee">
                {[...skills, ...skills].map((skill, idx) => (
                  <div key={`${skill}-${idx}`} className="flex-shrink-0 px-8 py-4">
                    <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 
      animate-fade-in animation-delay-800"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
