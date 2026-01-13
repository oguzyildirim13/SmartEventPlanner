const db = require('./config/db');

const testEvents = [
    {
        title: 'Neon Geceler Festivali',
        description: 'Şehrin en parlak ışıkları altında unutulmaz bir müzik deneyimi. DJ performansları, ışık şovları ve daha fazlası.',
        category: 'Müzik',
        event_date: '2026-02-15 21:00:00',
        location_name: 'KüçükÇiftlik Park, İstanbul',
        location_lat: 41.0463,
        location_lng: 28.9937
    },
    {
        title: 'Modern Sanat Atölyesi',
        description: 'Kendi sanat eserinizi yaratın! Profesyonel eğitmenler eşliğinde akrilik boya ve kolaj tekniklerini öğrenin.',
        category: 'Sanat',
        event_date: '2026-02-20 14:00:00',
        location_name: 'İstanbul Modern, İstanbul',
        location_lat: 41.0263,
        location_lng: 28.9819
    },
    {
        title: 'Yapay Zeka Zirvesi 2026',
        description: 'Geleceğin teknolojilerini keşfedin. Sektör liderleri ile tanışın ve yapay zeka dünyasındaki son gelişmeleri öğrenin.',
        category: 'Teknoloji',
        event_date: '2026-03-10 09:00:00',
        location_name: 'Lütfi Kırdar Kongre Merkezi, İstanbul',
        location_lat: 41.0468,
        location_lng: 28.9898
    },
    {
        title: 'Boğazda Yoga ve Meditasyon',
        description: 'Güne zinde başlayın. Boğaz manzarası eşliğinde yoga ve meditasyon seansı.',
        category: 'Spor',
        event_date: '2026-04-05 07:00:00',
        location_name: 'Bebek Parkı, İstanbul',
        location_lat: 41.0763,
        location_lng: 29.0437
    },
    {
        title: 'Gastronomi Festivali',
        description: 'Dünya mutfaklarından lezzetler, ünlü şeflerle workshoplar ve tadım etkinlikleri.',
        category: 'Eğitim',
        event_date: '2026-05-12 11:00:00',
        location_name: 'Zorlu PSM, İstanbul',
        location_lat: 41.0663,
        location_lng: 29.0177
    }
];

async function seed() {
    try {
        // Get a user ID (assuming user with ID 1 or 2 exists, otherwise use 1)
        const [users] = await db.execute('SELECT id FROM users LIMIT 1');
        let userId = 1;
        if (users.length > 0) {
            userId = users[0].id;
        } else {
            console.log('No users found. Creating a dummy user...');
            const [res] = await db.execute('INSERT INTO users (username, email, password) VALUES (?, ?, ?)', ['admin', 'admin@example.com', '$2a$10$X7.']);
            userId = res.insertId;
        }

        console.log(`Seeding events for User ID: ${userId}...`);

        for (const event of testEvents) {
            await db.execute(`
                INSERT INTO events (title, description, category, event_date, location_name, location_lat, location_lng, creator_id) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `, [event.title, event.description, event.category, event.event_date, event.location_name, event.location_lat, event.location_lng, userId]);
        }

        console.log('✅ 5 Test events added successfully!');
        process.exit(0);
    } catch (err) {
        console.error('❌ Seeding failed:', err);
        process.exit(1);
    }
}

seed();
