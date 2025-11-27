const express = require('express');
const router = express.Router();
const {
    createContractor,
    getContractors,
    addQuotation,
} = require('../controllers/contractorController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', protect, getContractors);
router.post('/', protect, authorize('super_admin', 'coordinator'), createContractor);
router.post('/:id/quotations', protect, authorize('super_admin', 'coordinator'), addQuotation);

module.exports = router;
