const Contractor = require('../models/Contractor');

// @desc    Create a new contractor
// @route   POST /api/contractors
// @access  Private/Admin/Coordinator
const createContractor = async (req, res) => {
    const { name, serviceType, contactPerson, phone, email, address } = req.body;

    try {
        const contractor = new Contractor({
            name,
            serviceType,
            contactPerson,
            phone,
            email,
            address,
        });

        const createdContractor = await contractor.save();
        res.status(201).json(createdContractor);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all contractors
// @route   GET /api/contractors
// @access  Private
const getContractors = async (req, res) => {
    try {
        const contractors = await Contractor.find({});
        res.json(contractors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add quotation to contractor
// @route   POST /api/contractors/:id/quotations
// @access  Private/Coordinator
const addQuotation = async (req, res) => {
    const { eventId, amount, description } = req.body;

    try {
        const contractor = await Contractor.findById(req.params.id);

        if (!contractor) {
            return res.status(404).json({ message: 'Contractor not found' });
        }

        const quotation = {
            event: eventId,
            amount,
            description,
        };

        contractor.quotations.push(quotation);
        await contractor.save();

        res.status(201).json(contractor);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createContractor,
    getContractors,
    addQuotation,
};
