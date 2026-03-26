"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [user, setUser] = useState<any>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const loggedUser = localStorage.getItem("user");
    if (loggedUser) setUser(JSON.parse(loggedUser));
    else setUser(null);
    setIsMenuOpen(false); // Sayfa değişince menüyü kapat
  }, [pathname]);

  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <nav className="bg-white border-b border-gray-100 shadow-sm p-4 sticky top-0 z-[110] text-black">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4">
        
        {/* LOGO */}
        <Link href="/" className="text-2xl font-black text-blue-600 tracking-tighter italic">
          PREMIUM RENT
        </Link>

        {/* ORTA LİNKLER */}
        <div className="hidden md:flex gap-8 font-bold text-gray-400 uppercase text-[10px] tracking-widest">
          <Link href="/" className="hover:text-blue-600 transition text-black">Ana Sayfa</Link>
          <Link href="/rentals" className="hover:text-blue-600 transition text-black">Araçlar</Link>
          <Link href="/about" className="hover:text-blue-600 transition text-black">Hakkımızda</Link>
          <Link href="/contact" className="hover:text-blue-600 transition text-black">İletişim</Link>
        </div>

        {/* SAĞ TARAF */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              {/* ADMİN BUTONU (Dışarıda) */}
              {user.role === "admin" && (
                <Link href="/admin" className="bg-orange-500 text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-orange-600 transition shadow-lg shadow-orange-100">
                  Yönetim Paneli
                </Link>
              )}

              {/* PROFİL DROPDOWN */}
              <div className="relative">
                <button 
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex items-center gap-3 bg-gray-50 border border-gray-100 p-1.5 pr-4 rounded-full hover:bg-gray-100 transition shadow-sm"
                >
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-black">
                    {user.name[0].toUpperCase()}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-tight text-gray-700">{user.name}</span>
                  <span className={`text-[8px] transition-transform ${isMenuOpen ? 'rotate-180' : ''}`}>▼</span>
                </button>

                {isMenuOpen && (
                  <div className="absolute right-0 top-12 w-52 bg-white rounded-[2rem] shadow-2xl border border-gray-50 py-3 z-[120] overflow-hidden animate-in fade-in zoom-in duration-200">
                    <Link href="/profile" className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition text-xs font-bold text-gray-600 text-black">👤 Profilim</Link>
                    <Link href="/profile/history" className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition text-xs font-bold text-gray-600 text-black">🚗 Kiraladıklarım</Link>
                    <Link href="/profile/settings" className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition text-xs font-bold text-gray-600 text-black">⚙️ Ayarlar</Link>
                    <button onClick={logout} className="w-full flex items-center gap-3 px-6 py-3 hover:bg-red-50 transition text-xs font-bold text-red-500 border-t border-gray-50 mt-2">🚪 Çıkış Yap</button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex gap-4">
              <Link href="/login" className="font-bold text-gray-700 text-sm mt-2 text-black">Giriş</Link>
              <Link href="/register" className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold text-sm">Üye Ol</Link>
            </div>
          )}
        </div>

      </div>
    </nav>
  );
}