# Smart Event Planner

Smart Event Planner, kullanıcıların etkinlikleri keşfetmesini, oluşturmasını ve yönetmesini sağlayan modern bir web uygulamasıdır.

## Özellikler

- **Etkinlik Keşfi:** Müzik, Sanat, Eğitim ve Teknoloji gibi kategorilere göre etkinlikleri filtreleyin.
- **Detaylı Görünüm:** Etkinliklerin konumunu harita üzerinde görün, hava durumu tahminlerini inceleyin.
- **Kullanıcı Yönetimi:** Kayıt olun, giriş yapın ve profilinizi düzenleyin.
- **Etkinlik Oluşturma:** Kendi etkinliklerinizi oluşturun ve katılımcıları yönetin.
- **Biletlerim:** Katıldığınız etkinlikleri görüntüleyin.
- **Responsive Tasarım:** Masaüstü ve mobil cihazlarla uyumlu modern arayüz.

## Kurulum

Projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları izleyin:

1. **Gereksinimler:**
   - Node.js (v14 veya üzeri)
   - MySQL Veritabanı

2. **Kurulum:**
   ```bash
   # Bağımlılıkları yükleyin
   npm install
   ```

3. **Veritabanı Ayarları:**
   - `.env` dosyasını oluşturun ve veritabanı bilgilerinizi girin:
     ```
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=sifreniz
     DB_NAME=finalproject_db
     JWT_SECRET=gizli_anahtariniz
     PORT=3000
     ```
   - Veritabanı şemasını yükleyin:
     ```bash
     mysql -u root -p < schema.sql
     ```

4. **Örnek Veriler (Opsiyonel):**
   - Veritabanını örnek verilerle doldurmak için:
     ```bash
     node seed_data.js
     ```

5. **Çalıştırma:**
   ```bash
   node server.js
   ```
   Tarayıcınızda `http://localhost:3000` adresine gidin.

## Teknolojiler

- **Backend:** Node.js, Express.js
- **Veritabanı:** MySQL
- **Frontend:** HTML5, CSS3, Tailwind CSS, JavaScript
- **Harita:** Leaflet.js
- **Hava Durumu:** Open-Meteo API

## Lisans

Bu proje MIT lisansı ile lisanslanmıştır.
