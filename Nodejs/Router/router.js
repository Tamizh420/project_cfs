const express = require("express")
const newUsers = require("../controller/controller.js")
const router = express.Router()

router.get("/tamil", newUsers.newUser)

/*router.get('/users', newUsers.getAllUser)
router.get('/users/:id', newUsers.getUser)
router.put('/users/:id', newUsers.updateUser)
router.delete('/users/:id', newUsers.deleteUser)


module.exports = router;*/