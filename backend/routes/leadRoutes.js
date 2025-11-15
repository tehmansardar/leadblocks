const express = require('express');
const router = express.Router();
const leadController = require('../controller/leadController');

// Routes
router.post('/', leadController.createLead);
router.get('/', leadController.getAllLeads);
router.get('/active', leadController.getActiveLeads);
router.get('/inactive', leadController.getInactiveLeads);
router.get('/:id', leadController.getLeadById);
router.put('/:id', leadController.updateLead);
router.delete('/:id', leadController.deleteLead);

module.exports = router;
