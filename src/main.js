const express = require('express')
const swaggerUi = require('swagger-ui-express')
const YAML = require('yamljs')
const mongoose = require('mongoose')
const path = require('path')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 3000
const MONGODB_URI = process.env.MONGODB_URI

const routerUser= require('./routes/userRoutes')
const routerPost=require('./routes/postRoutes')
const routerPostImage = require('./routes/postImageRoutes')
const routerTag = require('./routes/tagRoutes')
const routerComment = require('./routes/commentRoutes')

const swaggerDocument = YAML.load(path.join(__dirname, '../swagger.yaml'))

const redisClient = require("./redis/redis")

// --- Cargar pantalla de inicio ---
app.use(express.static(path.join(__dirname, '../assets')));

app.use(express.json())

app.use('/users', routerUser)
app.use('/posts', routerPost)
app.use('/post-images', routerPostImage)
app.use('/tags', routerTag)
app.use('/comments', routerComment)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))

// --- INICIALIZACIÓN DEL SERVIDOR Y BASE DE DATOS ---
const startServer = async ()=>{
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Conexión establecida con MongoDB");

    await redisClient.connect();

    app.listen(PORT, async () =>{
      console.log(`API corriendo en http://localhost:${PORT}`);
    })
  } catch (error) {
    console.error("Error al inicializar el servidor:", error.message);
    process.exit(1) //Finaliza el proceso si la BD falla
  }
}

startServer()