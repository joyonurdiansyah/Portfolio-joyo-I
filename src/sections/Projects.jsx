import { ArrowUpRight, Github } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { Lightbox } from "@/components/Lightbox";
import { motion } from "framer-motion";
import {
  staggerContainer,
  staggerItem,
  gridViewportOnce,
  galleryViewportOnce,
} from "@/lib/animations";

const projectTabs = [
  {
    id: "it-support",
    label: "IT Support",
    type: "gallery",
    description:
      "Momen nyata dari lapangan — remote support, konfigurasi jaringan, hingga serah terima ke user.",
    photos: [
      {
        src: "/projects/support/01-remote/remote-monitoring-cctv.webp",
        caption: "Remote Monitoring CCTV",
        
      },
      {
        src: "/projects/support/01-remote/remote-session-laptop.webp",
        caption: "Remote Session Laptop",
      },
      {
        src: "/projects/support/02-setup-outlook/outlook-account-added.webp",
        caption: "Akun Outlook Ditambahkan",
        
      },
      {
        src: "/projects/support/02-setup-outlook/outlook-setup-screen.webp",
        caption: "Setup Outlook",
      },
      {
        src: "/projects/support/03-jaringan-ap-printer/pasang-access-point.webp",
        caption: "Pasang Access Point",
        
      },
      {
        src: "/projects/support/03-jaringan-ap-printer/setup-printer.webp",
        caption: "Setup Printer",
      },
      {
        src: "/projects/support/03-jaringan-ap-printer/konfigurasi-cctv-nvr.webp",
        caption: "Konfigurasi CCTV & NVR",
        
      },
      {
        src: "/projects/support/03-jaringan-ap-printer/instalasi-display-wall.webp",
        caption: "Setup Proyektor untuk Meeting",
      },
      {
        src: "/projects/support/04-serah-terima-user/serah-terima-device-user.webp",
        caption: "Serah Terima Device",
        
      },
      {
        src: "/projects/support/04-serah-terima-user/serah-terima-scanner.webp",
        caption: "Perbaiki Scanner Android Honeywell Tidak Bisa Scan",
      },
      {
        src: "/projects/support/04-serah-terima-user/handover-laptop-user.webp",
        caption: "Handover Laptop",
        
      },
      {
        src: "/projects/support/05-bongkar-pasang-switch/bongkar-unit-pc.webp",
        caption: "Bongkar Unit PC",
        
      },
      {
        src: "/projects/support/05-bongkar-pasang-switch/pasang-switch-kabel.webp",
        caption: "Setting NVR Hikvision & Setup HDD",
      },
      {
        src: "/projects/support/05-bongkar-pasang-switch/konfigurasi-switch-manual.webp",
        caption: "Konfigurasi Switch",
        
      },
      {
        src: "/projects/support/06-test-ap-lan-switch/test-koneksi-cmd.webp",
        caption: "Test Koneksi CMD",
      },
      {
        src: "/projects/support/06-test-ap-lan-switch/test-update-laptop.webp",
        caption: "Test Update Laptop",
        
      },
      {
        src: "/projects/support/06-test-ap-lan-switch/unboxing-device-baru.webp",
        caption: "Unboxing Device Baru",
      },
      {
        src: "/projects/support/06-test-ap-lan-switch/maintenance-rack-server.webp",
        caption: "Maintenance Rack Server",
        
      },
      {
        src: "/projects/support/06-test-ap-lan-switch/pengecekan-jaringan-desk.webp",
        caption: "Pengecekan Jaringan",
      },
      {
        src: "/projects/support/06-test-ap-lan-switch/setup-laptop-baru.webp",
        caption: "Setup Laptop Baru",
        
      },
      {
        src: "/projects/support/07-teamwork/cek-jalur-cctv-bermasalah.webp",
        caption: "Cek Jalur CCTV Bermasalah - Site Pangkalan 6",
      },
      {
        src: "/projects/support/07-teamwork/cleaning-preventive-maintenance-cpu.webp",
        caption: "Preventive Maintenance & Cleaning CPU",
      },
      {
        src: "/projects/support/07-teamwork/pendataan-adopt-unifi.webp",
        caption: "Pendataan & Adopt Unifi",
      },
    ],
  },
  {
    id: "web-app",
    label: "Web App",
    description:
      "Pengembangan aplikasi web untuk mendukung operasional dan kebutuhan bisnis perusahaan.",
    projects: [
      {
        title: "E-Klinik BAS",
        description:
          "Aplikasi internal untuk mengelola data dokter, pasien, dan jadwal pemeriksaan karyawan di lingkungan perusahaan.",
        image: "/projects/web/project-eklinik.webp",
        tags: ["Laravel 7", "MySQL"],
        stat: { value: "60%", label: "Waktu Proses ↓" },
        link: "#",
        github: "#",
      },
      {
        title: "Form Tamu",
        description:
          "Sistem pendaftaran tamu perusahaan berbasis web, memungkinkan user mengisi form kunjungan secara online tanpa proses manual.",
        image: "/projects/web/project-form-tamu.webp",
        tags: ["Laravel", "Online Form"],
        stat: { value: "Online", label: "Pendaftaran Tamu" },
        link: "#",
        github: "#",
      },
      {
        title: "5R System",
        description:
          "Sistem penilaian dan monitoring program 5R (Ringkas, Rapi, Resik, Rawat, Rajin), memudahkan proses penjurian dan laporan hasil evaluasi.",
        image: "/projects/web/project-5r-system.webp",
        tags: ["Laravel", "Monitoring"],
        stat: { value: "5R", label: "Program Evaluasi" },
        link: "#",
        github: "#",
      },
      {
        title: "Sistem Suhu Boiler",
        description:
          "Monitoring suhu PLC Boiler secara real-time menggunakan integrasi Node-RED dan Laravel, dengan grafik tren suhu dan alert otomatis saat melewati batas aman.",
        image: "/projects/web/project-sistem-boiler.webp",
        tags: ["Node-RED", "Laravel"],
        stat: { value: "Real-time", label: "Monitoring Suhu" },
        link: "#",
        github: "#",
      },
      {
        title: "InfraHD Helpdesk",
        description:
          "Sistem pengelolaan tiket permintaan dan gangguan infrastruktur IT di seluruh site perusahaan, mempercepat penanganan laporan dari user.",
        image: "/projects/web/project-infra-ticketing-helpdesk.webp",
        tags: ["Laravel", "Ticketing"],
        stat: { value: "Multi-site", label: "Coverage" },
        link: "#",
        github: "#",
      },
      {
        title: "NetGuard",
        description:
          "Dashboard monitoring uptime router, ping response, dan bandwidth usage secara real-time, dengan notifikasi otomatis saat koneksi terputus.",
        image: "/projects/web/monitoring-ping-tool-laravel.webp",
        tags: ["Laravel", "API Monitoring"],
        stat: { value: "99.5%", label: "Network Uptime" },
        link: "#",
        github: "#",
      },
      {
        title: "Serah Terima Aset (STA)",
        description:
          "Sistem serah terima aset digital dengan REST API Laravel dan SPA React — dilengkapi tanda tangan digital, export PDF/Excel, dan generate barcode otomatis untuk lembar STA.",
        image: "/projects/web/kiat-serah-terima-asset.webp",
        tags: ["Laravel 11", "React 19"],
        stat: { value: "100%", label: "Proses Digital" },
        link: "#",
        github: "#",
      },
      {
        title: "Kiat Tracker Android",
        description:
          "Sistem tracking device Android real-time — aplikasi mobile dibangun dengan Flutter, web dashboard dengan React + Supabase, mencakup background GPS tracking, geofence otomatis, live map monitoring, dan dokumentasi API otomatis (Swagger).",
        image: "/projects/web/kiat-tracker-android.webp",
        tags: ["Flutter", "React", "Supabase"],
        stat: { value: "Real-time", label: "GPS Tracking" },
        link: "#",
        github: "#",
      },
    ],
  },
  {
    id: "uiux-design",
    label: "UI/UX Design",
    description:
      "Perancangan antarmuka dan pengalaman pengguna untuk aplikasi web dan mobile.",
    projects: [
      {
        title: "Yeekhan Original Indonesia",
        description:
          "Desain UI/UX untuk platform e-commerce UMKM lokal yang berfokus pada produk fashion dan aksesoris.",
        image: "/projects/UI-design/ui/ux-yeekhan-original-indonesia.webp",
        tags: ["Figma", "E-commerce"],
        stat: { value: "B2B", label: "Platform" },
        link: "#",
        github: "#",
      },
      {
        title: "Design System & Style Guide",
        description:
          "Mencakup warna, tipografi, ikon, dan komponen UI (tombol, form, navigasi) agar tampilan aplikasi tetap seragam.",
        image: "/projects/UI-design/ui/style-guide.webp",
        tags: ["Figma", "Components"],
        stat: { value: "100%", label: "Konsistensi UI" },
        link: "#",
        github: "#",
      },
      {
        title: "Aplikasi Kendaraan Dinas (PUSINFOLAHTA TNI)",
        description:
          "Wireframe, visual design, dan prototype UI aplikasi kendaraan dinas berbasis Android, dilengkapi dokumentasi UML dan usability testing.",
        image: "/projects/UI-design/ui/ui-randis-kendaraan-dinas.webp",
        tags: ["Adobe XD", "UML"],
        stat: { value: "TNI", label: "Client" },
        link: "#",
        github: "#",
      },
    ],
  },
];

