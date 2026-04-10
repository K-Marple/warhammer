var express = require('express');
var path = require('path');
var http = require('http');
var bodyParser = require('body-parser');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var mongoose = require('mongoose');

var index = require('./server/routes/app');

const factionsRoutes = require('./server/routes/factions');
const miniaturesRoutes = require('./server/routes/miniatures');

mongoose
  .connect(
    'mongodb+srv://taeshinoberu_db_user:e6D59YvHqMWQoVrB@warhammer.c244zny.mongodb.net/warhammer',
  )
  .then(() => {
    console.log('Connected to database.');
  })
  .catch((err) => {
    console.log('Database connection failed: ' + err);
  });

var app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cookieParser());

app.use(logger('dev'));

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, PUT, DELETE, OPTIONS');
  next();
});

app.use(express.static(path.join(__dirname, 'dist/warhammer/browser')));

app.use('/', index);
app.use('/factions', factionsRoutes);
app.use('/miniatures', miniaturesRoutes);

app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'dist/warhammer/browser/index.html'));
});

const port = process.env.PORT || '3000';
app.set('port', port);

const server = http.createServer(app);

server.listen(port, function () {
  console.log('API running on localhost: ' + port);
});
