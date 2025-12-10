var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

const mongoose= require("mongoose");
require('./models/categories');
require('./models/products');
require('./models/users');
require('./models/invoices');
require('./models/invoiceDetails');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
const accountRouter = require('./routes/accountRouter');
const categoriesRouter = require('./routes/categoriesRouter');
const productsRouter = require('./routes/productsRouter');
const invoicesRouter = require('./routes/invoicesRouter');
const invoiceDetailsRouter = require('./routes/invoiceDetailsRouter');
const statisticsRouter = require('./routes/statisticsRouter');
const { router: authRouter } = require('./routes/authRouter');
var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect('mongodb://localhost:27017/DA1')
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/users', accountRouter);
app.use('/categories', categoriesRouter);
app.use('/products', productsRouter);
app.use('/invoices', invoicesRouter);
app.use('/invoiceDetails', invoiceDetailsRouter);
app.use('/statistics', statisticsRouter);
app.use('/auth', authRouter);
// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
