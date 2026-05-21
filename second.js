const express = require('express');
const router = express.Router();
const Person = require('./../models/Person');

router.post('/', async(req,res) =>{
    try{
        const data = req.body;
        const newPerson = new Person(data);
        const response = await newPerson.save();
        console.log('data saved');
        res.status(201).json(response);
    }catch(err){
        console.log(err);
        res.status(500).json({message:'internal server error'});
    }
})

router.get('/',async(req,res) =>{
    try{
        const data = await Person.find();
        console.log('data fetched');
        res.status(200).json(data);
    }catch(err){
        console.log(err);
        res.status(500).json({message:'internal server error'});
    }
})

router.put('/:id',async(req,res) =>{
    try{
    const personId = req.params.id;
    const updateID = req.body;
    const response = await Person.findByIdAndUpdate
    (personId, updateID,{
        new:true,
        runValidators: true
    })
    if(!response)
        return res.status(404).json({message: 'person not found'});
    console.log('data updated');
    res.status(200).json(response)
    }catch(err){
        console.log(err);
        res.status(500).json({message:'internal server error'});
    }

})

router.delete('/:id',async(req,res) =>{
    try{
        const personId = req.params.id;
        const resposne = await Person.findByIdAndDelete(personId);
        if(!response)
            return res.status(404).json({error: 'person not found'});
        console.log('data deleted');
        res.status(200).json(response)
        }catch(err){
            console.log(err);
        res.status(500).json({message:'internal server error'});
    }
})

router.get('/:city',async(req,res) =>{
    try{
    const city = req.params.city;
    if(city === 'delhi' || city === 'agra'){
        const response = await Person.find({city:city})
    console.log('data fetched');
    res.status(200).json(response);
}else {
    res.status(404).json({message:' invalid city'})
}
}catch(err){
 console.log(err);
        res.status(500).json({message:'internal server error'});
}

})
