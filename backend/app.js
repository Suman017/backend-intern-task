const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const errorHandler = require('./middleware/errorHandler');

const auth = require('./routes/auth');
const tasks = require('./routes/tasks');
const { swaggerUi, specs } = require('./swagger');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

app.use('/api/v1/auth', auth);
app.use('/api/v1/tasks', tasks);

app.use(errorHandler);

module.exports = app;
