const db = require('../database');

exports.getAllTutors = (req, res) => {
  const { category, mode, maxPrice, search } = req.query;
  
  let query = 'SELECT * FROM tutors WHERE 1=1';
  const params = [];

  // Simple filtering logic
  if (category) {
    query += ' AND skill LIKE ?';
    params.push(`%${category}%`);
  }
  
  if (mode) {
    query += ' AND mode LIKE ?';
    params.push(`%${mode}%`);
  }
  
  if (maxPrice) {
    query += ' AND price <= ?';
    params.push(maxPrice);
  }

  if (search) {
    query += ' AND (name LIKE ? OR skill LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Error retrieving tutors', error: err.message });
    }
    res.json(rows);
  });
};

exports.getTutorById = (req, res) => {
  const { id } = req.params;
  
  db.get('SELECT * FROM tutors WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    if (!row) {
      return res.status(404).json({ message: 'Tutor not found' });
    }
    res.json(row);
  });
};
