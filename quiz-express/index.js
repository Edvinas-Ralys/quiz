const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mysql = require('mysql')

const app = express()
const port = process.env.PORT || 5000

app.use(bodyParser.urlencoded({extended: false}))
app.use(bodyParser.json())

// My SQL
const connection = mysql.createConnection({
    host:`localhost`,
    user:`root`,
    password: ``,
    database:`quiz`
})

connection.connect()

//Get all users
app.get(`/`, (req, res) =>{
    console.log(`Request /`)
    res.send(`Hello, World`)
})


//Listen enviroment or port
app.listen(port, _=>{
    console.log(`Listening on port: ${port}`)
})