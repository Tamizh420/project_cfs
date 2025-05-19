const express = require('express');
const router = express.Router();
const Product = require('../Model/product.js');
//const { authenticate } = require('./authenticate.js');

router.get('/', async (req, res) => {
    try {
        const products = await Product.find().populate('supplier');
        const pro = products.name
        res.send(products)

    } catch (err) {
        res.status(400).send(err);
    }
});

router.post('/', async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save();
        res.send(product);
    } catch (err) {
        res.status(400).send(err);
    }
});

router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById((req.params.id)).populate('supplier');
        if (!product) {
            return res.status(404).send({ message: 'Product not found' });
        }
        res.send(product);
    } catch (err) {
        res.status(400).send(err);
    }
});

router.put('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate((req.params.id, req.body, { new: true }), req.body, {
            new: true
        }).populate('supplier');
        if (!product) {
            return res.status(404).send({ message: 'Product not found' });
        }
        res.send(product);
    } catch (err) {
        res.status(400).send(err);
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndRemove((req.params.id));
        if (!product) {
            return res.status(404).send({ message: 'Product not found' });
        }
        res.send({ message: 'Product deleted successfully' });
    } catch (err) {
        res.status(400).send(err);
    }
});
router.delete('/delete-all', async (req, res) => {
    try {
        const product = await Product.deleteMany({ name: { $exists: false } });
        if (!product) {

            return res.status(404).send({ message: 'Product not found' });
        }
        res.send({ message: 'Product deleted successfully' });
    } catch (err) {
        res.status(400).send(err);
    }
});

module.exports = router;