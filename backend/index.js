require('dotenv').config()

const express = require('express')
const app = express()

const port = 4000;

app.get("/",(req, res)=>{
  res.send("hello world");
})

app.get('/twitter', (req, res)=>{
  res.send('hello durga');
})

app.get('/login',(req,res)=>{
  res.send("sdcfgflhfngfsfbs tome hfyuktuy")
})

app.listen(process.env.PORT,()=>{
  console.log(`Example app listening on port ${port}`);
})