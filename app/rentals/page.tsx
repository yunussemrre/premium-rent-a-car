"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function RentalsPage() {
  const [cars, setCars] = useState<any[]>([]);
  const [allComments, setAllComments] = useState<any[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const router = useRouter();

  const [searchTerm, setSearchTerm] = useState("");
  const [vites, setVites] = useState("Hepsi");
  const [yakit, setYakit] = useState("Hepsi");
  const [location, setLocation] = useState("Hepsi"); // Şube Filtresi
  const [maxPrice, setMaxPrice] = useState(10000);
  const [view, setView] = useState("all");

  const fetchData = async () => {
    try {
      const carRes = await fetch("/api/cars");
      const carData = await carRes.json();
      setCars(Array.isArray(carData) ? carData : []);

      const commentRes = await fetch("/api/comments");
      const commentData = await commentRes.json();
      setAllComments(Array.isArray(commentData) ? commentData : []);
    } catch (error) { console.error(error); }
  };

  useEffect(() => {
    fetchData();
    const loggedUser = localStorage.getItem("user");
    if (loggedUser) setCurrentUser(JSON.parse(loggedUser));
  }, []);

  const getRatingData = (carId: string) => {
    const carComments = allComments.filter(c => c.carId === carId);
    if (carComments.length === 0) return null;
    const totalPuan = carComments.reduce((acc, curr) => acc + curr.rating, 0);
    return { avg: (totalPuan / carComments.length).toFixed(1), count: carComments.length };
  };

  const toggleFavorite = async (carId: string) => {
    if (!currentUser) return alert("Giriş yap kral!");
    const res = await fetch("/api/auth/favorites", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: currentUser.email, carId }) });
    if (res.ok) {
      const data = await res.json();
      const updatedUser = { ...currentUser, favorites: data.favorites };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setCurrentUser(updatedUser);
    }
  };

  // --- GELİŞMİŞ FİLTRELEME MANTIĞI (DÜZELTİLDİ) ---
  const filteredCars = cars.filter(car => {
    // Arama Kontrolü
    const matchesSearch = car.brand?.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Vites ve Yakıt Kontrolü
    const matchesVites = vites === "Hepsi" || car.transmission === vites;
    const matchesYakit = yakit === "Hepsi" || car.fuelType === yakit;
    
    // LOKASYON KONTROLÜ (Garantili Eşleşme)
    // Trim ve harf kontrolü ekledik ki boşluklar sorun çıkarmasın
    const matchesLocation = location === "Hepsi" || 
      (car.location && car.location.trim() === location.trim());

    // Fiyat Kontrolü
    const matchesPrice = car.pricePerDay <= maxPrice;
    
    // Görünüm Kontrolü
    const isMine = view === "all" ? true : car.rentedBy === currentUser?.email;

    return matchesSearch && matchesVites && matchesYakit && matchesLocation && matchesPrice && isMine;
  });

  return (
    <main className="min-h-screen bg-[#F8F9FA] text-black flex flex-col md:flex-row font-sans">
      
      {/* SOL FİLTRE PANELİ */}
      <aside className="w-full md:w-80 bg-white border-r border-gray-100 p-8 md:sticky md:top-20 md:h-[calc(100vh-80px)] overflow-y-auto">
        <h2 className="text-2xl font-black uppercase italic tracking-tighter text-blue-600 mb-8 border-b-4 border-blue-50 w-fit pb-1">Filtrele</h2>
        
        <div className="space-y-6">
          {/* LOKASYON SEÇİMİ (Admin ile aynı değerler) */}
          <div>
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Teslimat Şubesi</label>
            <select 
              className="w-full mt-2 p-4 bg-gray-50 border-none rounded-2xl text-sm font-bold outline-none cursor-pointer" 
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            >
              <option value="Hepsi">Tüm Şubeler</option>
              <option value="İstanbul Havalimanı">İstanbul Havalimanı</option>
              <option value="Ankara Esenboğa">Ankara Esenboğa</option>
              <option value="İzmir Adnan Menderes">İzmir Adnan Menderes</option>
              <option value="Antalya Merkez">Antalya Merkez</option>
            </select>
          </div>

          <input type="text" placeholder="Marka Ara..." className="w-full p-4 bg-gray-50 rounded-2xl text-sm font-bold outline-none" onChange={(e) => setSearchTerm(e.target.value)} />
          
          <select className="w-full p-4 bg-gray-50 rounded-2xl text-sm font-bold outline-none" onChange={(e) => setVites(e.target.value)}>
            <option value="Hepsi">Tüm Vitesler</option>
            <option value="Otomatik">Otomatik</option>
            <option value="Manuel">Manuel</option>
          </select>

          <div>
            <div className="flex justify-between text-[10px] font-black text-gray-400 mb-2 uppercase">
              <span>Max Bütçe</span>
              <span className="text-blue-600 font-bold">{maxPrice.toLocaleString()} TL</span>
            </div>
            <input type="range" min="500" max="10000" step="100" value={maxPrice} className="w-full accent-blue-600" onChange={(e) => setMaxPrice(Number(e.target.value))} />
          </div>
          
          <button onClick={() => window.location.reload()} className="w-full py-4 bg-black text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition">Sıfırla</button>
        </div>
      </aside>

      {/* SAĞ ARAÇ LİSTESİ */}
      <section className="flex-1 p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10">
          {filteredCars.map(car => {
            const rating = getRatingData(car._id);
            return (
              <div key={car._id} className="bg-white rounded-[3rem] overflow-hidden shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-500 group">
                <div className="h-60 relative overflow-hidden">
                  <img src={car.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" alt={car.brand} />
                  
                  {/* LOKASYON ETİKETİ */}
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-black uppercase text-blue-600 shadow-sm z-20 border border-blue-50">
                    📍 {car.location || "Merkez"}
                  </div>

                  <button onClick={() => toggleFavorite(car._id)} className="absolute top-6 right-6 w-12 h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-xl z-20 transition hover:scale-110">
                    <span className="text-xl">{currentUser?.favorites?.includes(car._id) ? "❤️" : "🤍"}</span>
                  </button>
                </div>

                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-black uppercase italic tracking-tighter text-gray-800">{car.brand} {car.model}</h3>
                      {rating ? (
                        <div className="flex items-center gap-1 mt-1 text-yellow-500 font-black text-xs">
                          <span>★ {rating.avg}</span>
                          <span className="text-gray-300 font-bold ml-1 text-[10px]">({rating.count} Yorum)</span>
                        </div>
                      ) : <p className="text-[9px] text-gray-300 font-bold uppercase mt-1 italic">Puan Yok</p>}
                    </div>
                  </div>

                  <div className="flex justify-between items-center border-t border-gray-50 pt-8">
                    <div>
                      <p className="text-3xl font-black text-blue-600">{car.pricePerDay.toLocaleString()} TL</p>
                      <p className="text-[9px] font-black text-gray-300 uppercase">Günlük Bedel</p>
                    </div>
                    <button onClick={() => router.push(`/rentals/${car._id}`)} className="bg-black text-white px-8 py-4 rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 transition shadow-xl shadow-gray-200">Detaylar</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}