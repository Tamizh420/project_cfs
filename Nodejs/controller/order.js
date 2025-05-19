const express = require('express');
const router = express.Router();
const Order = require('../Model/order.js');
//const { authenticate } = require('./authenticate.js');


module.exports = function (io) {
    router.get('/', async (req, res) => {
        try {
            const orders = await Order.find().populate('customer').populate('products');
            res.send(orders);
        } catch (err) {
            res.status(400).send(err);
        }
    });

    router.post('/', async (req, res, io) => {
        try {
            const order = new Order(req.body);
            await order.save();

            res.send(order);
        } catch (err) {
            res.status(400).send(err);
        }
    });

    router.get('/:id', async (req, res,) => {
        try {
            const order = await Order.findById((req.params.id)).populate('customer').populate('products');
            if (!order) {
                return res.status(404).send({ message: 'Order not found' });
            }
            res.send(order);
        } catch (err) {
            res.status(400).send(err);
        }
    });

    router.put('/:id', async (req, res, io) => {
        try {
            const order = await Order.findByIdAndUpdate((req.params.id, req.body, {
                new: true
            }).populate('customer').populate('products'));
            if (!order) {
                return res.status(404).send({ message: 'Order not found' });
            }
            io.emit('orderStatusUpdate', { orderId: order.id, orderStatus: order.status })
            res.status(201).json({ success: true, order })
            res.send(order);
        } catch (err) {
            res.status(400).send(err);
        }
    });

    router.delete('/:id', async (req, res) => {
        try {
            const order = await Order.findByIdAndRemove((req.params.id));
            if (!order) {
                return res.status(404).send({ message: 'Order not found' });
            }
            res.send({ message: 'Order deleted successfully' });
        } catch (err) {
            res.status(400).send(err);
        }
    });
    return router
}
//module.exports = router;