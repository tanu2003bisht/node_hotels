const express =  require('express')
const app = express()
const db = require('./db');
require('dotenv').config();
const Passport = require('./auth');

const bodyParser = require('body-parser');
app.use(bodyParser.json());//req body
const PORT = process.env.PORT || 3000;

//middleware function
const logoRequest = (req,res,next)=>{
console.log(`[${new Date().toLocaleString()}] Request made to : ${req.originalUrl}`);
next();//move on to the next phase
}

app.use(logoRequest);//middleware ko sare routes m use krna h

app.use(passport.initialize());

const localAuthMiddleware = passport.authenticate('local', {session: false})

// app.get('/test-auth', localAuthMiddleware, (req, res) => {
//     res.send('auth worked!');
// });

app.get('/', function (req, res) {//humne middleware ko use kra h / url pr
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
app.use('/menu', menuItemRoutes);


app.listen(PORT, () => {
  console.log('Server is running on http://localhost:3000')
})