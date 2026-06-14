const express = require('express');
const app = express();
const path = require('path');

// Set view engine
app.set('view engine', 'ejs');

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
    res.render('home');
});

app.get('/menu', (req, res) => {
    res.render('menu');
});

app.get('/about', (req, res) => {
    res.render('about');
});

app.get('/contact', (req, res) => {
    res.render('contact');
});

app.get('/booking', (req, res) => {
    res.render('booking');
});

app.get('/gallery', (req, res) => {
    res.render('gallery');
});


app.get('/events', (req, res) => res.render('events'));

app.get('/wellness', (req, res) => res.render('wellness'));

// Server
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});