import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8 px-10 text-black">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                {/* LOGO VE SLOGAN */}
                <div className="col-span-1 md:col-span-1">
                    <h2 className="text-2xl font-black text-blue-600 italic tracking-tighter mb-4">PREMIUM RENT</h2>
                    <p className="text-gray-400 text-sm font-medium leading-relaxed">
                        Türkiye'nin en lüks ve güvenilir araç kiralama platformu. Yolculuğunuz bizimle değer kazanır.
                    </p>
                </div>

                {/* HIZLI LİNKLER */}
                <div>
                    <h4 className="font-black uppercase text-xs tracking-[0.2em] mb-6 text-gray-300">Hızlı Menü</h4>
                    <ul className="space-y-4 text-sm font-bold">
                        <li><Link href="/" className="hover:text-blue-600 transition">Ana Sayfa</Link></li>
                        <li><Link href="/rentals" className="hover:text-blue-600 transition">Araçlar</Link></li>
                        <li><Link href="/about" className="hover:text-blue-600 transition">Hakkımızda</Link></li>
                    </ul>
                </div>

                {/* DESTEK */}
                <div>
                    <h4 className="font-black uppercase text-xs tracking-[0.2em] mb-6 text-gray-300">Destek</h4>
                    <ul className="space-y-4 text-sm font-bold">
                        <li><Link href="/contact" className="hover:text-blue-600 transition">İletişim</Link></li>
                        <li><Link href="/faq" className="hover:text-blue-600 transition">S.S.S</Link></li>
                        <li><Link href="/kvkk" className="hover:text-blue-600 transition">Gizlilik Politikası</Link></li>
                    </ul>
                </div>

                {/* BÜLTEN / ABONELİK */}
                <div>
                    <h4 className="font-black uppercase text-xs tracking-[0.2em] mb-6 text-gray-300">Bize Katıl</h4>
                    <div className="flex bg-gray-50 p-2 rounded-2xl border border-gray-100">
                        <input type="email" placeholder="E-posta adresin" className="bg-transparent border-none outline-none text-xs flex-1 px-2 font-bold" />
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">Kayıt</button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto border-t border-gray-50 pt-8 flex flex-wrap justify-between items-center gap-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                <p>© 2024 PREMIUM RENT A CAR. TÜM HAKLARI SAKLIDIR.</p>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-blue-600">Instagram</a>
                    <a href="#" className="hover:text-blue-600">Twitter</a>
                    <a href="#" className="hover:text-blue-600">LinkedIn</a>
                </div>
            </div>
        </footer>
    );
}