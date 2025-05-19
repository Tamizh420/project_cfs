const mongoose = require('mongoose');

const shippingSchema = new mongoose.Schema({
    order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
    carrier: String,
    trackingNumber: String,
    status: String
});

const Shipping = mongoose.model('Shipping', shippingSchema);

module.exports = Shipping;