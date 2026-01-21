const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3200;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// In-memory storage
let dataStore = [
    { name: "Teacher", message: "API is live!" }
];


app.get('/api/messages', (req, res) => {
    res.json(dataStore);
});


app.post('/api/messages', (req, res) => {
    const { name, message } = req.body;

   
    if (!name || name.trim() === '') {
        return res.status(400).json({
            error: "Name cannot be empty."
        });
    }

 
    if (!message || message.trim().length < 5) {
        return res.status(400).json({
            error: "Message has to be at least 5 characters long."
        });
    }

 
    dataStore.push({
        name: name.trim(),
        message: message.trim()
    });

    res.status(201).json({
        message: "Message added successfully."
    });
});

// DELETE a message
app.delete('/api/messages/:index', (req, res) => {
    const index = parseInt(req.params.index);

    if (!isNaN(index) && index >= 0 && index < dataStore.length) {
        dataStore.splice(index, 1);
        res.status(200).json({ message: "Deleted" });
    } else {
        res.status(400).json({ message: "Invalid index" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
