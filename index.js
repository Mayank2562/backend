require('dotenv').config()
const express=require("express");
const app=express();
const port=1000;
app.get('/', (req, res) => {
    res.send("<h1>This is first page</h1>");
})
app.get('/instagram', (req, res) => {
    res.send("<h2>This is instagram page</h2>");
})
app.get('/youtube', (req, res) => {
    res.send("<h3>This is youtube page</h3>");
})
app.listen(process.env.PORT, () => {
    console.log(`Example app listening to the port ${port}`);
})