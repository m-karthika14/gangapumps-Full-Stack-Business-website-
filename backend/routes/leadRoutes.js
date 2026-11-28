const express = require('express');
const router = express.Router();
const requireAdmin = require('../middleware/requireAdmin');
const { addLead, getLeads, deleteLead } = require('../controllers/leadController');

router.post('/', addLead);                      // public: submit a lead
router.get('/', requireAdmin, getLeads);        // admin only (contains customer PII)
router.delete('/:id', requireAdmin, deleteLead); // admin only

module.exports = router;
