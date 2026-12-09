// Додаткове завдання: Express-сервер, що віддає сторінки окремими роутами
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const page = (name) => (req, res) => res.sendFile(path.join(__dirname, name));

app.use(express.static(__dirname));
app.get('/', page('index.html'));
app.get('/float', page('float.html'));
app.get('/flex', page('flex.html'));
app.get('/grid', page('grid.html'));
app.use((req, res) => res.status(404).send('<h1>404 – сторінку не знайдено</h1><a href="/">На головну</a>'));

app.listen(PORT, () => console.log(`Сервер запущено: http://localhost:${PORT}`));
