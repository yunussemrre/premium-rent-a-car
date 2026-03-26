"use client";
import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      {/* Hero Section - Büyük Karşılama Alanı */}
      <section className="relative h-[80vh] flex items-center justify-center bg-slate-900 text-white overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=2070" 
          className="absolute inset-0 w-full h-full object-cover opacity-40" 
          alt="Luxury Car"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter">YOLCULUĞUNUZ <br/> <span className="text-blue-500">PREMIUM</span> BAŞLASIN</h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            En yeni model araçlar, en uygun fiyatlar ve 7/24 destek ile hayalindeki sürüşü şimdi keşfet.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/rentals" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition shadow-xl">
              Araçları Keşfet
            </Link>
            <Link href="/about" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-full font-bold text-lg transition">
              Hakkımızda
            </Link>
          </div>
        </div>
      </section>

      {/* Avantajlar Bölümü */}
      <section className="py-20 px-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div>
            <div className="text-4xl mb-4">🛡️</div>
            <h3 className="text-xl font-bold mb-2">Tam Sigorta</h3>
            <p className="text-gray-500 text-sm">Tüm araçlarımız full kasko ve sigorta kapsamındadır.</p>
          </div>
          <div>
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-2">Hızlı Teslimat</h3>
            <p className="text-gray-500 text-sm">Rezervasyon sonrası 15 dakikada aracınız kapınızda.</p>
          </div>
          <div>
            <div className="text-4xl mb-4">📍</div>
            <h3 className="text-xl font-bold mb-2">7/24 Destek</h3>
            <p className="text-gray-500 text-sm">Yolda kaldığınızda veya bir sorunuz olduğunda yanınızdayız.</p>
          </div>
        </div>
      </section>

      // app/page.tsx dosyasının içine, önceki bölümlerin (Hero ve Avantajlar) hemen altına ekle:

      {/* Nasıl Çalışır Bölümü */}
      <section className="py-20 bg-gray-50 px-10 text-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-center mb-16 uppercase tracking-tighter">3 Kolay Adımda Kirala</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative p-8 bg-white rounded-[2.5rem] shadow-sm">
              <span className="absolute -top-6 -left-6 w-12 h-12 bg-blue-600 text-white flex items-center justify-center rounded-full font-black text-xl">1</span>
              <h4 className="text-xl font-bold mb-3">Aracını Seç</h4>
              <p className="text-gray-500 text-sm">Geniş filomuzdan sana en uygun olanı saniyeler içinde bul.</p>
            </div>
            <div className="relative p-8 bg-white rounded-[2.5rem] shadow-sm">
              <span className="absolute -top-6 -left-6 w-12 h-12 bg-blue-600 text-white flex items-center justify-center rounded-full font-black text-xl">2</span>
              <h4 className="text-xl font-bold mb-3">Bilgilerini Gir</h4>
              <p className="text-gray-500 text-sm">Üyeliğini oluştur, güvenli ödeme adımına geç.</p>
            </div>
            <div className="relative p-8 bg-white rounded-[2.5rem] shadow-sm">
              <span className="absolute -top-6 -left-6 w-12 h-12 bg-blue-600 text-white flex items-center justify-center rounded-full font-black text-xl">3</span>
              <h4 className="text-xl font-bold mb-3">Keyfini Çıkar</h4>
              <p className="text-gray-500 text-sm">Aracın kapına gelsin veya ofisimizden teslim al.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Alt Bilgi */}
      <footer className="bg-white border-t py-12 px-10 text-center">
        <p className="font-black text-blue-600 text-xl mb-4">PREMIUM RENT A CAR</p>
        <div className="flex justify-center gap-6 text-gray-400 text-sm font-bold mb-6">
          <Link href="/">Ana Sayfa</Link>
          <Link href="/rentals">Araçlar</Link>
          <Link href="/about">Hakkımızda</Link>
        </div>
        <p className="text-gray-300 text-xs">© 2024 Tüm hakları saklıdır.</p>
      </footer>
    </main>
  );
}