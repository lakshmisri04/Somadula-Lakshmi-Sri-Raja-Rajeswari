const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'talent_verse.sqlite');
const db = new sqlite3.Database(dbPath);

console.log('Updating top tutors with avatar images...');

const images = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=250&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=250&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=250&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=250&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=250&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=250&q=80'
];

db.serialize(() => {
  db.all('SELECT id FROM tutors', (err, rows) => {
    if (err) {
      console.error(err);
      return;
    }
    
    // For each tutor, assign an image from the array
    rows.forEach((row, index) => {
      const imageUrl = images[index % images.length];
      db.run('UPDATE tutors SET image = ? WHERE id = ?', [imageUrl, row.id], (err) => {
        if (err) console.error(err);
        else console.log(`Updated tutor ${row.id} with image`);
      });
    });
  });
});

setTimeout(() => {
  db.close();
  console.log('Update finished.');
}, 2000);
