"use client";
import { useEffect, useState } from "react";

export default function ProfileOverview() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const loggedUser = localStorage.getItem("user");
    if (loggedUser) setUser(JSON.parse(loggedUser));
  }, []);

  if (!user) return null;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black uppercase italic tracking-tighter">Genel Bakış</h1>
      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
        <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Hoş Geldin,</p>
        <h2 className="text-4xl font-black text-blue-600 mt-2">{user.name}</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
          <div className="bg-gray-50 p-4 rounded-2xl font-bold italic">📧 {user.email}</div>
          <div className="bg-gray-50 p-4 rounded-2xl font-bold italic">📞 {user.phone || 'Telefon eklenmemiş'}</div>
        </div>
      </div>
    </div>
  );
}