export const Projects = () => {
  const [activeTab, setActiveTab] = useState(0);
  const tabRefs = useRef([]);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const el = tabRefs.current[activeTab];
      if (el) {
        setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
      }
    };
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeTab]);

  const galleryPhotos = projectTabs[activeTab].photos || [];

  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (idx) => setLightboxIndex(idx);

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={gridViewportOnce}
          className="text-center mx-auto max-w-3xl mb-12"
        >
          <motion.span
            variants={staggerItem}
            className="text-secondary-foreground text-sm font-medium tracking-wider uppercase"
          >
            {projectTabs[activeTab].type === "gallery"
              ? "Dokumentasi Kerja"
              : "Proyek Unggulan"}
          </motion.span>
          <motion.h2
            variants={staggerItem}
            className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground"
          >
            Proyek yang
            <span className="font-serif italic font-normal text-white">
              {" "}
              memberikan dampak.
            </span>
          </motion.h2>
          <motion.p variants={staggerItem} className="text-muted-foreground">
            Kumpulan proyek yang pernah saya kerjakan, dari IT Support, web
            application, hingga UI/UX design.
          </motion.p>
        </motion.div>

        {/* Tab Bar */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center mb-8"
        >
          <div className="relative inline-flex items-center gap-1 glass rounded-full p-1.5">
            <span
              className="absolute top-1.5 bottom-1.5 rounded-full bg-primary transition-all duration-300 ease-out"
              style={{
                left: indicator.left,
                width: indicator.width,
                boxShadow:
                  "0 0 20px color-mix(in srgb, var(--color-primary) 40%, transparent)",
              }}
            />
            {projectTabs.map((tab, idx) => (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                onClick={() => setActiveTab(idx)}
                className={`relative z-10 px-5 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${
                  activeTab === idx
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Tab Description */}
        <motion.p
          key={`desc-${activeTab}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-center text-muted-foreground max-w-2xl mx-auto mb-12"
        >
          {projectTabs[activeTab].description}
        </motion.p>

        {/* Projects Grid */}
        {projectTabs[activeTab].type === "gallery" ? (
          <motion.div
            key={activeTab}
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={galleryViewportOnce}
            className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4"
          >
            {projectTabs[activeTab].photos.map((photo, idx) => (
              <motion.button
                key={photo.src}
                variants={staggerItem}
                onClick={() => openLightbox(idx)}
                className="group relative w-full mb-4 block overflow-hidden rounded-2xl border border-white/10 bg-surface break-inside-avoid"
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute inset-x-0 bottom-0 p-4 text-sm font-medium text-white text-left translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  {photo.caption}
                </span>
              </motion.button>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key={activeTab}
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={gridViewportOnce}
            className="grid md:grid-cols-2 gap-8"
          >
            {projectTabs[activeTab].projects.map((project) => (
              <motion.div
                key={project.title}
                variants={staggerItem}
                className="group glass rounded-2xl overflow-hidden"
              >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video bg-surface">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a
                    href={project.github}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5 
                  text-muted-foreground group-hover:text-primary
                   group-hover:translate-x-1 
                   group-hover:-translate-y-1 transition-all"
                  />
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                {project.stat && (
                  <div className="border-t border-border/50 pt-4">
                    <div className="text-3xl font-bold text-primary leading-none">
                      {project.stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1.5">
                      {project.stat.label}
                    </div>
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
          </motion.div>
        )}

      </div>

      {/* Lightbox */}
      <Lightbox
        open={lightboxIndex !== null}
        index={lightboxIndex || 0}
        items={galleryPhotos}
        onClose={() => setLightboxIndex(null)}
      />
    </section>
  );
};