const travel = (req, res) => {
    res.render('travel', {
        title: 'Travlr Getaways',
        travelSelected: true
    });
};

module.exports = {
    travel
};