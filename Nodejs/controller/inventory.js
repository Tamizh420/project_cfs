const express = require('express');
const router = express.Router();
const Inventory = require('../Model/inventory.js');
//const { authenticate } = require('./authenticate.js');

router.get('/', async (req, res) => {
    try {
        const inventory = await Inventory.find().populate('product');
        res.send(inventory);
    } catch (err) {
        res.status(400).send(err);
    }
});

router.post('/', async (req, res) => {
    try {
        const inventory = new Inventory(req.body);
        await inventory.save();
        res.send(inventory);
    } catch (err) {
        res.status(400).send(err);
    }
});

router.get('/:id', async (req, res) => {
    try {
        const inventory = await Inventory.findById((req.params.id)).populate('product');
        if (!inventory) {
            return res.status(404).send({ message: 'Inventory not found' });
        }
        res.send(inventory);
    } catch (err) {
        res.status(400).send(err);
    }
});

router.put('/:id', async (req, res) => {
    try {
        const inventory = await Inventory.findByIdAndUpdate((req.params.id, req.body, { new: true }), req.body, {
            new: true
        }).populate('product');
        if (!inventory) {
            return res.status(404).send({ message: 'Inventory not found' });
        }
        res.send(inventory);
    } catch (err) {
        res.status(400).send(err);
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const inventory = await Inventory.findByIdAndRemove((req.params.id));
        if (!inventory) {
            return res.status(404).send({ message: 'Inventory not found' });
        }
        res.send({ message: 'Inventory deleted successfully' });
    } catch (err) {
        res.status(400).send(err);
    }
});

module.exports = router;