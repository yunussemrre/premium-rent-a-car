# 🏎️ Premium Rent-A-Car — Araç Kiralama Portalı

Next.js 15, TypeScript ve MongoDB altyapısı ile geliştirilmiş; kurumsal bir araç kiralama şirketinin operasyonel süreçlerini ve müşteri deneyimini uçtan uca yöneten kapsamlı bir web platformudur.

---

## Öne Çıkan Özellikler

### Müşteri Deneyimi
- **Dinamik Filtreleme:** Marka, lokasyon (şube), şanzıman, yakıt türü ve fiyat aralığına göre anlık araç arama ve listeleme.
- **Gelişmiş Profil Paneli:** Kiralama geçmişi, favori araçlar ve hesap ayarlarının tek bir panelden yönetimi.
- **Favoriler Sistemi:** Beğenilen araçların gerçek zamanlı (real-time) olarak listeye eklenip çıkarılması.
- **Yorum ve Puanlama:** Tamamlanan kiralamalar sonrası araç bazlı yıldızlama ve geri bildirim sistemi.
- **Güvenli Checkout:** İnteraktif takvim entegrasyonu ile tarih seçimi ve sanal kart ödeme akışı simülasyonu.

### 🔑 Yönetim Paneli (Admin)
- **Filo Yönetimi:** Cloudinary API entegrasyonu ile görsel yükleme destekli araç ekleme, güncelleme ve silme (CRUD) operasyonları.
- **Müşteri Takibi:** Kayıtlı kullanıcıların profil, rezervasyon ve iletişim verilerinin merkezi kontrolü.
- **Veri Analitiği (BI):** Recharts kütüphanesi ile ciro, doluluk oranları ve araç performanslarının grafiksel gösterimi.
- **Operasyon Merkezi:** Aktif kiralamaların takibi ve araç teslim alma süreçlerinin yönetimi.

---

## 🛠️ Teknoloji Yığını (Tech Stack)

| Kategori | Teknoloji |
| :--- | :--- |
| **Framework** | Next.js 15 (App Router) |
| **Programlama Dili** | TypeScript |
| **Veritabanı & ORM/ODM** | MongoDB Atlas (Cloud) & Mongoose |
| **Stil / UI** | Tailwind CSS |
| **Medya Yönetimi** | Cloudinary API (Direct Upload) |
| **Bildirim Servisi** | Nodemailer (E-posta Entegrasyonu) |
| **Veri Görselleştirme** | Recharts |

---

## 📈 Performans Optimizasyonu

Geliştirme sürecinde ağ gecikmelerini (*latency*) minimize etmek adına bulut altyapısı **Frankfurt (Europe)** bölgesine optimize edilmiş; veri tabanı sorgu optimizasyonları ve doğru önbellekleme stratejileriyle veri erişim süreleri **30 saniye seviyelerinden ~150 milisaniye bandına** düşürülmüştür.

---

## ⚙️ Kurulum ve Yerel Çalıştırma

Projeyi yerel geliştirme ortamınızda çalıştırmak için aşağıdaki adımları izleyin:

### 1. Depoyu klonlayın:
```bash
git clone [https://github.com/yunussemrre/premium-rent-a-car.git](https://github.com/yunussemrre/premium-rent-a-car.git)
cd premium-rent-a-car
2. Bağımlılıkları yükleyin:
Bash
npm install
3. Ortam değişkenlerini yapılandırın:
Ana dizinde .env.local adında bir dosya oluşturun ve gerekli konfigürasyonları ekleyin (referans için .env.example dosyasını inceleyebilirsiniz):

Kod snippet'i
MONGODB_URI=your_mongodb_connection_string
NEXTAUTH_SECRET=your_auth_secret
NEXTAUTH_URL=http://localhost:3000

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

EMAIL_SERVER_USER=your_email@example.com
EMAIL_SERVER_PASSWORD=your_email_password
4. Geliştirme sunucusunu başlatın:
Bash
npm run dev
Tarayıcınızda http://localhost:3000 adresine giderek uygulamayı görüntüleyebilirsiniz.