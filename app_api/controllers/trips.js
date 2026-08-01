const mongoose = require('mongoose');

// Register the Trip model
require('../models/travlr');

const Model = mongoose.model('trips');

// GET: /api/trips
// Returns all trips
const tripsList = async (req, res) => {
    try {
        const trips = await Model
            .find({})
            .exec();

        if (!trips || trips.length === 0) {
            return res
                .status(404)
                .json({
                    message: 'No trips were found'
                });
        }

        return res
            .status(200)
            .json(trips);

    } catch (err) {
        return res
            .status(500)
            .json({
                message: 'An error occurred while retrieving trips',
                error: err.message
            });
    }
};

// GET: /api/trips/:tripCode
// Returns one trip using its trip code
const tripsFindByCode = async (req, res) => {
    try {
        const trip = await Model
            .findOne({
                code: req.params.tripCode
            })
            .exec();

        if (!trip) {
            return res
                .status(404)
                .json({
                    message: `Trip with code ${req.params.tripCode} was not found`
                });
        }

        return res
            .status(200)
            .json(trip);

    } catch (err) {
        return res
            .status(500)
            .json({
                message: 'An error occurred while retrieving the trip',
                error: err.message
            });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};