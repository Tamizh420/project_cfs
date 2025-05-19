const express = require('express');
const router = express.Router();
const Supplier = require('../Model/supplier.js');
//const { authenticate } = require('./authenticate');

router.get('/', async (req, res) => {
    try {
        const suppliers = await Supplier.find();
        res.send(suppliers);
    } catch (err) {
        res.status(400).send(err);
    }
});

router.post('/', async (req, res) => {
    try {
        const supplier = new Supplier(req.body);
        await supplier.save();
        res.send(supplier);
    } catch (err) {
        res.status(400).send(err);
    }
});

router.get('/:id', async (req, res) => {
    try {
        const supplier = await Supplier.findById(req.params.id);
        if (!supplier) {
            return res.status(404).send({ message: 'Supplier not found' });
        }
        res.send(supplier);
    } catch (err) {
        res.status(400).send(err);
    }
});

router.put('/:id', async (req, res) => {
    try {
        const supplier = await Supplier.findByIdAndUpdate(req.params.id, req.body, {
            new: true
        });
        if (!supplier) {
            return res.status(404).send({ message: 'Supplier not found' });
        }
        res.send(supplier);
    } catch (err) {
        res.status(400).send(err);
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const supplier = await Supplier.findByIdAndRemove((req.params.id));
        if (!supplier) {
            return res.status(404).send({ message: 'Supplier not found' });
        }
        res.send({ message: 'Supplier deleted successfully' });
    } catch (err) {
        res.status(400).send(err);
    }
});

router.delete('/delete-all', async (req, res) => {
    try {
        const supplier = await Supplier.deleteMany();
        if (!supplier) {
            return res.status(404).send({ message: 'Supplier not found' });
        }
        res.send({ message: 'Supplier deleted successfully' });
    } catch (err) {
        res.status(400).send(err);
    }
});

module.exports = router 
