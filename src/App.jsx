import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Bell,
  Shield,
  Zap,
  Smartphone,
  ArrowRight,
} from "lucide-react";

export default function NotifpayLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const features = [
    {
      icon: "🛍️",
      title: "Kelola Produk UMKM",
      description:
        "Tambahkan dan kelola produk bisnis Anda dengan mudah. Atur katalog, harga, dan detail produk dalam satu dashboard.",
    },
    {
      icon: "📱",
      title: "Generate QRIS Otomatis",
      description:
        "Buat QRIS untuk setiap produk secara otomatis. Customer dapat langsung scan dan bayar tanpa ribet.",
    },
    {
      icon: "💰",
      title: "Terima Pembayaran Digital",
      description:
        "Customer bayar via QRIS dari berbagai e-wallet, internet banking, dan aplikasi pembayaran lainnya.",
    },
    {
      icon: "📲",
      title: "Notifikasi WhatsApp Instan",
      description:
        "Begitu customer bayar, Anda langsung dapat notifikasi di WhatsApp. Tidak ada pembayaran yang terlewat!",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Daftar & Tambah Produk",
      description:
        "Daftar akun Notifpay dan tambahkan produk UMKM Anda dengan detail lengkap seperti nama, harga, dan deskripsi.",
      icon: "🛍️",
      color: "from-purple-500 to-blue-500",
    },
    {
      number: "02",
      title: "Generate QRIS Produk",
      description:
        "Sistem otomatis membuat QRIS unik untuk setiap produk. Customer tinggal scan untuk melihat detail dan melakukan pembayaran.",
      icon: "📱",
      color: "from-blue-500 to-cyan-500",
    },
    {
      number: "03",
      title: "Customer Bayar via QRIS",
      description:
        "Customer scan QRIS, pilih metode pembayaran (e-wallet/mobile banking), dan selesaikan transaksi dengan mudah.",
      icon: "💰",
      color: "from-cyan-500 to-green-500",
    },
    {
      number: "04",
      title: "Terima Notifikasi WhatsApp",
      description:
        "Setelah pembayaran berhasil, Anda langsung mendapat notifikasi lengkap di WhatsApp tentang transaksi tersebut!",
      icon: "📲",
      color: "from-green-500 to-purple-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrollY > 50
            ? "bg-purple-900/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg flex items-center justify-center">
                <Bell className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">Notifpay</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#features"
                className="text-purple-200 hover:text-white transition-colors"
              >
                Fitur
              </a>
              <a
                href="#how-it-works"
                className="text-purple-200 hover:text-white transition-colors"
              >
                Cara Kerja
              </a>
              <a
                href="#about"
                className="text-purple-200 hover:text-white transition-colors"
              >
                Tentang
              </a>
              <button
                onClick={() =>
                  window.open("https://notifpay-v2.vercel.app/", "_blank")
                }
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-2 rounded-full transition-all duration-300 transform hover:scale-105"
              >
                Buka Aplikasi
              </button>
            </div>

            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-purple-900/95 backdrop-blur-md">
            <div className="px-4 py-2 space-y-2">
              <a
                href="#features"
                className="block text-purple-200 hover:text-white py-2"
              >
                Fitur
              </a>
              <a
                href="#how-it-works"
                className="block text-purple-200 hover:text-white py-2"
              >
                Cara Kerja
              </a>
              <a
                href="#about"
                className="block text-purple-200 hover:text-white py-2"
              >
                Tentang
              </a>
              <button
                onClick={() =>
                  window.open("https://notifpay-v2.vercel.app/", "_blank")
                }
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-full mt-4"
              >
                Buka Aplikasi
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              UMKM Digital
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                {" "}
                Terdepan
              </span>
            </h1>
            <p className="text-xl text-purple-200 mb-8 max-w-3xl mx-auto leading-relaxed">
              Platform lengkap untuk UMKM: Kelola produk, generate QRIS, terima
              pembayaran, dan dapatkan notifikasi WhatsApp instan saat customer
              bayar.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
              <button
                onClick={() =>
                  window.open("https://notifpay-v2.vercel.app/", "_blank")
                }
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Mulai Jualan Digital
                <ArrowRight className="inline w-5 h-5 ml-2" />
              </button>
              <button className="border-2 border-purple-400 text-purple-200 hover:bg-purple-400 hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300">
                Lihat Demo
              </button>
            </div>

            {/* Hero Image/Mockup */}
            <div className="relative max-w-4xl mx-auto">
              <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-8 shadow-2xl">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-bold">WA</span>
                      </div>
                      <span className="text-white font-semibold">
                        Notifikasi WhatsApp
                      </span>
                    </div>
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  </div>
                  <div className="space-y-3">
                    {[
                      "💰 Pembayaran Berhasil! Kopi Arabica - Rp 25.000",
                      "🛍️ Produk: Tas Rajut - Terjual Rp 150.000",
                      "📱 QRIS Payment: Keripik Singkong - Rp 15.000",
                    ].map((notification, index) => (
                      <div
                        key={index}
                        className="bg-green-500/20 border border-green-400/30 rounded-lg p-4 flex items-center space-x-3 transform hover:scale-102 transition-transform"
                      >
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-green-100">{notification}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 text-center">
                    <span className="text-green-300 text-sm">
                      ✅ Semua pembayaran QRIS langsung masuk WhatsApp!
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-900/20 via-purple-900/20 to-green-900/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Mengapa UMKM Butuh Notifpay?
            </h2>
            <p className="text-xl text-purple-200 max-w-2xl mx-auto">
              Dari masalah nyata UMKM hingga solusi yang tepat sasaran
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Problem */}
            <div className="bg-red-500/10 backdrop-blur-md border border-red-500/30 rounded-2xl p-8 hover:bg-red-500/20 transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-2xl">😰</span>
                </div>
                <h3 className="text-2xl font-bold text-red-300">
                  Masalah UMKM Saat Ini
                </h3>
              </div>
              <ul className="space-y-4 text-red-200">
                <li className="flex items-start">
                  <span className="text-red-400 mr-3 mt-1">❌</span>
                  <span>
                    <strong>Tidak tahu kapan customer bayar</strong> - Harus
                    manual cek rekening berkali-kali
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3 mt-1">❌</span>
                  <span>
                    <strong>Kehilangan orderan</strong> - Telat konfirmasi
                    karena tidak sadar ada pembayaran
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3 mt-1">❌</span>
                  <span>
                    <strong>Susah track QRIS</strong> - Tidak tahu produk mana
                    yang dibayar customer
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3 mt-1">❌</span>
                  <span>
                    <strong>Customer komplain</strong> - Lama direspon karena
                    tidak tahu sudah bayar
                  </span>
                </li>
              </ul>
            </div>

            {/* Solution */}
            <div className="bg-green-500/10 backdrop-blur-md border border-green-500/30 rounded-2xl p-8 hover:bg-green-500/20 transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-2xl">🎉</span>
                </div>
                <h3 className="text-2xl font-bold text-green-300">
                  Solusi Notifpay
                </h3>
              </div>
              <ul className="space-y-4 text-green-200">
                <li className="flex items-start">
                  <span className="text-green-400 mr-3 mt-1">✅</span>
                  <span>
                    <strong>Notifikasi WhatsApp instan</strong> - Langsung tahu
                    begitu customer bayar via QRIS
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3 mt-1">✅</span>
                  <span>
                    <strong>Otomatis 24/7</strong> - Tidak perlu cek manual,
                    sistem bekerja sendiri
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3 mt-1">✅</span>
                  <span>
                    <strong>Detail lengkap</strong> - Tahu produk apa, berapa
                    harga, dan kapan dibayar
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3 mt-1">✅</span>
                  <span>
                    <strong>Respon cepat</strong> - Langsung konfirmasi ke
                    customer, tingkatkan kepuasan
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Center Arrow */}
          <div className="flex justify-center my-8">
            <div className="bg-gradient-to-r from-red-500 to-green-500 rounded-full p-4 animate-bounce">
              <ArrowRight className="w-8 h-8 text-white transform rotate-90 lg:rotate-0" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/30">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Kenapa Notifpay Berbeda?
          </h2>
          <p className="text-xl text-purple-200 mb-12 max-w-2xl mx-auto">
            Dibangun khusus untuk menyelesaikan masalah nyata UMKM Indonesia
          </p>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                100%
              </div>
              <h3 className="text-white font-semibold mb-2">Real-time</h3>
              <p className="text-purple-200 text-sm">
                Notifikasi langsung tanpa delay
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
                &lt; 3
              </div>
              <h3 className="text-white font-semibold mb-2">Menit Setup</h3>
              <p className="text-purple-200 text-sm">
                Langsung pakai, tanpa ribet
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-4">
                24/7
              </div>
              <h3 className="text-white font-semibold mb-2">Monitoring</h3>
              <p className="text-purple-200 text-sm">
                Bekerja otomatis setiap saat
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-5xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-4">
                0
              </div>
              <h3 className="text-white font-semibold mb-2">
                Transaksi Terlewat
              </h3>
              <p className="text-purple-200 text-sm">
                Semua pembayaran terpantau
              </p>
            </div>
          </div>

          {/* Call to Action in Stats */}
          <div className="mt-12">
            <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-md border border-purple-500/30 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Siap Mengatasi Masalah UMKM Anda?
              </h3>
              <p className="text-purple-200 mb-6">
                Jangan biarkan satu pembayaranpun terlewat. Mulai gunakan
                Notifpay sekarang!
              </p>
              <button
                onClick={() =>
                  window.open("https://notifpay-v2.vercel.app/", "_blank")
                }
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Coba Gratis Sekarang!
                <ArrowRight className="inline w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Fitur Lengkap untuk UMKM
            </h2>
            <p className="text-xl text-purple-200 max-w-2xl mx-auto">
              Semua yang dibutuhkan pelaku UMKM untuk jualan digital dengan
              sistem pembayaran QRIS
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-md border border-purple-500/30 rounded-xl p-6 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-purple-200">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Cara Kerja Notifpay
            </h2>
            <p className="text-xl text-purple-200 max-w-2xl mx-auto">
              Dari produk hingga notifikasi WhatsApp, semua otomatis dan mudah
            </p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-blue-500 via-cyan-500 to-green-500 transform -translate-y-1/2 opacity-30"></div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {steps.map((step, index) => (
                <div key={index} className="relative group">
                  {/* Step Card */}
                  <div className="bg-white/10 backdrop-blur-md border border-purple-500/30 rounded-2xl p-8 text-center hover:bg-white/20 transition-all duration-500 transform hover:-translate-y-4 hover:scale-105">
                    {/* Step Number */}
                    <div
                      className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-white font-bold text-xl shadow-lg`}
                    >
                      {step.number}
                    </div>

                    {/* Icon */}
                    <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                      {step.icon}
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-white mb-4">
                      {step.title}
                    </h3>
                    <p className="text-purple-200 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Connecting Arrow for Desktop */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-purple-400 z-20">
                      <ArrowRight className="w-8 h-8" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Call to Action */}
            <div className="text-center mt-16">
              <button
                onClick={() =>
                  window.open("https://notifpay-v2.vercel.app/", "_blank")
                }
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Cobain Notifpay Sekarang!
                <ArrowRight className="inline w-5 h-5 ml-2" />
              </button>
              <p className="text-purple-300 mt-4 text-sm">
                Gratis untuk UMKM • Setup dalam 5 menit • Langsung dapat
                WhatsApp
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-8">
            Tentang Notifpay
          </h2>
          <div className="bg-white/10 backdrop-blur-md border border-purple-500/30 rounded-2xl p-8 lg:p-12">
            <p className="text-lg text-purple-200 leading-relaxed mb-6">
              <strong className="text-white">Notifpay</strong> adalah platform
              inovatif yang dirancang khusus untuk{" "}
              <strong className="text-white">UMKM Indonesia</strong>
              dalam mengelola bisnis digital. Dengan fitur lengkap mulai dari
              manajemen produk, generate QRIS otomatis, hingga notifikasi
              WhatsApp real-time saat ada pembayaran masuk.
            </p>
            <p className="text-lg text-purple-200 leading-relaxed">
              Kami memahami kebutuhan{" "}
              <strong className="text-white">pelaku UMKM</strong> yang ingin{" "}
              <strong className="text-white">
                tidak melewatkan satupun transaksi
              </strong>
              . Dengan Notifpay, setiap kali customer bayar via QRIS, Anda
              langsung dapat notifikasi lengkap di WhatsApp.
              <strong className="text-white">
                {" "}
                Simple, efektif, dan terpercaya!
              </strong>
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Siap Tingkatkan Bisnis UMKM Anda?
          </h2>
          <p className="text-xl text-purple-200 mb-8">
            Rasakan kemudahan mengelola bisnis UMKM dengan teknologi terdepan.
            Kelola produk, terima pembayaran QRIS, dan dapatkan notifikasi
            WhatsApp instan!
          </p>
          <button
            onClick={() =>
              window.open("https://notifpay-v2.vercel.app/", "_blank")
            }
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Mulai Jualan dengan Notifpay
            <ArrowRight className="inline w-5 h-5 ml-2" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-purple-500/30 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg flex items-center justify-center">
                  <Bell className="w-5 h-5 text-white" />
                </div>
                <span className="text-2xl font-bold text-white">Notifpay</span>
              </div>
              <p className="text-purple-200 max-w-md">
                Platform terdepan untuk UMKM Indonesia. Kelola produk, terima
                pembayaran QRIS, dapat notifikasi WhatsApp instan.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Produk</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-purple-200 hover:text-white transition-colors"
                  >
                    Fitur UMKM
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-purple-200 hover:text-white transition-colors"
                  >
                    QRIS Generator
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-purple-200 hover:text-white transition-colors"
                  >
                    WhatsApp Notifikasi
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-purple-200 hover:text-white transition-colors"
                  >
                    Dashboard
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Bantuan</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-purple-200 hover:text-white transition-colors"
                  >
                    Cara Pakai
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-purple-200 hover:text-white transition-colors"
                  >
                    Tutorial QRIS
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-purple-200 hover:text-white transition-colors"
                  >
                    Dukungan
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-purple-200 hover:text-white transition-colors"
                  >
                    Kontak
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-purple-500/30 mt-12 pt-8 text-center">
            <p className="text-purple-200">
              &copy; 2025 Notifpay - Platform UMKM Digital Indonesia. Seluruh
              hak cipta dilindungi.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
