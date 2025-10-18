const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para manipular la solicitud
app.use((req, res, next) => {
    // Realiza operaciones en la solicitud, por ejemplo, extraer datos
    console.log('SE HA REALIZADO UNA SOLICITUD');
    console.log('Solicitud recibida por:', req.headers['user-agent']);
    next(); // Pasa la solicitud al siguiente middleware/ruta
});

// Ruta final que envía la respuesta
app.get('/', (req, res) => {
    // Envía datos de respuesta al cliente
    res.send('¡Hola, soy una respuesta que fui procesada!');
});

// Ruta para devolver 5 estados de la republica
app.get('/estados', (req, res) => {
    const estados = ["Jalisco", "Sinaloa", "Nuevo León", "Veracruz", "Oaxaca"];
    res.json(estados);
});

// Ruta para devolver los primeros 10 números pares
app.get('/numeros-pares', (req, res) => {
    const pares = [];
    for (let i = 2; i <= 20; i += 2) {
        pares.push(i);
    }
    res.json(pares);
});

// Ruta para comparar dos números
app.get('/comparar/:num1/:num2', (req, res) => {
    const { num1, num2 } = req.params;
    const sonIguales = num1 === num2;
    res.json({ sonIguales });
});

// Ruta para generar un error 503
app.get('/error-503', (req, res, next) => {
    const error = new Error('SERVIDOR EN MANTENIMIENTO');
    error.status = 503;
    next(error);
});


app.get('/error', (req, res, next) => {
    try {
        // Generar un error
        throw new Error('Este es un error de ejemplo');
        res.send('¡Hola, soy una respuesta que fui procesada!');

    } catch (err) {
        // Enviar una respuesta de error al cliente
        res.status(500).json({ error: 'Ocurrió un error en el servidor' });
    }
});

// Middleware para manejar rutas no encontradas
app.use((req, res, next) => {
    const error = new Error('Ruta no encontrada');
    error.status = 404;
    next(error);
});

// Middleware de manejo de errores
app.use((err, req, res, next) => {
    // Obtener el código de estado por defecto o asignar 500 si no se proporciona
    const status = err.status || 500;

    // Enviar una respuesta de error al cliente
    res.status(status).json({ error: err.message });
});

app.listen(PORT, () => {
    console.log('Servidor escuchando en el puerto ' + PORT);
});
