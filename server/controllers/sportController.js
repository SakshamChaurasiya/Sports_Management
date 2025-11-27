const Sport = require('../models/Sport');
const Trial = require('../models/Trial');
const TrialApplication = require('../models/TrialApplication');

// @desc    Get all sports
// @route   GET /api/sports
// @access  Public
const getSports = async (req, res) => {
    try {
        const sports = await Sport.find({});
        res.json(sports);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a sport
// @route   POST /api/sports
// @access  Private/Admin
const createSport = async (req, res) => {
    const { name, type, minPlayers, maxPlayers, description, icon } = req.body;

    try {
        const sport = new Sport({
            name,
            type,
            minPlayers,
            maxPlayers,
            description,
            icon,
        });

        const createdSport = await sport.save();
        res.status(201).json(createdSport);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all trials
// @route   GET /api/sports/trials
// @access  Public
const getTrials = async (req, res) => {
    try {
        const trials = await Trial.find({}).populate('sport', 'name');
        res.json(trials);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a trial
// @route   POST /api/sports/trials
// @access  Private/Admin
const createTrial = async (req, res) => {
    const { sportId, date, venue, description, maxSelections } = req.body;

    try {
        const trial = new Trial({
            sport: sportId,
            date,
            venue,
            description,
            maxSelections,
        });

        const createdTrial = await trial.save();
        res.status(201).json(createdTrial);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Apply for a trial
// @route   POST /api/sports/trials/:id/apply
// @access  Private/Student
const applyForTrial = async (req, res) => {
    const trialId = req.params.id;
    const studentId = req.user._id;

    try {
        const trial = await Trial.findById(trialId);
        if (!trial) {
            return res.status(404).json({ message: 'Trial not found' });
        }

        const applicationExists = await TrialApplication.findOne({
            student: studentId,
            trial: trialId,
        });

        if (applicationExists) {
            return res.status(400).json({ message: 'You have already applied for this trial' });
        }

        const application = new TrialApplication({
            student: studentId,
            trial: trialId,
        });

        await application.save();
        res.status(201).json({ message: 'Application submitted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get applications for a trial
// @route   GET /api/sports/trials/:id/applications
// @access  Private/Admin/Coach
const getTrialApplications = async (req, res) => {
    try {
        const applications = await TrialApplication.find({ trial: req.params.id })
            .populate('student', 'name email studentDetails');
        res.json(applications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update application status
// @route   PUT /api/sports/applications/:id
// @access  Private/Admin/Coach
const updateApplicationStatus = async (req, res) => {
    const { status, performanceNotes } = req.body;

    try {
        const application = await TrialApplication.findById(req.params.id);

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        application.status = status || application.status;
        application.performanceNotes = performanceNotes || application.performanceNotes;

        await application.save();
        res.json(application);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getSports,
    createSport,
    getTrials,
    createTrial,
    applyForTrial,
    getTrialApplications,
    updateApplicationStatus,
};
