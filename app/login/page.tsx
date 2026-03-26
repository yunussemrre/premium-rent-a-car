"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    const user = await res.json();

    if (res.ok) {
    
      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "admin") {
        router.push("/admin"); // Admin ise admin sayfasına
      } else {
        router.push("/rentals"); // Kullanıcı ise araç kiralama sayfasına
      }
    } else {
      alert("Giriş başarısız: " + user.error);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 text-black">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-xl w-96">
        <h1 className="text-2xl font-bold mb-6 text-center text-blue-600">Araç Kiralama Giriş</h1>
        <input
          type="email" placeholder="E-posta"
          className="w-full p-3 border rounded-xl mb-4"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password" placeholder="Şifre"
          className="w-full p-3 border rounded-xl mb-6"
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="text-right mb-6">
          <Link href="/forgot-password" className="text-sm font-bold text-gray-400 hover:text-blue-600 transition">
            Şifremi Unuttum?
          </Link>
        </div>

        <button className="w-full bg-blue-600 text-white p-3 rounded-xl font-bold hover:bg-blue-700">
          Giriş Yap
        </button>
        <p className="text-xs text-gray-400 mt-4 text-center">
          Admin için: admin@test.com / 123
        </p>
      </form>
    </main>
  );
}