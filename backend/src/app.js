// Create Server
const express = require('express')
const cookieParser = require('cookie-parser')
const authRoutes = require('./routes/auth.route')
const foodRoutes = require('./routes/food.routes')
const foodPartnerRoutes = require('./routes/food-partner.routes')
const cors = require('cors')
const app = express()

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true 
}));
app.use(express.json());
app.use(cookieParser());



// Using authRoutes in app.js
app.use('/api/auth', authRoutes)
// Using foodRoutes in app.js
app.use('/api/food', foodRoutes)
// Using foodPartner routes in app.js
app.use('/api/food-partner', foodPartnerRoutes)

app.get('/', function(req,res){
    res.send("Hellow App")
})


module.exports = app