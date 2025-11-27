const Event = require('../models/Event');
const Budget = require('../models/Budget');

// @desc    Create a new event
// @route   POST /api/events
// @access  Private/Coordinator/Admin
const createEvent = async (req, res) => {
    const { name, type, purpose, expectedAudience, date, venue, discussionNotes } = req.body;

    try {
        const event = new Event({
            name,
            type,
            purpose,
            expectedAudience,
            coordinator: req.user._id,
            date,
            venue,
            discussionNotes,
        });

        const createdEvent = await event.save();
        res.status(201).json(createdEvent);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all events
// @route   GET /api/events
// @access  Private
const getEvents = async (req, res) => {
    try {
        const events = await Event.find({}).populate('coordinator', 'name');
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get event details
// @route   GET /api/events/:id
// @access  Private
const getEventDetails = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id).populate('coordinator', 'name');
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        const budget = await Budget.findOne({ event: req.params.id });

        res.json({ event, budget });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create or update budget
// @route   POST /api/events/:id/budget
// @access  Private/Coordinator
const createOrUpdateBudget = async (req, res) => {
    const { items } = req.body;
    const eventId = req.params.id;

    try {
        let budget = await Budget.findOne({ event: eventId });

        if (budget) {
            if (budget.status === 'Approved') {
                return res.status(400).json({ message: 'Cannot modify approved budget' });
            }
            budget.items = items;
            budget.status = 'Pending Approval'; // Reset status on update
        } else {
            budget = new Budget({
                event: eventId,
                items,
                status: 'Pending Approval',
            });
        }

        await budget.save();
        res.json(budget);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Approve or reject budget
// @route   PUT /api/events/budget/:id/approve
// @access  Private/Admin
const approveBudget = async (req, res) => {
    const { status, comments } = req.body; // status: 'Approved' or 'Rejected'

    try {
        const budget = await Budget.findById(req.params.id);

        if (!budget) {
            return res.status(404).json({ message: 'Budget not found' });
        }

        budget.status = status;
        budget.approver = req.user._id;
        budget.approvalDate = Date.now();
        budget.comments = comments;

        await budget.save();

        // Also update event status if budget is approved
        if (status === 'Approved') {
            const event = await Event.findById(budget.event);
            if (event) {
                event.status = 'Approved';
                await event.save();
            }
        }

        res.json(budget);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createEvent,
    getEvents,
    getEventDetails,
    createOrUpdateBudget,
    approveBudget,
};
