const express = require("express");
const app = express();

app.get("/",(req,res)=>{
    res.send("hello world, how are you doing today");
});

app.listen("3000",()=>{
    console.log("listening on port 3000");
});