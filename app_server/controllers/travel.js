const tripsEndpoint = 'http://localhost:3000/api/trips';

const options = {
    method: 'GET',
    headers: {
        Accept: 'application/json'
    }
};

// GET travel view
const travel = async (req, res) => {
    try {
        const response = await fetch(tripsEndpoint, options);

        if (!response.ok) {
            return res
                .status(response.status)
                .render('travel', {
                    title: 'Travlr Getaways',
                    trips: [],
                    message: `Unable to retrieve trips. Status: ${response.status}`
                });
        }

        let trips = await response.json();
        let message = null;

        if (!Array.isArray(trips)) {
            message = 'API lookup error';
            trips = [];
        } else if (trips.length === 0) {
            message = 'No trips exist in the database';
        }

        return res.render('travel', {
            title: 'Travlr Getaways',
            trips,
            message
        });

    } catch (err) {
        return res
            .status(500)
            .render('travel', {
                title: 'Travlr Getaways',
                trips: [],
                message: err.message
            });
    }
};

module.exports = {
    travel
};