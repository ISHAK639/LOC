const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname))); // Serve static files from root

// Database Utilities
const dataDir = path.join(__dirname, 'data');
const getFilePath = (collection) => path.join(dataDir, `${collection}.json`);

const readData = (collection) => {
    const filePath = getFilePath(collection);
    if (!fs.existsSync(filePath)) return [];
    return JSON.parse(fs.readFileSync(filePath));
};

// API Routes

// Get All Cars
app.get('/api/cars', (req, res) => {
    const cars = readData('cars');
    res.json(cars);
});

// Get Single Car by ID
app.get('/api/cars/:id', (req, res) => {
    const cars = readData('cars');
    const car = cars.find(c => c.id == req.params.id);
    if (car) {
        res.json(car);
    } else {
        res.status(404).json({ message: 'Car not found' });
    }
});

// Login Mock
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    const users = readData('users');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // In a real app, send a token. Here, just user info.
        const { password, ...userWithoutPassword } = user;
        res.json({ success: true, user: userWithoutPassword });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

// Create Booking
app.post('/api/bookings', (req, res) => {
    const bookings = readData('bookings');
    const newBooking = {
        id: Date.now(),
        ...req.body,
        status: 'pending',
        createdAt: new Date().toISOString()
    };
    bookings.push(newBooking);

    const filePath = getFilePath('bookings');
    fs.writeFileSync(filePath, JSON.stringify(bookings, null, 2));

    res.json({ success: true, booking: newBooking });
});

// Get User Bookings
app.get('/api/bookings', (req, res) => {
    const email = req.query.email;
    const bookings = readData('bookings');
    if (email) {
        const userBookings = bookings.filter(b => b.userName === email || b.userPhone === email); // Simple filter
        res.json(userBookings);
    } else {
        res.status(400).json({ message: 'Email required' });
    }
});

// Admin: Get All Bookings
app.get('/api/admin/bookings', (req, res) => {
    const bookings = readData('bookings');
    res.json(bookings);
});

// Admin: Add Car
app.post('/api/admin/cars', (req, res) => {
    const cars = readData('cars');
    const newCar = {
        id: Date.now(),
        featured: false, // Default
        rating: 0,
        owner_id: 1, // Default owner for now
        ...req.body
    };
    cars.push(newCar);
    writeData('cars', cars);
    res.json({ success: true, car: newCar });
});

// Admin: Delete Car
app.delete('/api/admin/cars/:id', (req, res) => {
    const cars = readData('cars');
    const filteredCars = cars.filter(c => c.id != req.params.id);

    if (cars.length === filteredCars.length) {
        return res.status(404).json({ success: false, message: 'Car not found' });
    }

    writeData('cars', filteredCars);
    res.json({ success: true, message: 'Car deleted' });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
