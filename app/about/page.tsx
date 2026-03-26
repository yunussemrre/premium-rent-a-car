export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white text-black py-20 px-10">
            <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-5xl font-black mb-10 text-blue-600 tracking-tighter uppercase">Biz Kimiz?</h1>
                <p className="text-xl text-gray-600 leading-relaxed mb-12">
                    2024 yılında kurulan <strong>PREMIUM RENT</strong>, Türkiye'nin en genç ve dinamik araç kiralama platformudur.
                    Amacımız, sadece bir araç değil, konforlu bir yolculuk deneyimi sunmaktır.
                    Teknolojiyi ve lüksü bir araya getirerek, kiralama sürecini saniyeler içine sığdırıyoruz.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
                    <div className="p-8 bg-gray-50 rounded-3xl">
                        <h3 className="text-4xl font-black text-blue-600 mb-2">500+</h3>
                        <p className="font-bold text-gray-500 uppercase text-xs">Aktif Araç</p>
                    </div>
                    <div className="p-8 bg-gray-50 rounded-3xl">
                        <h3 className="text-4xl font-black text-blue-600 mb-2">10K+</h3>
                        <p className="font-bold text-gray-500 uppercase text-xs">Mutlu Müşteri</p>
                    </div>
                    <div className="p-8 bg-gray-50 rounded-3xl">
                        <h3 className="text-4xl font-black text-blue-600 mb-2">24/7</h3>
                        <p className="font-bold text-gray-500 uppercase text-xs">Canlı Destek</p>
                    </div>
                </div>
            </div>
        </main>
    );
}