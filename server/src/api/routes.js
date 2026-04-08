
const express = require('express');
const { db } = require('../db/database');
const router = express.Router();

// Auth
router.post('/login', (req, res) => {
    const { username, password } = req.body;
    db.get('SELECT * FROM users WHERE username = ? AND password = ?', [username, password], (err, user) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (user) {
            res.json({ message: 'Login successful', user });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    });
});

// Equipment
router.get('/equipment', (req, res) => {
    db.all('SELECT * FROM equipment', [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

router.post('/equipment', (req, res) => {
    const { name, type, location, status, last_maintenance_date } = req.body;
    db.run('INSERT INTO equipment (name, type, location, status, last_maintenance_date) VALUES (?, ?, ?, ?, ?)', [name, type, location, status, last_maintenance_date], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ id: this.lastID });
    });
});

router.put('/equipment/:id', (req, res) => {
    const { name, type, location, status, last_maintenance_date } = req.body;
    db.run('UPDATE equipment SET name = ?, type = ?, location = ?, status = ?, last_maintenance_date = ? WHERE id = ?', [name, type, location, status, last_maintenance_date, req.params.id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ changes: this.changes });
    });
});

router.delete('/equipment/:id', (req, res) => {
    db.run('DELETE FROM equipment WHERE id = ?', req.params.id, function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ changes: this.changes });
    });
});

// Maintenance Logs
router.get('/equipment/:id/logs', (req, res) => {
    db.all('SELECT * FROM maintenance_logs WHERE equipment_id = ?', [req.params.id], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

router.post('/equipment/:id/logs', (req, res) => {
    const { date, notes } = req.body;
    db.run('INSERT INTO maintenance_logs (equipment_id, date, notes) VALUES (?, ?, ?)', [req.params.id, date, notes], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ id: this.lastID });
    });
});

// Anomalies
router.get('/anomalies', (req, res) => {
    db.all('SELECT a.*, e.name as equipment_name FROM anomalies a JOIN equipment e ON a.equipment_id = e.id', [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

router.post('/anomalies', (req, res) => {
    const { equipment_id, description, severity } = req.body;
    db.run('INSERT INTO anomalies (equipment_id, timestamp, description, severity) VALUES (?, ?, ?, ?)', [equipment_id, new Date().toISOString(), description, severity], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ id: this.lastID });
    });
});

// Simulated anomaly detection for overdue maintenance
router.get('/anomalies/overdue', (req, res) => {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    db.all("SELECT * FROM equipment WHERE last_maintenance_date < ?", [thirtyDaysAgo.toISOString().split('T')[0]], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        const overdueAnomalies = rows.map(equipment => ({
            id: `overdue-${equipment.id}`,
            equipment_id: equipment.id,
            equipment_name: equipment.name,
            timestamp: new Date().toISOString(),
            description: `Maintenance is overdue since ${equipment.last_maintenance_date}`,
            severity: 'High'
        }));
        res.json(overdueAnomalies);
    });
});


module.exports = router;
