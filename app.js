const express = require('express');
const path = require('path');
const hbs = require('hbs');

// Load the MongoDB connection
require('./app_server/models/db');

const routes = require('./app_server/routes');

const app = express();
const port = 3000;

// Tell Express where the Handlebars view files are located
app.set(
    'views',
    path.join(__dirname, 'app_server', 'views')
);

// Use Handlebars as the view engine
app.set('view engine', 'hbs');

// Use app_server/views/layouts/layout.hbs as the main layout
app.set('view options', {
    layout: 'layouts/layout'
});

// Register the Handlebars partials folder
hbs.registerPartials(
    path.join(
        __dirname,
        'app_server',
        'views',
        'partials'
    )
);

// Allow the website to use CSS, images, and static HTML files
app.use(
    express.static(
        path.join(__dirname, 'public')
    )
);

// Register the website routes
app.use('/', routes);

// Start the Express server
app.listen(port, () => {
    console.log(
        `Travlr Getaways is running on http://localhost:${port}`
    );
});