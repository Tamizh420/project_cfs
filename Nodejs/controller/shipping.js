const express = require('express');
const router = express.Router();
const Shipping = require('../Model/shipping.js');
//const { authenticate } = require('./authenticate.js');

router.get('/', async (req, res) => {
    try {
        const shipments = await Shipping.find().populate('order');
        res.send(shipments);
    } catch (err) {
        res.status(400).send(err);
    }
});

router.post('/', async (req, res) => {
    try {
        const shipment = new Shipping(req.body);
        await shipment.save();
        res.send(shipment);
    } catch (err) {
        res.status(400).send(err);
    }
});

router.get('/:id', async (req, res) => {
    try {
        const shipment = await Shipping.findById((req.params.id)).populate('order');
        if (!shipment) {
            return res.status(404).send({ message: 'Shipment not found' });
        }
        res.send(shipment);
    } catch (err) {
        res.status(400).send(err);
    }
});

router.put('/:id', async (req, res) => {
    try {
        const shipment = await Shipping.findByIdAndUpdate((req.params.id, req.body, { new: true }), req.body, {
            new: true
        }).populate('order');
        if (!shipment) {
            return res.status(404).send({ message: 'Shipment not found' });
        }
        res.send(shipment);
    } catch (err) {
        res.status(400).send(err);
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const shipment = await Shipping.findByIdAndRemove((req.params.id));
        if (!shipment) {
            return res.status(404).send({ message: 'Shipment not found' });
        }
        res.send({ message: 'Shipment deleted successfully' });
    } catch (err) {
        res.status(400).send(err);
    }
});

module.exports = router;