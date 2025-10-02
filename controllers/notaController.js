const Nota = require('../models/Notas') // importamos el esquema de la info para poder manipularla

// crear nota
exports.crearNota = async(req,res) => {
    try {
        let data_nota = new Nota(req.body);
        await data_nota.save();
        res.send(data_nota);
    } catch (error) {
        console.log(error)
        res.status(500).send({mesage: 'error al cargar la nota'})// error 500 porque es error del backend
    }
}

//mostrar notas
exports.obtenerNotas = async(req,res) =>{
    try {
        const data_notas = await Nota.find();
        res.json(data_notas);
    } catch (error) {
        console.log(error);
        res.status(500).send({mesage: 'error al cargar la nota'})
    }
}

//obtener por id
exports.ObternerNotaPorId = async (req,res) => {
    try {
        const data_nota = await Nota.findById(req.params.id)
        if (!data_nota) { // si la nota no existe
            res.status(404).json({mesage: 'Nota no encontrada'});
        }

        res.json(data_nota);
    } catch (error) {
        console.log(error)
        res.status(500).send({mesage: 'error al obteber la nota'});
    }
}

// modificar nota
exports.actualizarNota = async(req,res) =>{
    try {
        const {titulo,nota} = req.body
        let data_nota = await Nota.findById(req.params.id)

        if (!data_nota) {
            return res.status(404).json({mesage: 'Nota no encontrada'});
        }

        data_nota = await Nota.findByIdAndUpdate(
            {_id: req.params.id},
            {titulo, Nota},// esto actualiza el body de la solicitud
            {new: true} // devuelve documento actualizado
        )
    } catch (error) {
        console.log(error)
        res.status(500).send({mesage: 'error al actualizar la nota'})
    }
}

exports.eliminarNota = async (req,res) =>{
    try {
        const data_nota = await Nota.findById(req.params.id);
        if(!data_nota){
            return res.status(404).json({mesage: 'nota no encontrada'})
        }
        await Nota.findByIdAndDelete(req.params.id);
        res.json({mesage: 'Nota eliminada correctamente'})
    } catch (error) {
        console.log(error)
        res.status(500).send({mesage: 'error al eliminar la nota'})
    }
}