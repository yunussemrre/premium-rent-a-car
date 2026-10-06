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

  const fetchCars = async () => {
    try {
      const res = await fetch("/api/cars");
      const data = await res.json();
      setCars(Array.isArray(data) ? data : []);
    } catch (error) { setCars([]); }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/users");
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (error) { setUsers([]); }
  };

  useEffect(() => { fetchCars(); fetchUsers(); }, []);

  // DOSYADAN YÜKLEME (Cloudinary)
  const handleImageUpload = async (e: any) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const cloudName = "drazq4cuz";
    const uploadPreset = "rentacar_preset";
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", uploadPreset);

    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.secure_url) {
        setImageUrl(data.secure_url);
        alert("Resim yüklendi! ⚡");
      }
    } catch (err) { alert("Hata oluştu!"); }
    finally { setUploading(false); }
  };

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
        year: Number(data.year)
      }),
    });
    if (res.ok) { fetchCars(); e.target.reset(); setImageUrl(""); setActiveTab("cars"); alert("Araç Yayında!"); }
  };

  const deleteCar = async (id: string) => {
    if (confirm("Silinsin mi?")) {
      await fetch(`/api/cars/${id}`, { method: "DELETE" });
      fetchCars();
    }
  };

  const returnCar = async (id: string) => {
    await fetch(`/api/cars/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isAvailable: true, rentedBy: null, totalPaid: 0 }),
    });
    fetchCars();
  };

  return (
    <main className="min-h-screen bg-[#F8F9FA] text-black p-4 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-black uppercase italic tracking-tighter text-blue-600">Yönetim Paneli</h1>
          <button onClick={() => router.push("/admin/analytics")} className="bg-black text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-gray-800 transition shadow-lg">📊 Veri Analizi</button>
        </div>

        <div className="flex gap-2 mb-8 bg-gray-200 p-1.5 rounded-2xl w-fit">
          <button onClick={() => setActiveTab("cars")} className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase transition ${activeTab === 'cars' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'}`}>Araç Yönetimi</button>
          <button onClick={() => setActiveTab("users")} className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase transition ${activeTab === 'users' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'}`}>Müşteri Listesi</button>
          <button onClick={() => setActiveTab("add")} className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase transition ${activeTab === 'add' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-500'}`}>+ Yeni Araç Ekle</button>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden text-black">
          {activeTab === "cars" && (
            <div className="overflow-x-auto"><table className="w-full text-left">
              <thead><tr className="bg-gray-50 border-b border-gray-100"><th className="p-6 text-[10px] font-black uppercase text-gray-400">Araç Bilgisi</th><th className="p-6 text-[10px] font-black uppercase text-gray-400">Durum</th><th className="p-6 text-[10px] font-black uppercase text-gray-400 text-right">İşlem</th></tr></thead>
              <tbody>{cars.map(car => (
                <tr key={car._id} className="border-b border-gray-50 hover:bg-blue-50/20 transition"><td className="p-6 flex items-center gap-4 text-black"><img src={car.imageUrl} className="w-16 h-10 object-cover rounded-lg shadow-sm" /><div><p className="font-black uppercase text-xs tracking-tight">{car.brand} {car.model}</p><p className="text-[10px] text-blue-600 font-bold">{car.pricePerDay} TL</p></div></td><td className="p-6"><span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${car.isAvailable ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>{car.isAvailable ? "Müsait" : "Kirada"}</span></td><td className="p-6 text-right">{!car.isAvailable ? <button onClick={() => returnCar(car._id)} className="bg-green-600 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase">Teslim Al</button> : <button onClick={() => deleteCar(car._id)} className="text-red-500 font-black text-[10px] uppercase underline">Sil</button>}</td></tr>
              ))}</tbody></table></div>
          )}

          {activeTab === "users" && (
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{users.map(u => (
              <div key={u._id} className="bg-gray-50 p-6 rounded-3xl border border-gray-100"><p className="font-black uppercase text-sm tracking-tighter text-black">{u.name}</p><p className="text-[10px] text-blue-600 font-bold uppercase">{u.email}</p><p className="text-[10px] text-gray-400 font-bold mt-2">📞 {u.phone || '—'}</p></div>
            ))}</div>
          )}

          {activeTab === "add" && (
            <div className="p-12 max-w-4xl mx-auto">
              <form onSubmit={addCar} className="space-y-8 text-black">

                {/* YENİ RESİM ALANI */}
                <div className="bg-gray-50 p-8 rounded-[3rem] border-2 border-dashed border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div className="space-y-6">
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase mb-2 ml-1">Yöntem 1: Dosya Seç</p>
                      <input type="file" onChange={handleImageUpload} className="text-xs" />
                    </div>
                    <div className="relative flex justify-center text-[10px] uppercase font-black"><span className="bg-gray-50 px-2 text-gray-300">Veya</span></div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase mb-2 ml-1">Yöntem 2: Resim Linki Yapıştır</p>
                      <input type="text" placeholder="https://..." value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="w-full p-3 bg-white border border-gray-100 rounded-xl text-xs font-bold outline-none focus:ring-2 ring-blue-500" />
                    </div>
                  </div>
                  <div className="flex justify-center">
                    {imageUrl ? <img src={imageUrl} className="w-full h-40 object-cover rounded-[1.5rem] shadow-2xl border-4 border-white" /> : <div className="w-full h-40 bg-white rounded-[1.5rem] border-2 border-gray-100 flex items-center justify-center text-gray-200 font-black text-[10px] uppercase italic text-center p-4">{uploading ? "YÜKLENİYOR..." : "Önizleme Burada Görünecek"}</div>}
                  </div>
                </div>

                {/* DİĞER BİLGİLER */}
                <div className="grid grid-cols-2 gap-4">
                  <input name="brand" placeholder="Marka" className="p-4 bg-gray-50 rounded-2xl outline-none font-bold" required />
                  <input name="model" placeholder="Model" className="p-4 bg-gray-50 rounded-2xl outline-none font-bold" required />
                </div>
                <div>
                  <label className="text-[10px] font-black text-gray-300 ml-2 uppercase">Lokasyon / Şube</label>
                  <select name="location" className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-bold mt-1 cursor-pointer">
                    <option value="İstanbul Havalimanı">İstanbul Havalimanı</option>
                    <option value="Ankara Esenboğa">Ankara Esenboğa</option>
                    <option value="İzmir Adnan Menderes">İzmir Adnan Menderes</option>
                    <option value="Antalya Merkez">Antalya Merkez</option>
                  </select>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <input name="pricePerDay" type="number" placeholder="Fiyat" className="p-4 bg-gray-50 rounded-2xl outline-none font-bold" required />
                  <input name="year" type="number" placeholder="Yıl" className="p-4 bg-gray-50 rounded-2xl outline-none font-bold" required />
                  <input name="mileage" type="number" placeholder="KM" className="p-4 bg-gray-50 rounded-2xl outline-none font-bold" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <select name="transmission" className="p-4 bg-gray-50 rounded-2xl outline-none font-bold"><option value="Otomatik">Otomatik</option><option value="Manuel">Manuel</option></select>
                  <select name="fuelType" className="p-4 bg-gray-50 rounded-2xl outline-none font-bold"><option value="Dizel">Dizel</option><option value="Benzin">Benzin</option><option value="Elektrik">Elektrik</option></select>
                </div>
                <textarea name="description" placeholder="Kısa açıklama..." className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-medium" rows={3} />
                <button disabled={uploading || !imageUrl} className="w-full bg-blue-600 text-white p-6 rounded-[2.5rem] font-black uppercase tracking-[0.3em] shadow-xl hover:bg-blue-700 transition disabled:bg-gray-200">Aracı Sisteme Kaydet</button>
              </form>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}