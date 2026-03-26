"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();

    const logout = () => {
        localStorage.removeItem("user");
        window.location.href = "/";
    };

    const menuItems = [
        { name: "Genel Bakış", path: "/profile", icon: "👤" },
        { name: "Kiraladıklarım", path: "/profile/history", icon: "🚗" },
        { name: "Hesap Ayarları", path: "/profile/settings", icon: "⚙️" },
        { name: "Favorilerim", path: "/profile/favorites", icon: "❤️" }
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex text-black">
            {/* SOL SİDEBAR */}
            <aside className="w-64 bg-white border-r border-gray-100 flex flex-col p-6 sticky top-0 h-screen">
                <h2 className="text-xl font-black mb-10 text-blue-600 tracking-tighter uppercase italic">Hesabım</h2>

                <nav className="flex-1 space-y-2">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={`flex items-center gap-3 p-4 rounded-2xl font-bold text-sm transition ${pathname === item.path ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:bg-gray-50 hover:text-blue-600'
                                }`}
                        >
                            <span>{item.icon}</span> {item.name}
                        </Link>
                    ))}
                </nav>

                <button
                    onClick={logout}
                    className="mt-auto flex items-center gap-3 p-4 rounded-2xl font-black text-xs uppercase tracking-widest text-red-500 hover:bg-red-50 transition"
                >
                    🚪 Çıkış Yap
                </button>
            </aside>

            {/* SAĞ İÇERİK ALANI */}
            <main className="flex-1 p-10 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}