"use client";
import { useEffect, useState } from "react";

export default function FavoritesPage() {
    const [favorites, setFavorites] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user") || "{}");
        fetch("/api/cars")
            .then(res => res.json())
            .then(data => {
                const myFavs = data.filter((car: any) => user.favorites?.includes(car._id));
                setFavorites(myFavs);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="text-black font-bold italic">Yükleniyor...</div>;

    return (
        <div className="space-y-8 text-black">
            <h1 className="text-3xl font-black uppercase italic tracking-tighter">Beğendiklerim</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {favorites.length === 0 ? (
                    <p className="text-gray-400 font-bold italic">Henüz bir aracı beğenmediniz.</p>
                ) : (
                    favorites.map(car => (
                        <div key={car._id} className="bg-white p-6 rounded-[2rem] shadow-sm flex gap-6 items-center border border-pink-50">
                            <img src={car.imageUrl} className="w-32 h-20 object-cover rounded-2xl" />
                            <div>
                                <h3 className="text-lg font-black uppercase tracking-tight">{car.brand} {car.model}</h3>
                                <p className="text-pink-600 font-bold">{car.pricePerDay} TL</p>
                                <button className="text-[10px] font-black uppercase mt-2 text-gray-400 hover:text-red-500 underline transition">Favorilerden Çıkar</button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}