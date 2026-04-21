const express =  require('express')
const app = express()
const db = require('./db');
require('dotenv').config();


const bodyParser = require('body-parser');
app.use(bodyParser.json());//req body

const PORT = process.env.PORT || 3000;



app.get('/', function (req, res) {
  res.send('welcome to our restaurant')
})

// app.get('/chicken',(req,res)=>{
//     res.send('i am happy to serve you chicken')
// })

// app.post('/items',(req,res)=>{
//   res.send('data is saved');
// })


//import the router file
const personRoutes = require('./routes/personRoutes');
const menuItemRoutes = require('./routes/menuItemRoutes');


//use the router
app.use('/person',personRoutes);
app.use('/menu',menuItemRoutes);


app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})