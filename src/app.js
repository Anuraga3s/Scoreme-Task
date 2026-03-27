const express = require('express');
const workflowRoutes = require('./routes/workflowRoutes');

const app = express();

app.use(express.json());
app.use('/api/workflow', workflowRoutes);

module.exports = app;