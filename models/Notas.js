const mongoose = require('mongoose');

const notachema = mongoose.Schema({
    fecha:{
        type:Date,
        default: Date.now
    },
    titulo:{
        type: String,
        require: true
    },
    Nota:{
        type: String,
        require: true
    }
})

module.exports = mongoose.model('Nota', notachema)// exporto el esquema
