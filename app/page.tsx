'use client';

import React, { useState, useEffect } from 'react';
import {
  Code2, Briefcase, GraduationCap, Award, Mail, Phone, MapPin,
  ExternalLink, Calendar, ChevronRight, Menu, X,
  Terminal, Server, Database, Cpu, Sparkles, CheckCircle2, Globe
} from 'lucide-react';

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = [
    { name: "Laravel", category: "Backend", level: "Advanced", icon: Terminal },
    { name: "Next.js & React", category: "Frontend", level: "Intermediate", icon: Code2 },
    { name: "Node.js", category: "Backend", level: "Intermediate", icon: Server },
    { name: "PostgreSQL", category: "Database", level: "Advanced", icon: Database },
    { name: "MySQL", category: "Database", level: "Advanced", icon: Database },
    { name: "MongoDB", category: "Database", level: "Intermediate", icon: Database },
    { name: "REST API", category: "Architecture", level: "Advanced", icon: Cpu },
    { name: "Docker", category: "DevOps", level: "Intermediate", icon: Terminal },
    { name: "Git / GitHub", category: "Tools", level: "Advanced", icon: Globe },
    { name: "Video Editing (Ads)", category: "Creative", level: "Advanced", icon: Sparkles },
  ];

  const experiences = [
    {
      title: "Home Server & Self-Hosting Infrastructure",
      role: "Infrastructure & DevOps",
      period: "2024 - Present",
      description: "Membangun dan mengelola home server mandiri untuk kebutuhan deployment aplikasi, database, containerization (Docker), serta reverse proxy dengan Cloudflare Tunnel guna memastikan layanan server pribadi berjalan 24/7 dengan aman dan efisien.",
      tags: ["Linux", "Docker", "Cloudflare Tunnel", "Self-Hosting", "DevOps"],
      type: "Personal Project & Infrastructure"
    },
    {
      company: "CV Royal Tanjung",
      role: "Pengembang Full Stack",
      period: "Okt 2024 - Mei 2025",
      description: "Mengembangkan aplikasi manajemen kavling tanah untuk CV Royal Tanjung, meliputi pengelolaan data customer, penjualan dan cicilan kavling, serta sistem akuntansi berbasis double-entry. Aplikasi menghasilkan laporan keuangan seperti arus kas, laba rugi, neraca, jurnal, dan buku besar secara terintegrasi.",
      tags: ["Node.js", "React.js", "MongoDB", "Express.js", "Double-Entry Accounting"],
      type: "Work Experience",
      images: [
        "/team-royaltanjung-2.jpg",
      ]
    },
    {
      company: "PT BUMI REJO ABADI",
      role: "Full Stack Developer & Video Editor",
      period: "Dec 2025 - Jun 2026",
      description: "Membuat aplikasi company profile perusahaan dan sistem rekapitulasi sales untuk perumahan. Berperan aktif juga sebagai video editor ads yang berhasil meningkatkan performa marketing dan mendatangkan leads berkualitas hingga 100+ calon pembeli.",
      tags: ["Web Development", "Company Profile", "Sales Recapitulation", "Video Editing", "Marketing Ads"],
      type: "Work Experience",
      images: [
        "/team-bumirejo.jpg"
      ]
    },
    {
      company: "PT Dutakom Wibawa Putra (DWP Group)",
      role: "Backend Developer Intern",
      period: "Feb 2024 - Aug 2024",
      description: "Mengembangkan aplikasi RMA (Return Merchandise Authorization) untuk proses return produk DWP sebagai Backend Developer. Bertanggung jawab penuh dalam perancangan arsitektur backend, pengembangan REST API, pengelolaan database PostgreSQL, serta kontainerisasi menggunakan Docker.",
      tags: ["Laravel", "REST API", "PostgreSQL", "Docker", "Backend Architecture"],
      type: "Internship",
      images: [
        "/team-dwp.jpg",
      ]
    }
  ];

  const projects = [
    {
      title: "Lamongan Supplier — AI Stock & Transaction Management System",
      client: "Lamongan Fish Supplier Business",
      description: "Aplikasi manajemen stok dan rekapitulasi pembelian ikan untuk supplier di Lamongan. Dilengkapi fitur AI-powered natural language parser (Google Gemini) untuk mencatat pembelian secara instan dari teks percakapan, manajemen master ikan, pencatatan transaksi kasir, serta integrasi Bot Telegram.",
      tech: ["Node.js", "Express.js", "Sequelize", "MySQL", "Google Gemini AI", "React Native (Mobile)", "Telegram Bot API"],
      category: "Full Stack & AI Application",
      link: "https://github.com/wahyuex/aplikasi-supplier",
      images: [
        "/lamongan-supplier-app.jpg"
      ]
    },
    {
      title: "Wangsa City Official Website & Company Profile",
      client: "PT Bumi Rejo Abadi",
      description: "Website official property company profile untuk perumahan Wangsa City di Wringinanom, Gresik. Dilengkapi galeri properti interaktif, informasi cluster (Royale & Imperiale), formulir download brosur, peta lokasi strategis, serta integrasi tombol konsultasi WhatsApp.",
      tech: ["Next.js", "Tailwind CSS", "JavaScript", "Cloudflare"],
      category: "Company Profile",
      link: "https://wangsacity.com",
      images: [
        "/company-profile-app.jpg",

      ]
    },
    {
      title: "RekapAI — Sales Intelligence & Recapitulation System",
      client: "PT Bumi Rejo Abadi",
      description: "Sistem dashboard intelijen sales dan rekapitulasi data perumahan internal (RekapAI) untuk memantau performa marketing ads, manajemen leads calon pembeli (berhasil mendatangkan 100+ leads), serta pelaporan sales secara real-time.",
      tech: ["Next.js", "AI Integration", "Dashboard UI", "Database Analytics"],
      category: "Sales Analytics & AI",
      link: "https://rekap-ai.wangsacity.com",
      images: [
        "/rekap-ai-app-2.jpg",
      ]
    },
    {
      title: "Sistem RMA (Return Merchandise Authorization)",
      client: "PT Dutakom Wibawa Putra (DWP Group)",
      description: "Sistem manajemen proses return produk end-to-end yang mengotomatisasi alur penerimaan barang retur, validasi garansi, hingga pelaporan status return secara real-time.",
      tech: ["Laravel", "PostgreSQL", "REST API", "Docker"],
      category: "Enterprise System",
      link: "https://github.com/wahyuex"
    },
    {
      title: "sikeang (Sistem Absensi)",
      client: "Coder Organization / Telkom University Surabaya",
      description: "Aplikasi mobile absensi berbasis Android yang terintegrasi dengan backend untuk pencatatan kehadiran anggota organisasi secara akurat dan real-time.",
      tech: ["Android", "API Integration", "Database Management"],
      category: "Mobile Application",
      link: "https://github.com/wahyuex/sikeang-coder-android"
    }
  ];

  const certificates = [
    {
      title: "Learn SQL in 3 Hours : A tutorial for fast learners",
      issuer: "Udemy",
      date: "Dec 2025",
      desc: "Mempelajari dasar-dasar SQL dan pengelolaan database relasional untuk pengoptimalan query backend."
    },
    {
      title: "Semi Finalist - National Scientific Writing (Loyalism 2021)",
      issuer: "Loyalism",
      date: "Jan 2021",
      desc: "Kompetisi karya tulis ilmiah nasional yang mengasah kemampuan riset mendalam, analisis kritis, dan problem solving."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans relative overflow-x-hidden">
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Navbar */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/80 backdrop-blur-md border-b border-slate-800 shadow-lg shadow-black/20' : 'bg-transparent'
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-cyan-500/30 group-hover:scale-105 transition-transform">
              RWP
            </div>
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Rochmat Wahyu Prayogi
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#about" className="hover:text-cyan-400 transition-colors">Tentang</a>
            <a href="#experience" className="hover:text-cyan-400 transition-colors">Pengalaman</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Keahlian</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projek</a>
            <a href="#education" className="hover:text-cyan-400 transition-colors">Pendidikan</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Kontak</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://github.com/wahyuex"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 transition-all flex items-center gap-2 text-sm font-medium"
              title="GitHub Profile"
            >
              <Globe className="w-4 h-4" /> GitHub
            </a>
            <a
              href="#contact"
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
            >
              <Mail className="w-4 h-4" /> Hubungi Saya
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 right-0 bg-slate-900/95 backdrop-blur-xl border-b border-slate-800 p-6 flex flex-col gap-4 shadow-2xl animate-in slide-in-from-top-4">
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-300 hover:text-cyan-400 font-medium py-2"
            >
              Tentang
            </a>
            <a
              href="#experience"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-300 hover:text-cyan-400 font-medium py-2"
            >
              Pengalaman
            </a>
            <a
              href="#skills"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-300 hover:text-cyan-400 font-medium py-2"
            >
              Keahlian
            </a>
            <a
              href="#projects"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-300 hover:text-cyan-400 font-medium py-2"
            >
              Projek
            </a>
            <a
              href="#education"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-300 hover:text-cyan-400 font-medium py-2"
            >
              Pendidikan
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-300 hover:text-cyan-400 font-medium py-2"
            >
              Kontak
            </a>
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-sm text-slate-400">Sosial & GitHub</span>
              <a
                href="https://github.com/wahyuex"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-800 text-slate-300 flex items-center gap-2 text-sm"
              >
                <Globe className="w-4 h-4" /> GitHub
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex flex-col items-center text-center">
        {/* Profile Photo */}
        <div className="mb-8 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl blur-lg opacity-50 group-hover:opacity-75 transition duration-500"></div>
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border-2 border-slate-700 bg-slate-900 shadow-2xl">
            <img
              src="/profile-photo.jpg"
              alt="Rochmat Wahyu Prayogi"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-8 shadow-inner animate-pulse">
          <Sparkles className="w-4 h-4" /> Full Stack Developer & Information Systems Graduate
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight max-w-4xl mb-6 leading-tight">
          Membangun Solusi Digital dengan <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">Skala & Performa Tinggi</span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
          Halo! Saya <span className="text-white font-semibold">Rochmat Wahyu Prayogi</span>. Lulusan S1 Sistem Informasi Telkom University Surabaya dengan keahlian mendalam di bidang Web & Mobile Development, Backend Architecture, serta pengelolaan database.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
          >
            Lihat Projek <ChevronRight className="w-5 h-5" />
          </a>
          <a
            href="#contact"
            className="px-8 py-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800/80 text-slate-200 font-semibold transition-all flex items-center gap-2"
          >
            <Mail className="w-5 h-5 text-cyan-400" /> Hubungi Saya
          </a>
        </div>

        {/* Quick Info Badges */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl w-full">
          <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800/80 backdrop-blur-sm flex items-center gap-4 text-left">
            <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Lokasi</p>
              <p className="text-sm font-semibold text-slate-200">Kab. Gresik, Jawa Timur</p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800/80 backdrop-blur-sm flex items-center gap-4 text-left">
            <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Pendidikan</p>
              <p className="text-sm font-semibold text-slate-200">S1 Sistem Info (GPA 3.67)</p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800/80 backdrop-blur-sm flex items-center gap-4 text-left">
            <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Briefcase className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Pengalaman</p>
              <p className="text-sm font-semibold text-slate-200">Full Stack & Backend</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-900/50 to-slate-950 border border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
              Tentang Saya
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 tracking-tight">
              Berdedikasi dalam Pengembangan Teknologi & Software Berkualitas Tinggi
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
              Lulusan S1 Sistem Informasi Telkom University Surabaya dengan pengalaman dalam pengembangan aplikasi dan website sebagai Full Stack Developer. Aktif dalam organisasi Coder dan memiliki pengalaman membantu pengembangan aplikasi Android untuk sistem absensi.
            </p>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
              Berpengalaman mengembangkan aplikasi manajemen kavling tanah dan sistem akuntansi di CV Royal Tanjung, serta pengembangan backend dan website company profile di DWP Group dan PT Bumi Rejo Abadi menggunakan teknologi modern seperti Node.js, React.js, Laravel, dan PostgreSQL.
            </p>
            <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-800/80">
              <div className="flex items-center gap-2 text-slate-300 text-sm">
                <CheckCircle2 className="w-5 h-5 text-cyan-400" /> Cepat Beradaptasi
              </div>
              <div className="flex items-center gap-2 text-slate-300 text-sm">
                <CheckCircle2 className="w-5 h-5 text-cyan-400" /> Teamwork & Komunikasi Aktif
              </div>
              <div className="flex items-center gap-2 text-slate-300 text-sm">
                <CheckCircle2 className="w-5 h-5 text-cyan-400" /> Problem Solver
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Karier & Pengalaman
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Pengalaman Kerja & Magang</h2>
          <p className="text-slate-400 mt-2">Jejak profesional dalam membangun sistem berskala perusahaan.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {experiences.map((exp, idx) => (
            <div key={idx} className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between relative group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-colors" />

              <div>
                {exp.images && exp.images.length > 0 && (
                  <div className="mb-6 grid grid-cols-2 gap-3">
                    {exp.images.map((img, imgIdx) => (
                      <div key={imgIdx} className="rounded-2xl overflow-hidden border border-slate-800 aspect-video bg-slate-950 relative">
                        <img
                          src={img}
                          alt={`${exp.company} documentation ${imgIdx + 1}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold">
                    {exp.type}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1.5 font-medium">
                    <Calendar className="w-4 h-4 text-cyan-400" /> {exp.period}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                <h4 className="text-cyan-400 font-medium text-sm mb-4">{exp.company}</h4>

                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {exp.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800">
                {exp.tags.map((tag, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-800/80 text-slate-300 text-xs font-medium border border-slate-700/50">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Keahlian & Teknologi
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Stack & Tools yang Dikuasai</h2>
          <p className="text-slate-400 mt-2">Teknologi modern yang digunakan untuk menciptakan produk digital yang andal.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {skills.map((skill, idx) => {
            const Icon = skill.icon;
            return (
              <div key={idx} className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900 transition-all flex flex-col items-center text-center group">
                <div className="p-3.5 rounded-2xl bg-cyan-500/10 text-cyan-400 mb-4 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-white transition-all shadow-lg shadow-cyan-500/10">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-white text-sm mb-1">{skill.name}</h3>
                <span className="text-xs text-slate-400 font-medium">{skill.category}</span>
                <span className="mt-2 px-2 py-0.5 rounded text-[10px] bg-slate-800 text-cyan-400 border border-slate-700">
                  {skill.level}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Portofolio Projek
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Projek Unggulan</h2>
          <p className="text-slate-400 mt-2">Beberapa karya dan sistem nyata yang pernah saya kembangkan.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between group">
              <div>
                {project.images && project.images.length > 0 && (
                  <div className="mb-4 rounded-2xl overflow-hidden border border-slate-800 aspect-video bg-slate-950 relative">
                    <img
                      src={project.images[0]}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold">
                    {project.category}
                  </span>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-cyan-400 hover:bg-slate-700 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-cyan-400 mb-3">{project.client}</p>

                <p className="text-slate-300 text-xs leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[11px] font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Certifications Section */}
      <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
              Pendidikan
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-8">Latar Belakang Akademik</h2>

            <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 relative">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold">
                  Sep 2021 - Aug 2025
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold">
                  GPA: 3.67 / 4.00
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Telkom University Surabaya</h3>
              <h4 className="text-cyan-400 font-medium text-sm mb-4">S1 Sistem Informasi (Information Systems)</h4>
              <p className="text-slate-300 text-sm mb-6">
                Aktif dalam kegiatan organisasi teknologi seperti Coder Organization, Application Developer Member, serta ECCITS. Aktif mengikuti pengembangan aplikasi web & mobile.
              </p>
            </div>
          </div>

          {/* Certifications & Awards */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
              Sertifikat & Penghargaan
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-8">Pencapaian Profesional</h2>

            <div className="space-y-4">
              {certificates.map((cert, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 shrink-0 mt-1">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-1">
                      <h3 className="font-bold text-white text-sm sm:text-base">{cert.title}</h3>
                      <span className="text-xs text-slate-400 shrink-0 font-medium">{cert.date}</span>
                    </div>
                    <p className="text-xs font-medium text-cyan-400 mb-2">{cert.issuer}</p>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{cert.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/80 to-slate-950 border border-slate-800 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent pointer-events-none" />

          <div className="max-w-2xl mx-auto relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
              Mari Terhubung
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Tertarik Berkolaborasi atau Merekrut?</h2>
            <p className="text-slate-400 text-sm sm:text-base mb-8">
              Saya selalu terbuka untuk peluang baru, diskusi teknologi, maupun proyek pengembangan web & mobile. Jangan ragu untuk menghubungi saya melalui kontak di bawah ini.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
              <a
                href="mailto:rochmatwahy@gmail.com"
                className="px-6 py-3.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition-all flex items-center gap-2 shadow-lg shadow-cyan-500/25"
              >
                <Mail className="w-4 h-4" /> rochmatwahy@gmail.com
              </a>
              <a
                href="tel:+6287853172660"
                className="px-6 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all flex items-center gap-2 border border-slate-700"
              >
                <Phone className="w-4 h-4 text-cyan-400" /> +62 878 5317 2660
              </a>
            </div>

            <div className="flex items-center justify-center gap-4 pt-6 border-t border-slate-800/80">
              <a
                href="https://github.com/wahyuex"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 transition-all flex items-center gap-2 text-sm font-medium"
              >
                <Globe className="w-5 h-5" /> GitHub /wahyuex
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-slate-900 bg-slate-950 text-center text-slate-500 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Rochmat Wahyu Prayogi. All rights reserved.</p>
          <p className="text-xs text-slate-600">Built with Next.js, TypeScript & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
