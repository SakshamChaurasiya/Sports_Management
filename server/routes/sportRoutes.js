const express = require('express');
const router = express.Router();
const {
    getSports,
    createSport,
    getTrials,
    createTrial,
    applyForTrial,
    getTrialApplications,
    updateApplicationStatus,
} = require('../controllers/sportController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public routes
router.get('/', getSports);
router.get('/trials', getTrials);

// Admin routes
router.post('/', protect, authorize('super_admin', 'sports_officer'), createSport);
router.post('/trials', protect, authorize('super_admin', 'sports_officer'), createTrial);

// Student routes
router.post('/trials/:id/apply', protect, authorize('student'), applyForTrial);

// Admin/Coach routes
router.get('/trials/:id/applications', protect, authorize('super_admin', 'sports_officer', 'coach'), getTrialApplications);
router.put('/applications/:id', protect, authorize('super_admin', 'sports_officer', 'coach'), updateApplicationStatus);

module.exports = router;
