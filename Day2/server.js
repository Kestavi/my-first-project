const express = require('express');

const app = express()//server instance karna


app.get('/',(req,res)=>{
    res.send("hello world")
})

app.get ("/about",(req,res)=>{
    res.send("hi ,THIS IS ABOUT PAGE!!!")
})

app.listen(3000)// server start karna

