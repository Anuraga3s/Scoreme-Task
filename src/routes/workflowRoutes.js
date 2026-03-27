const express = require('express');
const router = express.Router();
const { processRequest } = require('../controllers/workflowController');
const { getLogs } = require('../services/auditService');

router.post('/process', processRequest);
router.get('/logs', (req, res) => {
  res.json(getLogs());
});

module.exports = router;