const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = 9898;

app.use(cors("*"))
app.get('/x.min.js', (req, res) => {
    const filePath = path.join(__dirname, 'x.min.js');
    res.sendFile(filePath);
});

app.use((req, res) => {
    res.status(404).send('File not found');
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
