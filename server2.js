const express = require('express');
const app = express();

app.get('/',(req,res) =>{
    res.send("jjj");
})

app.get('/login',(req,res) => {
    res.redirect('/namak');
})

app.get('/namak', (req,res) =>{
    res.send("haalo");
})

app.listen(3000, () =>{
    console.log("the localhost is running");
})