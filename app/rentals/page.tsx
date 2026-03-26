"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function RentalsPage() {
  const [cars, setCars] = useState<any[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const router = useRouter();

  // --- FİLTRE STATE'LERİ ---
  const [searchTerm, setSearchTerm] = useState("");
  const [vites, setVites] = useState("Hepsi");
  const [yakit, setYakit] = useState("Hepsi");
  const [maxPrice, setMaxPrice] = useState(10000);
  const [view, setView] = useState("all");

  // 1. ARAÇLARI GÜVENLİ ÇEKME
  const fetchCars = async () => {
    try {
      const res = await fetch("/api/cars");
      const data = await res.json();
      // Koruma: Gelen veri liste değilse boş dizi yap
      setCars(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Araçlar yüklenemedi:", error);
      setCars([]);
    }
  };

  useEffect(() => {
    fetchCars();
    const loggedUser = localStorage.getItem("user");
    if (loggedUser) {
      setCurrentUser(JSON.parse(loggedUser));
    }
  }, []);

  // 2. FAVORİ TOGGLE FONKSİYONU
  const toggleFavorite = async (carId: string) => {
    if (!currentUser) return alert("Favorilere eklemek için giriş yapmalısın kral!");

    try {
      const res = await fetch("/api/auth/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: currentUser.email, carId }),
      });

      if (res.ok) {
        const data = await res.json();
        const updatedUser = { ...currentUser, favorites: data.favorites };
        localStorage.setItem("user", JSON.stringify(updatedUser));
        setCurrentUser(updatedUser); // Kalbin anında dolması için state güncelliyoruz
      }
    } catch (err) {
      console.error("Favori hatası:", err);
    }
  };

  // 3. GELİŞMİŞ FİLTRELEME MANTIĞI (Güvenli)
  const filteredCars = (Array.isArray(cars) ? cars : []).filter(car => {
    const matchesSearch = car.brand?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesVites = vites === "Hepsi" || car.transmission === vites;
    const matchesYakit = yakit === "Hepsi" || car.fuelType === yakit;
    const matchesPrice = car.pricePerDay <= maxPrice;
    const isMine = view === "all" ? true : car.rentedBy === currentUser?.email;

    return matchesSearch && matchesVites && matchesYakit && matchesPrice && isMine;
  });

  return (
    <main className="min-h-screen bg-[#F8F9FA] text-black flex flex-col md:flex-row font-sans">

      {/* SOL TARAF: FİLTRELEME PANELİ (Sticky) */}
      <aside className="w-full md:w-80 bg-white border-r border-gray-100 p-8 md:sticky md:top-20 md:h-[calc(100vh-80px)] overflow-y-auto">
        <div className="mb-10">
          <h2 className="text-2xl font-black uppercase italic tracking-tighter text-blue-600">Filtrele</h2>
          <div className="h-1 w-10 bg-blue-600 mt-1"></div>
        </div>

        <div className="space-y-8">
          {/* Marka Arama */}
          <div>
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Marka Ara</label>
            <input
              type="text" placeholder="BMW, Mercedes..."
              className="w-full mt-2 p-4 bg-gray-50 border-none rounded-2xl text-sm font-bold outline-none focus:ring-2 ring-blue-500 transition"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Vites Seçimi */}
          <div>
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Şanzıman</label>
            <select
              className="w-full mt-2 p-4 bg-gray-50 border-none rounded-2xl text-sm font-bold outline-none cursor-pointer appearance-none"
              onChange={(e) => setVites(e.target.value)}
            >
              <option value="Hepsi">Tüm Vitesler</option>
              <option value="Otomatik">Otomatik</option>
              <option value="Manuel">Manuel</option>
            </select>
          </div>

          {/* Yakıt Seçimi */}
          <div>
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Yakıt Tipi</label>
            <select
              className="w-full mt-2 p-4 bg-gray-50 border-none rounded-2xl text-sm font-bold outline-none cursor-pointer appearance-none"
              onChange={(e) => setYakit(e.target.value)}
            >
              <option value="Hepsi">Tüm Yakıtlar</option>
              <option value="Dizel">Dizel</option>
              <option value="Benzin">Benzin</option>
              <option value="Elektrik">Elektrik</option>
              <option value="Hibrit">Hibrit</option>
            </select>
          </div>

          {/* Fiyat Slider */}
          <div>
            <div className="flex justify-between items-end mb-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Max Fiyat</label>
              <span className="text-blue-600 font-black text-sm">{maxPrice.toLocaleString()} TL</span>
            </div>
            <input
              type="range" min="500" max="10000" step="100"
              value={maxPrice}
              className="w-full accent-blue-600 cursor-pointer h-1.5 bg-gray-100 rounded-lg appearance-none"
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </div>

          <button
            onClick={() => window.location.reload()}
            className="w-full py-4 bg-gray-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-black transition shadow-lg active:scale-95"
          >
            Sıfırla
          </button>
        </div>
      </aside>

      {/* SAĞ TARAF: ARAÇ LİSTESİ */}
      <section className="flex-1 p-6 md:p-12">

        {/* Üst Bar */}
        <div className="flex flex-wrap justify-between items-center mb-12 gap-6">
          <div className="bg-gray-200 p-1.5 rounded-2xl flex shadow-inner">
            <button onClick={() => setView("all")} className={`px-8 py-2.5 rounded-xl text-[10px] font-black transition-all ${view === 'all' ? 'bg-white text-blue-600 shadow-xl' : 'text-gray-500'}`}>TÜM ARAÇLAR</button>
            <button onClick={() => setView("mine")} className={`px-8 py-2.5 rounded-xl text-[10px] font-black transition-all ${view === 'mine' ? 'bg-white text-blue-600 shadow-xl' : 'text-gray-500'}`}>KİRALADIKLARIM</button>
          </div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{filteredCars.length} Model Bulundu</p>
        </div>

        {/* Araç Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10">
          {filteredCars.map(car => (
            <div key={car._id} className="bg-white rounded-[3rem] overflow-hidden shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-500 group">

              {/* Resim Alanı */}
              <div className="h-60 relative overflow-hidden">
                <img src={car.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" alt={car.brand} />

                {/* Kalp Butonu */}
                <button
                  onClick={() => toggleFavorite(car._id)}
                  className="absolute top-6 right-6 w-12 h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition active:scale-90 z-20"
                >
                  <span className="text-xl">
                    {currentUser?.favorites?.includes(car._id) ? "❤️" : "🤍"}
                  </span>
                </button>

                {/* Doluluk Durumu */}
                {!car.isAvailable && (
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-[3px] flex items-center justify-center z-10">
                    <span className="bg-red-600 text-white px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl">Kiralandı</span>
                  </div>
                )}
              </div>

              {/* Detay Alanı */}
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-black uppercase italic tracking-tighter text-gray-800">{car.brand} {car.model}</h3>
                    <p className="text-[10px] font-bold text-gray-400 uppercase mt-1 tracking-widest">{car.year} EDITION</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-8">
                  <div className="bg-gray-50 p-3 rounded-2xl text-center">
                    <p className="text-[8px] font-black text-gray-400 uppercase">Vites</p>
                    <p className="text-[10px] font-bold text-gray-700">{car.transmission}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-2xl text-center">
                    <p className="text-[8px] font-black text-gray-400 uppercase">Yakıt</p>
                    <p className="text-[10px] font-bold text-gray-700">{car.fuelType || 'Dizel'}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-2xl text-center">
                    <p className="text-[8px] font-black text-gray-400 uppercase">Kilometre</p>
                    <p className="text-[10px] font-bold text-gray-700">{car.mileage.toLocaleString()}</p>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-gray-50 pt-8">
                  <div>
                    <p className="text-3xl font-black text-blue-600">{car.pricePerDay.toLocaleString()} TL</p>
                    <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest">Günlük Bedel</p>
                  </div>
                  <button
                    onClick={() => router.push(`/rentals/${car._id}`)}
                    className="bg-black text-white px-8 py-4 rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 transition shadow-xl active:scale-95 shadow-gray-200"
                  >
                    Detaylar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}