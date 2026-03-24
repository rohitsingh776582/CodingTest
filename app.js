

const express = require('express');
const app = express();

app.set  ('trust proxy',1);


const dataRoutes = require('./routes/dataRoutes')




app.use(express.json());
app.use(express.urlencoded({extended:true}))

app.use('/api',dataRoutes)

module.exports = app;
