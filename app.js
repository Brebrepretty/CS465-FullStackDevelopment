const express = require('express');
const path = require('path');
const hbs = require('hbs');
const passport = require('passport');

// Load MongoDB connection
require('./app_api/models/db');

// Load Passport configuration
require('./app_api/config/passport');

const routes = require('./app_server/routes');
const apiRouter = require('./app_api/routes/index');

const app = express();
const port = 3000;

// Handlebars configuration
app.set(
  'views',
  path.join(__dirname, 'app_server', 'views')
);

app.set('view engine', 'hbs');

app.set('view options', {
  layout: 'layouts/layout'
});

hbs.registerPartials(
  path.join(
    __dirname,
    'app_server',
    'views',
    'partials'
  )
);

// Process request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Initialize Passport
app.use(passport.initialize());

// Static files
app.use(
  express.static(
    path.join(__dirname, 'public')
  )
);

// Enable CORS for API
app.use('/api', (req, res, next) => {
  res.header(
    'Access-Control-Allow-Origin',
    '*'
  );

  res.header(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept, Authorization'
  );

  res.header(
    'Access-Control-Allow-Methods',
    'GET, POST, PUT, DELETE, OPTIONS'
  );

  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }

  next();
});

// REST API routes
app.use('/api', apiRouter);

// Website routes
app.use('/', routes);

// Start server
app.listen(port, () => {
  console.log(
    `Travlr Getaways is running on http://localhost:${port}`
  );
});