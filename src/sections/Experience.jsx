import { motion } from "framer-motion";
import {
  staggerContainer,
  staggerItem,
  gridViewportOnce,
} from "@/lib/animations";

const experiences = [
  {
    period: "Apr 2025 — Sep 2026",
    role: "Junior Staff IT Support",
    company: "PT Kiat Ananda Cold Storage, Kabupaten Bogor",
    points: [
      "Mengelola inventaris aset IT untuk 50+ perangkat di berbagai lokasi gudang.",
      "Mengembangkan web aplikasi manajemen aset berbasis Laravel & PHP sehingga mengurangi waktu pemrosesan hingga 60%.",
      "Mengimplementasikan monitoring jaringan real-time (Cacti, PHP Native & SNMP) untuk router Ruijie sehingga meningkatkan uptime hingga 99.5%.",
      "Memberikan technical support & troubleshooting hardware/software/jaringan.",
    ],
    technologies: ["Laravel", "PHP", "MySQL", "SNMP", "Cacti"],
    current: true,
  },
  {
    period: "Oct 2024 — Mar 2025",
    role: "QA Manual Tester",
    company: "PT Infotech Solutions, Rasuna Said Jakarta Selatan",
    points: [
      "Menyusun test case dan UAT dengan success rate 92%.",
      "Melakukan pengujian API dengan Postman hingga 100% endpoint coverage.",
      "Menerapkan automation testing dengan Cypress yang mengurangi waktu pengujian manual hingga 40%.",
      "Menguji aplikasi Laravel 11 dan menemukan 15+ critical issues sebelum production.",
    ],
    technologies: ["Cypress", "Postman", "Laravel 11", "API Testing"],
    current: false,
  },
  {
    period: "Jun 2023 — Mar 2024",
    role: "Internship IT Developer",
    company: "PT Prakarsa Alam Segar, Bekasi",
    points: [
      "Mengembangkan aplikasi internal PHP & Laravel sehingga meningkatkan produktivitas tim 20%.",
      "Membuat aplikasi pengelolaan program 5R dan pengajuan cuti/lembur karyawan.",
    ],
    technologies: ["PHP", "Laravel", "MySQL"],
    current: false,
  },
  {
    period: "Jan 2022 — Jun 2023",
    role: "Staff IT",
    company: "PT Global Putra Kreasindo, Kabupaten Bogor",
    points: [
      "Memigrasi 500+ data dari WordPress ke private hosting.",
      "Membangun REST API kurir dengan Lumen/Laravel 8 dan integrasi Payment Gateway Doku.",
      "Melakukan instalasi VM Server Linux/CentOS serta merancang UI/UX flow Mobile Apps.",
    ],
    technologies: ["Laravel", "Lumen", "Linux", "Doku", "WordPress"],
    current: false,
  },
  {
    period: "Sep 2021 — Dec 2021",
    role: "Magang UI Design",
    company: "PUSINFOLAHTA TNI, Jakarta Timur",
    points: [
      "Membuat UML (Use Case, Activity, Sequence, Class Diagram), wireframe, dan prototype UI aplikasi kendaraan dinas Android.",
    ],
    technologies: ["UML", "Wireframe", "UI/UX"],
    current: false,
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/4 w-96
       h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={gridViewportOnce}
          className="max-w-3xl mb-16"
        >
          <motion.span
            variants={staggerItem}
            className="text-secondary-foreground text-sm
           font-medium tracking-wider uppercase"
          >
            Perjalanan Karier
          </motion.span>
          <motion.h2
            variants={staggerItem}
            className="text-4xl md:text-5xl font-bold
           mt-4 mb-6
            text-secondary-foreground"
          >
            Pengalaman yang{" "}
            <span className="font-serif italic font-normal text-white">
              {" "}
              berbicara banyak.
            </span>
          </motion.h2>

          <motion.p variants={staggerItem} className="text-muted-foreground">
            Perjalanan profesional saya, dari magang UI design hingga IT
            Support, dengan pengalaman di berbagai perusahaan manufaktur dan
            teknologi.
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(47,111,237,0.8)]" />

          {/* Experience Items */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1, margin: "0px 0px 0px 0px" }}
            className="space-y-12"
          >
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                variants={staggerItem}
                className="relative grid md:grid-cols-2 gap-8"
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                  {exp.current && (
                    <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                  )}
                </div>

                {/* Content */}
                <div
                  className={`pl-8 md:pl-0 ${
                    idx % 2 === 0 ? "md:pr-16" : "md:col-start-2 md:pl-16"
                  }`}
                >
                  <div
                    className={`glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500`}
                  >
                    <span className="text-sm text-primary font-medium">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                    <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                      {exp.points.map((point, pointIdx) => (
                        <li key={pointIdx} className="flex gap-2.5">
                          <span className="shrink-0 mt-0.5 w-5 h-5 rounded-full bg-primary/15 text-primary text-[11px] font-semibold flex items-center justify-center">
                            {pointIdx + 1}
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {exp.technologies.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
