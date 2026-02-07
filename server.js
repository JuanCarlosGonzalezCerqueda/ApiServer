const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const connection = mysql.createConnection({
    host: process.env.DB_HOST || 'mysql',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_NAME || 'adpro'
});
connection.connect(error => {
    if (error) throw error;
    console.log("Conexión exitosa a la base de datos.");
});
app.get('/proyectos', (req, res) => {
    connection.query('SELECT * FROM proyectos', (error, results) => {
        if (error) throw error;
        res.json(results);
    });
});
app.get('/tareas', (req, res) => {
    connection.query('SELECT * FROM tareas', (error, results) => {
        if (error) throw error;
        res.json(results);
    });
});
app.get('/usuarios', (req, res) => {
    connection.query('SELECT * FROM usuarios', (error, results) => {
        if (error) throw error;
        res.json(results);
    });
});
app.post('/proyectos', (req, res) => {
    const nuevoProyecto = req.body;
    const query = 'INSERT INTO Proyectos (nombre, descripcion, destimados) VALUES (?, ?, ?)';
    connection.query(query, [nuevoProyecto.nombre, nuevoProyecto.descripcion, nuevoProyecto.destimados], (error, results) => {
        if (error) throw error;
        res.status(201).send("Proyecto añadido con éxito.");
    });
});
app.post('/tareas', (req, res) => {
    const nuevaTarea = req.body;
    const query = 'INSERT INTO Tareas (nombre, descripcion, destimados,idpro) VALUES (?, ?, ?, ?)';
    connection.query(query, [nuevaTarea.nombre, nuevaTarea.descripcion, nuevaTarea.destimados, nuevaTarea.idpro], (error, results) => {
        if (error) throw error;
        res.status(201).send("Tarea añadida con éxito.");
    });
});
app.post('/usuarios', (req, res) => {
    const nuevoUsuario = req.body;
    const query = 'INSERT INTO Usuarios (nombre, apaterno, amaterno) VALUES (?, ?, ?)';
    connection.query(query, [nuevoUsuario.nombre, nuevoUsuario.apaterno, nuevoUsuario.amaterno], (error, results) => {
        if (error) throw error;
        res.status(201).send("Usuario añadido con éxito.");
    });
});
app.put('/proyectos/:id', (req, res) => {
    const { id } = req.params;
    const { nombre, descripcion, destimados } = req.body;
    const query = 'UPDATE Proyectos SET nombre = ?, descripcion = ?, destimados = ? WHERE id = ?';
    connection.query(query, [nombre, descripcion, destimados, id], (error, results) => {
        if (error) throw error;
        res.send("Proyecto actualizado con éxito.");
    });
});
app.put('/tareas/:id', (req, res) => {
    const { id } = req.params;
    const { nombre, descripcion, destimados, idpro } = req.body;
    const query = 'UPDATE Tareas SET nombre = ?, descripcion = ?, destimados = ?, idpro = ? WHERE id = ?';
    connection.query(query, [nombre, descripcion, destimados, idpro, id], (error, results) => {
        if (error) throw error;
        res.send("Tarea actualizada con éxito.");
    });
});
app.put('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    const { nombre, apaterno, amaterno } = req.body;
    const query = 'UPDATE Usuarios SET nombre = ?, apaterno = ?, amaterno = ? WHERE id = ?';
    connection.query(query, [nombre, apaterno, amaterno, id], (error, results) => {
        if (error) throw error;
        res.send("Usuario actualizado con éxito.");
    });
});

app.delete('/proyectos/:id', (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM Proyectos WHERE id = ?';
    connection.query(query, [id], (error, results) => {
        if (error) throw error;
        res.send("Proyecto eliminado con éxito.");
    });
});
app.delete('/tareas/:id', (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM Tareas WHERE id = ?';
    connection.query(query, [id], (error, results) => {
        if (error) throw error;
        res.send("Tarea eliminada con éxito.");
    });
});
app.delete('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM Usuarios WHERE id = ?';
    connection.query(query, [id], (error, results) => {
        if (error) throw error;
        res.send("Usuario eliminado con éxito.");
    });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});