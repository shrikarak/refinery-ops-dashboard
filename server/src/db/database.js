
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./src/db/refinery.db', (err) => {
    if (err) {
        console.error(err.message);
    }
    console.log('Connected to the refinery database.');
});

const initDb = () => {
    db.serialize(() => {
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE,
            password TEXT,
            role TEXT
        )`);

        db.run(`CREATE TABLE IF NOT EXISTS equipment (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            type TEXT,
            location TEXT,
            status TEXT,
            last_maintenance_date DATE
        )`);

        db.run(`CREATE TABLE IF NOT EXISTS maintenance_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            equipment_id INTEGER,
            date DATE,
            notes TEXT,
            FOREIGN KEY (equipment_id) REFERENCES equipment(id)
        )`);

        db.run(`CREATE TABLE IF NOT EXISTS anomalies (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            equipment_id INTEGER,
            timestamp DATETIME,
            description TEXT,
            severity TEXT,
            FOREIGN KEY (equipment_id) REFERENCES equipment(id)
        )`);

        // Seed initial data
        const seedUsers = db.prepare("INSERT OR IGNORE INTO users (username, password, role) VALUES (?, ?, ?)");
        seedUsers.run('manager', 'password', 'manager');
        seedUsers.run('operator', 'password', 'operator');
        seedUsers.finalize();

        const seedEquipment = db.prepare("INSERT OR IGNORE INTO equipment (name, type, location, status, last_maintenance_date) VALUES (?, ?, ?, ?, ?)");
        seedEquipment.run('Pump-101', 'Centrifugal Pump', 'Sector A', 'Operational', '2026-03-15');
        seedEquipment.run('Compressor-203', 'Reciprocating Compressor', 'Sector B', 'Under Maintenance', '2026-03-20');
        seedEquipment.run('Distillation-Column-1', 'Distillation Column', 'Sector A', 'Operational', '2026-01-10');
        seedEquipment.finalize();
    });
};

module.exports = { db, initDb };
