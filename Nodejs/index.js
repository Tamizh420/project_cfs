const express = require("express")
const bodyparser = require("body-parser")
const Mongoose = require("mongoose")
const Cors = require("cors")
const auth = require("./controller/cfsControl.js")
const supplier = require("./controller/supplier.js")
const inventory = require("./controller/inventory.js")
const order = require("./controller/order.js")
const product = require("./controller/product.js")
const shipping = require("./controller/shipping.js")
const app = express()
const http = require('http')
const { Server } = require('socket.io')
const server = http.createServer(app)
const io = new Server(server, {
    cors: {
        origin: "http://localhost:3000",
        methods: ['GET', 'POST']
    }
})
const Port = 5000
app.listen(Port)



Mongoose.connect('mongodb+srv://tamizh9488:Tamizhking1234@cluster0.sdcrrtt.mongodb.net/')
    .then(console.log("connected db ")
    )
    .catch(err => console.log(err)
    )

app.use(Cors())

app.get("/", (req, res) => {
    res.send("Hello World")
})
app.use(bodyparser.json());
app.use(express.json())




//cfs jwt


app.use('/api/auth', auth);
app.use('/api/suppliers', supplier);
app.use("/api/orders", order(io))
app.use("/api/products", product)
app.use("/api/inventory", inventory)
app.use('/api/shipping', shipping)
//socket.io connection

//app.use('/api', authenticate); // authenticate middleware


function authenticate(req, res, next) {
    const token = req.header('x-auth-token');
    if (!token) {
        return res.status(401).send({ message: 'Access denied' });
    }
    try {
        const decoded = jwt.verify(token, 'secretkey');
        req.user = decoded;
        next();
    } catch (err) {
        res.status(400).send({ message: 'Invalid token' });
    }
}

const { getJson } = require("serpapi");
app.get('/map', (async (req, res) => {



    getJson({
        engine: "google_maps_directions",
        start_addr: "Austin-Bergstrom International Airport",
        end_addr: "5540 N Lamar Blvd, Austin, TX 78756, USA",
        api_key: "64739c74356232c36f6fe0ead2a5a5ec10f6fc529f97b2e02dfcb733fa829884"
    }, (json) => {
        console.log(json["directions"]);
    });

}))