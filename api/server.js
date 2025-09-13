require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./auth');
const propRoutes = require('./propiedades');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', authRoutes);
app.use('/api/propiedades', propRoutes);

app.get('/', (_req, res) => res.send('API Inmo OK'));

app.listen(process.env.PORT, () => {
  console.log('API on :', process.env.PORT);
});
