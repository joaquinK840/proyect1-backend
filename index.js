require('dotenv').config();

const express = require('express');
const conectarDB = require('./config/db'); // enlazamos el archivo para conectar la Base de datos
const router = require('./routes/Nota');
const authRouter = require('./routes/auth');
const cors = require('cors');

const app = express();

conectarDB()

app.use(cors()); // habilitar CORS para todas las rutas


const port = 3000;

//middleware para leer datos en formato JSON
app.use(express.json()); // al ponerlo aqui todas las rutas admiten formato JSON

app.use('/api', router);// usar las rutas de notas
app.use('/api/auth', authRouter); // usar las rutas de autenticación

app.get('/', (req,res) =>{ 
    res.send("hola mundo desde express");
})

app.listen(port, () => {
    console.log (`servidor corriendo en http://localhost:${port}`)
})