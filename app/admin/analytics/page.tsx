"use client";
import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useRouter } from "next/navigation";

export default function AnalyticsPage() {
  const [cars, setCars] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/cars").then(res => res.json()).then(data => setCars(data));
  }, []);

  const barData = cars.map(car => ({
    name: car.brand + " " + car.model,
    ciro: car.totalPaid || 0
  })).filter(item => item.ciro > 0);

  const pieData = [
    { name: "Müsait", value: cars.filter(c => c.isAvailable).length },
    { name: "Kirada", value: cars.filter(c => !c.isAvailable).length }
  ];
  const COLORS = ['#2563eb', '#f97316'];
  const totalCiro = cars.reduce((acc, curr) => acc + (curr.totalPaid || 0), 0);

  return (
    <main className="min-h-screen bg-white text-black p-10 font-sans">
      <div className="max-w-6xl mx-auto text-black">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-black uppercase italic tracking-tighter">Finansal Analiz</h1>
          <button onClick={() => router.back()} className="text-xs font-black uppercase underline tracking-widest">Geri Dön</button>
        </div>

        <div className="bg-blue-600 p-10 rounded-[3rem] text-white mb-10 shadow-2xl shadow-blue-200">
           <p className="text-xs font-black uppercase tracking-widest opacity-70">Toplam Brüt Kazanç</p>
           <h2 className="text-6xl font-black mt-2 tracking-tighter">{totalCiro.toLocaleString()} TL</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-gray-50 p-8 rounded-[3rem] h-96">
            <h3 className="text-xs font-black uppercase mb-8 text-gray-400">Araç Bazlı Performans</h3>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" hide />
                <Tooltip cursor={{fill: '#e2e8f0'}} contentStyle={{borderRadius: '15px', border: 'none'}} />
                <Bar dataKey="ciro" fill="#2563eb" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-gray-50 p-8 rounded-[3rem] h-96 flex flex-col items-center">
            <h3 className="text-xs font-black uppercase mb-4 text-gray-400 self-start">Filo Durum Dağılımı</h3>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} innerRadius={70} outerRadius={90} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex gap-6 text-[10px] font-black uppercase mt-4">
              <span className="text-blue-600">● Müsait</span>
              <span className="text-orange-500">● Kirada</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}