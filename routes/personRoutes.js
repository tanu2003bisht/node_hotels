const express = require('express');
const router = express.Router();

const Person = require('./../models/Person');

//POST route to add a person complete post method
router.post('/', async (req,res) => {

  try{
    const data = req.body //assuming the request body contains the person data
     //create new person document using mongoose model
   const newPerson = new Person(data);
   //save the new person to the database
   const response = await newPerson.save();
   console.log('data saved');
   res.status(200).json(response);
    }
    catch(err){
      console.log(err);
      res.status(500).json({error:'internal server error'});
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