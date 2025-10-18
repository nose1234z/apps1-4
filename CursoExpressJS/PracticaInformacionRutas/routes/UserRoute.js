const express = require('express');
const api = express.Router();

let usuarios = [
    { id: 1, nombre: 'Math Jhon', edad: 25 },
    { id: 2, nombre: 'Jane Doe', edad: 30 },
    { id: 3, nombre: 'Peter Jones', edad: 42 },
    { id: 4, nombre: 'Sarah Smith', edad: 28 },
    { id: 5, nombre: 'Tom Brown', edad: 35 }
];

// Obtener todos los usuarios con filtro por nombre
api.get('/usuarios', (req, res) => {
    const { nombre } = req.query;
    if (nombre) {
        const usuariosFiltrados = usuarios.filter(u => u.nombre.toLowerCase().includes(nombre.toLowerCase()));
        return res.json(usuariosFiltrados);
    }
    res.json(usuarios);
});

// Agregar un nuevo usuario
api.post('/usuarios', (req, res) => {
    const nuevoUsuario = req.body;
    nuevoUsuario.id = usuarios.length > 0 ? Math.max(...usuarios.map(u => u.id)) + 1 : 1;
    usuarios.push(nuevoUsuario);
    res.status(201).json(nuevoUsuario);
});

// Obtener un usuario por id
api.get('/usuarios/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const usuario = usuarios.find(u => u.id === id);
    if (!usuario) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    res.json(usuario);
});

// Eliminar un usuario por id
api.delete('/usuarios/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const usuarioIndex = usuarios.findIndex(u => u.id === id);
    if (usuarioIndex === -1) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    usuarios.splice(usuarioIndex, 1);
    res.status(204).send();
});

module.exports = api;
