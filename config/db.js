const mongoose = require('mongoose')

const conectarDB = async () => {
    try {
        const dbUri = process.env.DB_MONGO // database URL
        if (!dbUri) { // si no existe
            throw new Error ("No se ha definido la variable de entonto DB_MONGO"); // arrojamos el error
        }
        await mongoose.connect(dbUri,{});
        console.log("conexion a la base de dadtos exitosa")
    } catch (error) {
        console.log("error al conectar a la base de datos", error.message)
        process.exit(1)// termina el proceso si hay un error de conexion
    }
}
module.exports = conectarDB;