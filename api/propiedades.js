const express = require('express');
const pool = require('./db');
const auth = require('./middleware');
const multer = require('multer');

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

// Listar (público)
router.get('/', async (_req, res) => {
  const [rows] = await pool.execute(
    'SELECT * FROM propiedades ORDER BY created_at DESC'
  );
  res.json(rows);
});

// Crear (privado) con imagen opcional
router.post('/', auth, upload.single('imagen'), async (req, res) => {
  const { titulo, ubicacion, metros2, precio, lat, lng } = req.body;
  if (!titulo || !ubicacion || !metros2 || !precio) {
    return res.status(400).json({ error: 'Faltan datos' });
  }
  const imagen_url = req.file ? `/uploads/${req.file.filename}` : null;
  await pool.execute(
    'INSERT INTO propiedades (titulo, ubicacion, metros2, precio, imagen_url, lat, lng) VALUES (?,?,?,?,?,?,?)',
    [titulo, ubicacion, metros2, precio, imagen_url, lat || null, lng || null]
  );
  res.json({ ok: true });
});

// Detalle (público)
router.get('/:id', async (req, res) => {
  const [rows] = await pool.execute('SELECT * FROM propiedades WHERE id=?', [req.params.id]);
  if (!rows[0]) return res.status(404).json({ error: 'No encontrada' });
  res.json(rows[0]);
});

// Editar (privado)
router.put('/:id', auth, async (req, res) => {
  const { titulo, ubicacion, metros2, precio, imagen_url, lat, lng } = req.body;
  await pool.execute(
    `UPDATE propiedades
     SET titulo=?, ubicacion=?, metros2=?, precio=?, imagen_url=?, lat=?, lng=?
     WHERE id=?`,
    [titulo, ubicacion, metros2, precio, imagen_url, lat || null, lng || null, req.params.id]
  );
  res.json({ ok: true });
});

// Eliminar (privado)
router.delete('/:id', auth, async (req, res) => {
  await pool.execute('DELETE FROM propiedades WHERE id=?', [req.params.id]);
  res.json({ ok: true });
});

module.exports = router;
