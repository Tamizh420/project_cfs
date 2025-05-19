
const User = require("../Model/Model")

exports.newUser = async (req, res) => {
    const data = req.body
    const Us = new User({
        name: data.name,
        email: data.email,
        password: data.password
    })
    try {
        await Us.save()
        res.send(Us)
    }
    catch (err) {
        console.log(err);

    }
}


/*
//read  all users

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
        res.send(users)
    } catch (err) {
        console.log(err)
        res.status(500).send({ message: 'Error fetching users' })
    }
}

module.exports = getAllUsers

//getuser
const getUser = async (req, res) => {
    const id = req.params.id
    try {
        const user = await User.findById(id)
        if (!user) {
            res.status(404).send({ message: 'User not found' })
        } else {
            res.send(user)
        }
    } catch (err) {
        console.log(err)
        res.status(500).send({ message: 'Error fetching user' })
    }
}

module.exports = getUser

//update
const updateUser = async (req, res) => {
    const id = req.params.id
    const data = req.body
    try {
        const user = await User.findByIdAndUpdate(id, data, { new: true })
        res.send(user)
    } catch (err) {
        console.log(err)
        res.status(500).send({ message: 'Error updating user' })
    }
}

module.exports = updateUser
//delete
const deleteUser = async (req, res) => {
    const id = req.params.id
    try {
        await User.findByIdAndRemove(id)
        res.send({ message: 'User deleted successfully' })
    } catch (err) {
        console.log(err)
        res.status(500).send({ message: 'Error deleting user' })
    }
}

module.exports = deleteUser */