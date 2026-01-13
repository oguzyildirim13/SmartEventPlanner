const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
};

const events = [
    // Müzik
    {
        title: "Yaz Gecesi Caz Konseri",
        description: "Boğaz'ın eşsiz manzarası eşliğinde unutulmaz bir caz gecesi. Dünyaca ünlü caz sanatçılarının sahne alacağı bu etkinlikte müziğe doyacaksınız.",
        category: "Müzik",
        event_date: "2025-07-15 21:00:00",
        location_name: "Cemil Topuzlu Açıkhava Tiyatrosu, İstanbul",
        latitude: 41.0461,
        longitude: 28.9903
    },
    {
        title: "Rock Festivali 2025",
        description: "Türkiye'nin en büyük rock grupları bir arada! 3 gün sürecek festivalde kamp alanı, yiyecek stantları ve sınırsız eğlence sizi bekliyor.",
        category: "Müzik",
        event_date: "2025-08-20 14:00:00",
        location_name: "Kilyos Sahili, İstanbul",
        latitude: 41.2511,
        longitude: 29.0340
    },
    {
        title: "Klasik Müzik Akşamları",
        description: "Tarihi atmosferde klasik müzik dinletisi. Bach, Mozart ve Beethoven'ın eserleriyle ruhunuzu dinlendirin.",
        category: "Müzik",
        event_date: "2025-06-10 20:00:00",
        location_name: "Aya İrini Müzesi, İstanbul",
        latitude: 41.0096,
        longitude: 28.9811
    },
    {
        title: "Elektronik Müzik Zirvesi",
        description: "Dünyaca ünlü DJ'lerin performanslarıyla sabaha kadar dans etmeye hazır olun. Işık şovları ve görsel efektlerle büyüleyici bir atmosfer.",
        category: "Müzik",
        event_date: "2025-09-05 22:00:00",
        location_name: "Zorlu PSM, İstanbul",
        latitude: 41.0660,
        longitude: 29.0173
    },
    {
        title: "Akustik Gitar Gecesi",
        description: "Sakin ve huzurlu bir akşam için akustik gitar performansları. Yerli sanatçıların en sevilen şarkılarını akustik yorumlarıyla dinleyin.",
        category: "Müzik",
        event_date: "2025-05-25 19:30:00",
        location_name: "Kadıköy Sahne, İstanbul",
        latitude: 40.9901,
        longitude: 29.0254
    },

    // Sanat
    {
        title: "Modern Sanat Sergisi Açılışı",
        description: "Çağdaş sanatın önde gelen isimlerinin eserlerinin sergileneceği açılış kokteyli. Sanatçılarla tanışma fırsatı.",
        category: "Sanat",
        event_date: "2025-06-01 18:00:00",
        location_name: "İstanbul Modern, İstanbul",
        latitude: 41.0264,
        longitude: 28.9827
    },
    {
        title: "Sokak Fotoğrafçılığı Atölyesi",
        description: "İstanbul'un tarihi sokaklarında fotoğraf çekmenin inceliklerini öğrenin. Profesyonel fotoğrafçılar eşliğinde pratik yapma imkanı.",
        category: "Sanat",
        event_date: "2025-05-15 10:00:00",
        location_name: "Balat, İstanbul",
        latitude: 41.0317,
        longitude: 28.9482
    },
    {
        title: "Heykel ve Seramik Workshop",
        description: "Kendi seramiklerinizi tasarlayın ve üretin. Başlangıç seviyesindeki katılımcılar için uygun, keyifli bir atölye çalışması.",
        category: "Sanat",
        event_date: "2025-07-08 13:00:00",
        location_name: "Karaköy Atölye, İstanbul",
        latitude: 41.0245,
        longitude: 28.9774
    },
    {
        title: "Tiyatro Festivali: Hamlet",
        description: "Shakespeare'in ölümsüz eseri Hamlet, modern bir yorumla sahnede. Usta oyuncuların performansıyla büyüleyici bir tiyatro deneyimi.",
        category: "Sanat",
        event_date: "2025-10-12 20:30:00",
        location_name: "Harbiye Muhsin Ertuğrul Sahnesi, İstanbul",
        latitude: 41.0468,
        longitude: 28.9899
    },
    {
        title: "Dijital Sanat Gösterisi",
        description: "Teknoloji ve sanatın buluştuğu interaktif bir sergi. Yapay zeka destekli sanat eserlerini keşfedin.",
        category: "Sanat",
        event_date: "2025-11-20 11:00:00",
        location_name: "X Media Art Museum, İstanbul",
        latitude: 41.0398,
        longitude: 29.0012
    },

    // Eğitim
    {
        title: "Yapay Zeka ve Gelecek Konferansı",
        description: "Yapay zekanın iş dünyasını ve günlük hayatı nasıl değiştireceği üzerine uzman konuşmacıların katılımıyla gerçekleşecek konferans.",
        category: "Eğitim",
        event_date: "2025-09-15 09:00:00",
        location_name: "İstanbul Kongre Merkezi, İstanbul",
        latitude: 41.0456,
        longitude: 28.9915
    },
    {
        title: "Girişimcilik 101 Semineri",
        description: "Kendi işini kurmak isteyenler için temel girişimcilik eğitimi. İş planı hazırlama, yatırım bulma ve pazarlama stratejileri.",
        category: "Eğitim",
        event_date: "2025-06-20 14:00:00",
        location_name: "Kolektif House Levent, İstanbul",
        latitude: 41.0782,
        longitude: 29.0123
    },
    {
        title: "Yabancı Dil Öğrenme Teknikleri",
        description: "Hızlı ve etkili dil öğrenme yöntemleri üzerine pratik ipuçları. Polyglot eğitmenlerden tavsiyeler.",
        category: "Eğitim",
        event_date: "2025-05-30 18:30:00",
        location_name: "Taksim Kütüphanesi, İstanbul",
        latitude: 41.0369,
        longitude: 28.9851
    },
    {
        title: "Kodlama Kampı: Python'a Giriş",
        description: "Hiç kodlama bilmeyenler için yoğunlaştırılmış Python eğitimi. Temel programlama mantığı ve veri analizi uygulamaları.",
        category: "Eğitim",
        event_date: "2025-08-05 10:00:00",
        location_name: "İTÜ Teknokent, İstanbul",
        latitude: 41.1084,
        longitude: 29.0267
    },
    {
        title: "Kişisel Gelişim ve Liderlik",
        description: "İçinizdeki lideri keşfedin. Etkili iletişim, takım yönetimi ve motivasyon teknikleri üzerine interaktif bir eğitim.",
        category: "Eğitim",
        event_date: "2025-10-05 13:00:00",
        location_name: "Wyndham Grand Kalamış, İstanbul",
        latitude: 40.9785,
        longitude: 29.0368
    },

    // Teknoloji
    {
        title: "Blockchain ve Kripto Zirvesi",
        description: "Finansın geleceği blockchain teknolojileri ve kripto paralar üzerine derinlemesine analizler ve panel tartışmaları.",
        category: "Teknoloji",
        event_date: "2025-11-10 09:30:00",
        location_name: "Swissotel The Bosphorus, İstanbul",
        latitude: 41.0428,
        longitude: 29.0003
    },
    {
        title: "Oyun Geliştirme Hackathonu",
        description: "48 saat sürecek oyun geliştirme maratonu. Takımını kur, oyununu geliştir ve büyük ödülü kazan!",
        category: "Teknoloji",
        event_date: "2025-07-25 18:00:00",
        location_name: "Gaming Istanbul Fuar Alanı, İstanbul",
        latitude: 41.0025,
        longitude: 28.9784
    },
    {
        title: "Siber Güvenlik Konferansı",
        description: "Dijital dünyadaki tehditler ve korunma yöntemleri. Etik hackerlar ve güvenlik uzmanlarından sunumlar.",
        category: "Teknoloji",
        event_date: "2025-09-22 10:00:00",
        location_name: "Grand Cevahir Hotel, İstanbul",
        latitude: 41.0635,
        longitude: 28.9882
    },
    {
        title: "Robotik Kodlama Yarışması",
        description: "Lise ve üniversite öğrencileri için robotik kodlama yarışması. Kendi robotunu tasarla ve parkuru tamamla.",
        category: "Teknoloji",
        event_date: "2025-06-15 11:00:00",
        location_name: "Tübitak Bilim Merkezi, Kocaeli",
        latitude: 40.7933,
        longitude: 29.4278
    },
    {
        title: "Tech Talks: Geleceğin Teknolojileri",
        description: "Sektör liderleriyle teknoloji sohbetleri. Metaverse, 5G, IoT ve daha fazlası hakkında vizyoner konuşmalar.",
        category: "Teknoloji",
        event_date: "2025-12-01 19:00:00",
        location_name: "DasDas, İstanbul",
        latitude: 40.9945,
        longitude: 29.1087
    }
];

async function seed() {
    try {
        const connection = await mysql.createConnection(dbConfig);
        console.log('Connected to database.');

        // 1. Clear existing data (Order matters for FK constraints)
        await connection.execute('DELETE FROM participants');
        await connection.execute('DELETE FROM events');
        await connection.execute('DELETE FROM users');
        console.log('Cleared existing events, participants, and users.');

        // 2. Create a default organizer user
        const hashedPassword = await bcrypt.hash('password123', 10);
        const [userRes] = await connection.execute(
            'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
            ['Etkinlik Organizatörü', 'info@smartevent.com', hashedPassword]
        );
        const userId = userRes.insertId;
        console.log(`Created organizer user with ID: ${userId}`);

        // 3. Insert events
        for (const event of events) {
            await connection.execute(`
                INSERT INTO events (title, description, category, event_date, location_name, location_lat, location_lng, creator_id) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `, [event.title, event.description, event.category, event.event_date, event.location_name, event.latitude, event.longitude, userId]);
        }
        console.log(`Inserted ${events.length} realistic events.`);

        await connection.end();
        console.log('Seeding completed successfully.');

    } catch (err) {
        console.error('Error seeding data:', err);
    }
}

seed();
