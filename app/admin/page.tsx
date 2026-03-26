"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const [cars, setCars] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("cars");
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const router = useRouter();

  // 1. ARAÇLARI GÜVENLİ ÇEKME
  const fetchCars = async () => {
    try {
      const res = await fetch("/api/cars");
      const data = await res.json();
      // Veri dizi değilse boş dizi ata ki çökmesin
      setCars(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Araç çekme hatası:", error);
      setCars([]);
    }
  };

  // 2. KULLANICILARI GÜVENLİ ÇEKME
  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/users");
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Kullanıcı çekme hatası:", error);
      setUsers([]);
    }
  };

  useEffect(() => {
    fetchCars();
    fetchUsers();
  }, []);

  // 3. RESİM YÜKLEME (CLOUDINARY)
  const handleImageUpload = async (e: any) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.url) {
        setImageUrl(data.url);
        alert("Resim yüklendi!");
      }
    } catch (error) {
      alert("Resim yüklenirken hata oluştu.");
    } finally {
      setUploading(false);
    }
  };

  // 4. ARAÇ EKLEME
  const addCar = async (e: any) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const data = Object.fromEntries(fd);

    const res = await fetch("/api/cars", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        imageUrl,
        isAvailable: true,
        pricePerDay: Number(data.pricePerDay),
        mileage: Number(data.mileage),
        year: Number(data.year),
      }),
    });

    if (res.ok) {
      fetchCars();
      e.target.reset();
      setImageUrl("");
      setActiveTab("cars");
      alert("Araç başarıyla yayına alındı!");
    }
  };

  // 5. ARAÇ SİLME
  const deleteCar = async (id: string) => {
    if (!confirm("Bu aracı sistemden silmek istediğine emin misin?")) return;
    await fetch(`/api/cars/${id}`, { method: "DELETE" });
    fetchCars();
  };

  // 6. TESLİM ALMA (KİRADAN BOŞA ÇIKARMA)
  const returnCar = async (id: string) => {
    await fetch(`/api/cars/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isAvailable: true, rentedBy: null, totalPaid: 0 }),
    });
    fetchCars();
    alert("Araç teslim alındı ve tekrar yayına girdi.");
  };

  return (
    <main className="min-h-screen bg-[#F8F9FA] text-black p-4 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-10 bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
          <div>
            <h1 className="text-3xl font-black uppercase italic tracking-tighter text-blue-600">Premium Admin</h1>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Yönetim ve Operasyon Merkezi</p>
          </div>
          <button
            onClick={() => router.push("/admin/analytics")}
            className="bg-black text-white px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-800 transition shadow-xl shadow-gray-200"
          >
            📊 Veri Analizi
          </button>
        </div>

        {/* SEKME MENÜSÜ */}
        <div className="flex gap-2 mb-8 bg-gray-200 p-1.5 rounded-2xl w-fit mx-auto md:mx-0">
          <button onClick={() => setActiveTab("cars")} className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase transition ${activeTab === 'cars' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'}`}>Araç Yönetimi</button>
          <button onClick={() => setActiveTab("users")} className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase transition ${activeTab === 'users' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'}`}>Müşteri Listesi</button>
          <button onClick={() => setActiveTab("add")} className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase transition ${activeTab === 'add' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-500'}`}>+ Yeni Araç Ekle</button>
        </div>

        {/* İÇERİK PANELİ */}
        <div className="bg-white rounded-[3rem] shadow-2xl border border-gray-100 overflow-hidden">

          {/* TAB 1: ARAÇ LİSTESİ (TABLO) */}
          {activeTab === "cars" && (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="p-6 text-[10px] font-black uppercase text-gray-400">Araç Bilgisi</th>
                    <th className="p-6 text-[10px] font-black uppercase text-gray-400">Teknik Bilgi</th>
                    <th className="p-6 text-[10px] font-black uppercase text-gray-400 text-center">Durum</th>
                    <th className="p-6 text-[10px] font-black uppercase text-gray-400 text-right">İşlem</th>
                  </tr>
                </thead>
                <tbody>
                  {cars.map(car => (
                    <tr key={car._id} className="border-b border-gray-50 hover:bg-blue-50/10 transition">
                      <td className="p-6 flex items-center gap-4">
                        <img src={car.imageUrl} className="w-20 h-12 object-cover rounded-xl shadow-md border-2 border-white" />
                        <div>
                          <p className="font-black uppercase text-sm tracking-tight text-gray-800">{car.brand} {car.model}</p>
                          <p className="text-[10px] text-blue-600 font-bold">{car.pricePerDay} TL / GÜN</p>
                        </div>
                      </td>
                      <td className="p-6">
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">{car.transmission} • {car.fuelType}</p>
                        <p className="text-[10px] font-black text-gray-400 uppercase">{car.mileage.toLocaleString()} KM</p>
                      </td>
                      <td className="p-6 text-center">
                        <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${car.isAvailable ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-orange-50 text-orange-600 border border-orange-100'}`}>
                          {car.isAvailable ? "● Müsait" : "● Kirada"}
                        </span>
                        {!car.isAvailable && <p className="text-[8px] text-gray-300 mt-2 font-bold italic">{car.rentedBy}</p>}
                      </td>
                      <td className="p-6 text-right">
                        {!car.isAvailable ? (
                          <button onClick={() => returnCar(car._id)} className="bg-green-600 text-white px-5 py-2 rounded-xl text-[9px] font-black uppercase shadow-lg shadow-green-100 hover:scale-105 transition">Teslim Al</button>
                        ) : (
                          <button onClick={() => deleteCar(car._id)} className="text-red-500 hover:text-red-700 font-black text-[10px] uppercase underline tracking-[0.2em]">Sil</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* TAB 2: ÜYE LİSTESİ */}
          {activeTab === "users" && (
            <div className="p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {users.map(u => (
                <div key={u._id} className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100 flex items-center justify-between hover:bg-white hover:shadow-xl transition-all duration-300 group">
                  <div>
                    <p className="font-black uppercase text-sm tracking-tighter text-gray-800">{u.name}</p>
                    <p className="text-[10px] text-blue-600 font-bold uppercase">{u.email}</p>
                    <p className="text-[10px] text-gray-400 font-bold mt-2">📞 {u.phone || '—'}</p>
                  </div>
                  <span className="bg-white px-3 py-1 rounded-lg text-[8px] font-black uppercase shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">{u.role}</span>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: YENİ ARAÇ EKLEME FORMU */}
          {activeTab === "add" && (
            <div className="p-12 max-w-4xl mx-auto">
              <form onSubmit={addCar} className="space-y-8">
                {/* Resim Yükleme Alanı */}
                <div className="bg-gray-50 p-10 rounded-[3rem] border-2 border-dashed border-gray-200 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="text-center md:text-left">
                    <p className="text-sm font-black text-gray-400 uppercase mb-4 tracking-widest">Araç Görseli</p>
                    <input type="file" onChange={handleImageUpload} className="text-xs file:mr-4 file:py-2 file:px-6 file:rounded-full file:border-0 file:text-[10px] file:font-black file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer transition" />
                    {uploading && <p className="text-blue-600 font-black text-[10px] animate-pulse mt-4">BULUTA YÜKLENİYOR...</p>}
                  </div>
                  {imageUrl ? (
                    <img src={imageUrl} className="w-56 h-36 object-cover rounded-[2rem] shadow-2xl border-8 border-white" />
                  ) : (
                    <div className="w-56 h-36 bg-white rounded-[2rem] border-2 border-gray-100 flex items-center justify-center text-gray-200 font-black text-xs uppercase italic">Resim Yok</div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-black text-gray-300 ml-2 uppercase">Marka</label>
                    <input name="brand" placeholder="BMW, Audi, Fiat..." className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 ring-blue-500 font-bold mt-1" required />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-gray-300 ml-2 uppercase">Model</label>
                    <input name="model" placeholder="5.20d, A3, Egea..." className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 ring-blue-500 font-bold mt-1" required />
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div>
                    <label className="text-[10px] font-black text-gray-300 ml-2 uppercase">Fiyat (GÜN)</label>
                    <input name="pricePerDay" type="number" className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-bold mt-1" required />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-gray-300 ml-2 uppercase">Model Yılı</label>
                    <input name="year" type="number" className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-bold mt-1" required />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-gray-300 ml-2 uppercase">Kilometre</label>
                    <input name="mileage" type="number" className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-bold mt-1" required />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-gray-300 ml-2 uppercase">Vites</label>
                    <select name="transmission" className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-bold mt-1">
                      <option value="Otomatik">Otomatik</option>
                      <option value="Manuel">Manuel</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-black text-gray-300 ml-2 uppercase">Yakıt</label>
                    <select name="fuelType" className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-bold mt-1">
                      <option value="Dizel">Dizel</option>
                      <option value="Benzin">Benzin</option>
                      <option value="Elektrik">Elektrik</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-gray-300 ml-2 uppercase">Açıklama</label>
                    <input name="description" placeholder="Kısa tanıtım..." className="w-full p-4 bg-gray-50 rounded-2xl outline-none mt-1" />
                  </div>
                </div>

                <button
                  disabled={uploading || !imageUrl}
                  className="w-full bg-blue-600 text-white p-6 rounded-[2.5rem] font-black uppercase tracking-[0.3em] shadow-2xl shadow-blue-200 hover:bg-blue-700 transition active:scale-95 disabled:bg-gray-200 disabled:text-gray-400"
                >
                  Aracı Sisteme Kaydet ve Yayına Al
                </button>
              </form>
            </div>
          )}

        </div>
      </div>
    </main>
  );
}