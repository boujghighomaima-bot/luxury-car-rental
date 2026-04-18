require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const Car = require('./models/Car');
const Rental = require('./models/Rental');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Atlas connected'))
  .catch(err => console.log(err));

app.get('/cars', async (req, res) => {
  const cars = await Car.find();
  res.json(cars);
});

app.post("/cars", async (req, res) => {
  const car = new Car(req.body);
  await car.save(); 
  res.send("Car ajoutée");
});


app.post('/rent', async (req, res) => {
  const { userName, carId, startDate, endDate } = req.body;
  const car = await Car.findById(carId);
  if (!car || !car.available) return res.status(400).json({ message: "Car not available" });
  
  const days = Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24));
  const rental = new Rental({ userName, carId, startDate, endDate, totalPrice: days * car.pricePerDay });
  
  await rental.save();
  await Car.findByIdAndUpdate(carId, { available: false });

  res.json({ message: 'Rental booked!' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log('Server running on port ' + PORT));
