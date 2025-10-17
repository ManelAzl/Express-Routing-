const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Set EJS as template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files (CSS, images)
app.use(express.static(path.join(__dirname, 'public')));

// Custom middleware to check working hours
app.use((req, res, next) => {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const hour = now.getHours();
    
    // Check if it's working hours (Monday-Friday, 9-17)
    if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
        next(); // Continue to the route
    } else {
        res.send(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Outside Working Hours</title>
                <link rel="stylesheet" href="/css/style.css">
            </head>
            <body>
                <nav>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/services">Our Services</a></li>
                        <li><a href="/contact">Contact Us</a></li>
                    </ul>
                </nav>
                <div class="container">
                    <h1>We're Closed</h1>
                    <p>Our website is only available during working hours (Monday-Friday, 9AM-5PM).</p>
                    <p>Please come back during our business hours.</p>
                    <p>Current time: ${now.toString()}</p>
                </div>
            </body>
            </html>
        `);
    }
});

// Routes
app.get('/', (req, res) => {
    res.render('home', { 
        title: 'Home Page',
        currentTime: new Date().toLocaleString()
    });
});

app.get('/services', (req, res) => {
    res.render('services', { 
        title: 'Our Services',
        currentTime: new Date().toLocaleString()
    });
});

app.get('/contact', (req, res) => {
    res.render('contact', { 
        title: 'Contact Us',
        currentTime: new Date().toLocaleString()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('The application is only available Monday-Friday, 9AM-5PM');
});