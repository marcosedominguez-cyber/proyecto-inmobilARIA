const express = require('express');
const pool = require('./db');
const auth = require('./middleware');
const multer = require('multer');

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.get('/', async (_req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM propiedades ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error al listar propiedades' });
  }
});

router.post(
  '/',
  auth,
  upload.fields([
    { name: 'imagen', maxCount: 1 },
    { name: 'encargado_imagen', maxCount: 1 }
  ]),
  async (req, res) => {
    try {
      const {
        titulo, ubicacion, metros2, precio, lat, lng,
        maps_url,                     
        encargado_nombre,             
        encargado_telefono,           
        encargado_email               
      } = req.body;

      if (!titulo || !ubicacion || !metros2 || !precio) {
        return res.status(400).json({ error: 'Faltan datos' });
      }

      const imagenFile = req.files?.imagen?.[0];
      const encImgFile = req.files?.encargado_imagen?.[0];

      const imagen_url = imagenFile ? `/uploads/${imagenFile.filename}` : null;
      const encargado_imagen_url = encImgFile ? `/uploads/${encImgFile.filename}` : null; 

      await pool.execute(
        `INSERT INTO propiedades
         (titulo, ubicacion, metros2, precio, imagen_url, maps_url, encargado_nombre, encargado_telefono, encargado_email, encargado_imagen_url, lat, lng)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
        [
          titulo, ubicacion, metros2, precio, imagen_url,
          maps_url || null,
          encargado_nombre || null,
          encargado_telefono || null,
          encargado_email || null,
          encargado_imagen_url,
          lat || null, lng || null
        ]
      );
      res.json({ ok: true });
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: 'Error al crear propiedad' });
    }
  }
);

router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM propiedades WHERE id=?', [req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: 'No encontrada' });
    res.json(rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error al obtener propiedad' });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const {
      titulo, ubicacion, metros2, precio, imagen_url, lat, lng,
      maps_url, encargado_nombre, encargado_telefono, encargado_email, encargado_imagen_url 
    } = req.body;

    await pool.execute(
      `UPDATE propiedades
       SET titulo=?, ubicacion=?, metros2=?, precio=?, imagen_url=?, maps_url=?, encargado_nombre=?, encargado_telefono=?, encargado_email=?, encargado_imagen_url=?, lat=?, lng=?
       WHERE id=?`,
      [
        titulo, ubicacion, metros2, precio, imagen_url || null,
        maps_url || null,
        encargado_nombre || null,
        encargado_telefono || null,
        encargado_email || null,
        encargado_imagen_url || null,
        lat || null, lng || null,
        req.params.id
      ]
    );
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error al editar propiedad' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await pool.execute('DELETE FROM propiedades WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error al eliminar propiedad' });
  }
});

module.exports = router;
