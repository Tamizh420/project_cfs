const express = require('express');
const router = express.Router();
const User = require('../Model/cfsModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

router.get('/register', async (req, res) => {
    try {
        const user = await User.find(req.params.id);
        if (user) {
            res.json(user);
        } else {
            res.send({ message: "user not found" })
        }
    } catch (err) {
        res.status(400).send(err);
    }
});
router.get('/register/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            res.json(user);
        } else {
            res.send({ message: "user not found" })
        }
    } catch (err) {
        res.status(400).send(err);
    }
});

router.post('/register', async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.send(user);
        res.send({ message: "success" })
        res.json(user.id)
    } catch (err) {
        res.status(400).send(err);
    }
});



router.delete('/register/:id', async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (user) {
            res.json(user);
        } else {
            res.send({ message: "user not found" })
        }
    } catch (err) {
        res.status(400).send(err);
    }
});







router.post('/login', async (req, res) => {
    try {
        const user = await User.findOne({ email: req.body.email });
        const isPasswordValid = await bcrypt.compare(req.body.password, user.password);
        // res.json(user)
        if (user && isPasswordValid) {
            return res.status(200).send({ message: 'success' })

        }

        if (!user && !isPasswordValid) {
            return res.status(401).send({ message: 'Invalid email or password' });
        }

        const Id = user.id
        const Role = user.role
        const token = jwt.sign({ _id: user._id, role: user.role }, 'secretkey', {
            expiresIn: '1h',
        });
        res.send({ token, Id, Role });
    } catch (err) {
        res.status(400).send(err + " " + "login failed");
    }
});

module.exports = router;
