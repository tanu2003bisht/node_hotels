const express = require('express');
const router = express.Router();

const MenuItem = require('./../models/MenuItem');

//post method to add the menuItem data
router.post('/', async(req,res) =>{
  try{
    const data= req.body;
    const newMenu = new MenuItem(data);
    const response = await newMenu.save();
    console.log('data saved');
    res.status(200).json(response);
  }catch(err){
    console.log(err);
    res.status(500).json({error:'internal error'});
  }
})


//get method
router.get('/', async(req,res) =>{
  try{
    const data = await MenuItem.find();
    console.log('fetched');
    res.status(200).json(data);
  }catch(err){
    console.log(err);
    res.status(500).json({error:'internal error'});
  }
})

router.get('/:tasteType', async(req,res) =>{
  try{
    const tasteType = req.params.tasteType;//extract the tasteType from the url parameter
  if(tasteType == 'spicy' || tasteType == 'sour' || tasteType == 'sweet'){
    const response = await MenuItem.find({taste:tasteType});
    console.log('response fetched');
    res.status(200).json(response);
  }else{
    res.status(404).json({error:'invalid tasteType'});
  }
  }catch(err){
    console.log(err);
    res.status(500).json({error:'internal error'});
  }
})

module.exports = router;