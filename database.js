const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'talent_verse.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error connecting to SQLite database:', err.message);
  } else {
    console.log('Connected to the SQLite database.');
  }
});

db.serialize(() => {
  // Create Users Table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    firstName TEXT NOT NULL,
    lastName TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
  )`);

  // Create Tutors Table
  db.run(`CREATE TABLE IF NOT EXISTS tutors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    skill TEXT NOT NULL,
    rating REAL,
    experience TEXT,
    location TEXT,
    mode TEXT,
    price INTEGER,
    verified BOOLEAN,
    image TEXT
  )`, (err) => {
    if (!err) {
      // Seed Dummy Data if Table is empty
      db.get('SELECT COUNT(*) as count FROM tutors', (err, row) => {
        if (row && row.count === 0) {
          console.log("Seeding initial tutors data...");
          const stmt = db.prepare(`INSERT INTO tutors (name, skill, rating, experience, location, mode, price, verified, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
          
          const tutorsData = [
            ['Sarah Jenkins', 'Guitar', 4.9, '10 yrs', 'New York, USA', 'Online', 45, true, ''],
            ['Michael Chen', 'Piano', 4.8, '8 yrs', 'San Francisco', 'Online/Offline', 50, true, ''],
            ['Elena Rodriguez', 'Salsa Dance', 5.0, '12 yrs', 'Miami, USA', 'Offline', 40, true, ''],
            ['David Smith', 'Vocal Training', 4.7, '5 yrs', 'London, UK', 'Online', 35, false, ''],
            ['Aisha Khan', 'Painting', 4.9, '15 yrs', 'Toronto, CAN', 'Online', 30, true, ''],
            ['James Wilson', 'Tennis', 4.6, '7 yrs', 'Sydney, AUS', 'Offline', 60, true, '']
          ];
          
          tutorsData.forEach(t => {
            stmt.run(t);
          });
          stmt.finalize();
        }
      });
    }
  });

  // Create Bookings Table
  db.run(`CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    tutor_id INTEGER,
    date TEXT,
    status TEXT DEFAULT 'pending',
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(tutor_id) REFERENCES tutors(id)
  )`);
});

module.exports = db;
