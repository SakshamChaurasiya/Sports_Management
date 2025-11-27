const express = require('express');
const router = express.Router();
const {
    createEvent,
    getEvents,
    getEventDetails,
    createOrUpdateBudget,
    approveBudget,
} = require('../controllers/eventController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', protect, getEvents);
router.get('/:id', protect, getEventDetails);

router.post('/', protect, authorize('super_admin', 'coordinator'), createEvent);
router.post('/:id/budget', protect, authorize('super_admin', 'coordinator'), createOrUpdateBudget);

router.put('/budget/:id/approve', protect, authorize('super_admin'), approveBudget);

module.exports = router;
