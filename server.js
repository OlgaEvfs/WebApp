const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const session = require('express-session');
require('dotenv').config();

const app = express();
const port = 3001;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Session middleware for authentication
app.use(session({
    secret: process.env.SESSION_SECRET || 'default_secret', // Fallback for secret
    resave: false,
    saveUninitialized: true,
    cookie: { secure: process.env.NODE_ENV === 'production' }
}));

// Helper function to read the database file
const readDB = () => {
    const data = fs.readFileSync('db.json', 'utf-8');
    return JSON.parse(data);
};

// Helper function to write to the database file
const writeDB = (data) => {
    fs.writeFileSync('db.json', JSON.stringify(data, null, 2), 'utf-8');
};

module.exports = {
    readDB,
    writeDB,
    // Export app for testing API routes, if needed later
    app
};

// Middleware for authentication check
const isAuthenticated = (req, res, next) => {
    if (req.session.user) {
        next();
    } else {
        res.status(401).send('Unauthorized');
    }
};

// Login route
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD) {
        req.session.user = { username: process.env.ADMIN_USERNAME };
        res.status(200).send('Login successful');
    } else {
        res.status(401).send('Invalid credentials');
    }
});

// Logout route
app.post('/logout', (req, res) => {
    req.session.destroy();
    res.status(200).send('Logout successful');
});

// Session status check route
app.get('/session-status', (req, res) => {
    res.status(200).json({ loggedIn: !!req.session.user });
});

// Admin panel route
app.get('/admin', isAuthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, 'admin/admin.html'));
});

// API Routes
app.post('/requests', (req, res) => {
    try {
        const db = readDB();
        const newRequest = { ...req.body, id: Date.now().toString() }; // Simple unique ID
        db.requests.push(newRequest);
        writeDB(db);
        res.status(201).json(newRequest);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.get('/requests', isAuthenticated, (req, res) => {
    try {
        const db = readDB();
        res.json(db.requests);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


app.get('/menu', (req, res) => {
    try {
        const db = readDB();
        res.json(db.menu);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/menu', isAuthenticated, (req, res) => {
    try {
        const db = readDB();
        const newItem = { ...req.body, id: Date.now().toString() };
        db.menu.push(newItem);
        writeDB(db);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.delete('/menu/:id', isAuthenticated, (req, res) => {
    try {
        const { id } = req.params;
        const db = readDB();
        db.menu = db.menu.filter(item => item.id !== id);
        writeDB(db);
        res.status(200).send('Menu item deleted');
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.put('/menu/:id', isAuthenticated, (req, res) => {
     try {
        const { id } = req.params;
        const db = readDB();
        const index = db.menu.findIndex(item => item.id === id);
        if (index > -1) {
            db.menu[index] = { ...db.menu[index], ...req.body };
            writeDB(db);
            res.status(200).json(db.menu[index]);
        } else {
            res.status(404).send('Menu item not found');
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Start the server
if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server is running on port: ${port} and using db.json`);
    });
}
