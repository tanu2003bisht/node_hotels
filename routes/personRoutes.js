const express = require('express');
const router = express.Router();
const Person = require('./../models/Person');
const {jwtAuthMiddleware,generateToken} = require('./../jwt');

//POST route to add a person complete post method
router.post('/signup', async (req,res) => {

  try{
    const data = req.body //assuming the request body contains the person data
     //create new person document using mongoose model
   const newPerson = new Person(data);

   //save the new person to the database
   const response = await newPerson.save();
   console.log('data saved');

   const payload = {
            id: response.id
        }
        console.log(JSON.stringify(payload))
        const token = generateToken(payload)
        console.log('Token is:' , token)
        res.status(200).json({response: response, token: token})
    }
    catch(err){
      console.log(err);
      res.status(500).json({error:'internal server error'});
    }

  })

//Login route
router.post('/login',async(req,res) =>{
  try{
    //extract username and password from req body
    const {username,password} = req.body;


    //find the user by username
    const user = await Person.findOne({username:username});

    //if user does not exit or password does not match, return error
    if(!user || !(await user.comparePassword(password))){
      return res.status(401).json({error: 'Invalid username or password'})
    }
    //generate token
    const payload = {
      id: user.id,
      username: user.username
    }
    const token = generateToken(payload);

    //return token as response
    res.json({token})
  }catch(err){
    console.error(err);
    res.status(500).json({error: 'internal server error'});

  }
})

//profile routes
router.get('/profile', jwtAuthMiddleware,async (req,res) =>{
  try{
    const userData = req.user;
    console.log("user data:",userData);

    const userId = userData.id;
    const user = await Person.findById(userId);
    res.status(200).json(user);
  }catch(err){
    console.error(err);
    res.status(500).json({error: 'invalid server error'});
  }
})

  //get method to get the data
router.get('/', async(req, res) =>{
  try{
    const data = await Person.find();
    console.log('data fetched');
   res.status(200).json(data);
  }catch(err){
     console.log(err);
     res.status(500).json({error:'internal server error'});
  }
})


router.get('/:workType', async(req,res) =>{
  try{
    const workType = req.params.workType;//extract the workType from the url parameter
  if(workType == 'chef' || workType == 'waiter' || workType == 'manager'){
    const response = await Person.find({work:workType});
    console.log('response fetched');
    res.status(200).json(response);
  }else{
    res.status(404).json({error:'invalid workType'});
  }
  }catch(err){
    console.log(err);
    res.status(500).json({error:'internal error'});
  }
})


//update the record
router.put('/:id', async(req,res) =>{
    try{
        const personID = req.params.id; //extract the id from the url parameter
        const updatedPersonData = req.body; //updated data for the person

        const response = await Person.findByIdAndUpdate(personID, updatedPersonData,{
            new : true, //return the updated document
            runValidators: true, // run mongoose validation
        })

        if(!response){
            return res.status(404).json({error:'person not found' });
        }

        console.log('data updated');
        res.status(200).json(response);
    }catch(err){
        console.log(err);
        res.status(500).json({error:'internal error'});
    }
})

router.delete('/:id', async(req,res) =>{
    try{
         const personID = req.params.id; //extract the id from the url parameter

         //assuming u have a person model
         const response = await Person.findByIdAndDelete(personID);
         if(!response){
            return res.status(404).json({error:'person not found' });
        }

        console.log('data deleted');
        res.status(200).json({message: 'person deleted successfully' });

    }catch(err){
        console.log(err);
        res.status(500).json({error:'internal error'});
    }
})

module.exports = router;