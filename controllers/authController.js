const Usuario = require('../models/Usuario');
const bycrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.registrarUsuario = async (req, res) => {
    const { nombre, correo, contraseña } = req.body;

    try {
        // Verificar si el usuario ya existe
        let usuario = await Usuario.findOne({ correo });
        if (usuario) {
            return res.status(400).json({ msg: 'El usuario ya existe' });
        }

        usuario = new Usuario({nombre,correo,contraseña});
        const salt = await bycrypt.genSalt(10);
        usuario.contraseña = await bycrypt.hash(contraseña, salt);

        // Guardar el usuario en la base de datos
        await usuario.save();
        const payload = {usuario: {id: usuario.id}};

        
        // Generar un token JWT
        const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, {
            expiresIn: "1h" // 1 hora
        });

        res.status(201).json({ token });

    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error del servidor' });
    }
}

exports.autenticarUsuario = async (req, res) => {
    const { correo, contraseña } = req.body;

    try {
        // Verificar si el usuario existe
        let usuario = await Usuario.findOne({ correo });
        if (!usuario) {
            return res.status(400).json({ msg: 'usario inexistente' });
        }

        // Verificar la contraseña
        const esMatch = await bycrypt.compare(contraseña, usuario.contraseña);
        if (!esMatch) {
            return res.status(400).json({ msg: 'contraseña incorrecta' });
        }

        const payload = {usuario: {id: usuario.id}
        };

        // Generar un token JWT
        const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, {
            expiresIn: "1h" // 1 hora
        });

        res.json({ token });

    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error del servidor' });
    }
}