const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    quantity: Number,
    warehouse: String
});

const Inventory = mongoose.model('Inventory', inventorySchema);

module.exports = Inventory;
