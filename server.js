const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors())
app.use(bodyParser.json())

connection = require('./db');


// CRUD Pacientes
app.get('/pacientes', (req, res) => {
    connection.query('SELECT * FROM pacientes', (error, result) => {
        if (error) throw error;
        res.json(result);
    });
});

app.post('/pacientes', (req, res) => {
    const { nombre_paciente, correo } = req.body;
    connection.query('INSERT INTO pacientes (nombre_paciente, correo) VALUES (?, ?)', [nombre_paciente, correo], (error, result) => {
        if (error) throw error;
        res.json({ mensaje: "Paciente agregado correctamente", id_paciente: result.insertId });
    });
});

// dspues de pacientes/ colocamos el id del paciente no ":id_paciente"
app.put('/pacientes/:id_paciente', (req, res) => {
    const { id_paciente } = req.params;
    const { nombre_paciente, correo } = req.body;
    connection.query('UPDATE pacientes SET nombre_paciente = ?, correo = ? WHERE id_paciente = ?', [nombre_paciente, correo, id_paciente], (error, result) => {
        if (error) throw error;
        res.json({ mensaje: "Paciente actualizado correctamente" });
    });
});

app.delete('/pacientes/:id_paciente', (req, res) => {
    const { id_paciente } = req.params;
    connection.query('DELETE FROM pacientes WHERE id_paciente = ?', [id_paciente], (error, result) => {
        if (error) throw error;
        res.json({ mensaje: "Paciente eliminado correctamente" });
    });
});

//  // CRUD Especialidades
// app.get('/especialidades', (req, res) => {
//     connection.query('SELECT * FROM especialidades', (error, result) => {
//         if (error) throw error;
//         res.json(result);
//     });
// });

// app.post('/especialidades', (req, res) => {
//     const { nombre_especialidad } = req.body;
//     connection.query('INSERT INTO especialidades (nombre_especialidad) VALUES (?)', [nombre_especialidad], (error, result) => {
//         if (error) throw error;
//         res.json({ mensaje: "Especialidad agregada correctamente", id_especialidad: result.insertId });
//     });
// });

// app.put('/especialidades/:id_especialidad', (req, res) => {
//     const { id_especialidad } = req.params;
//     const { nombre_especialidad } = req.body;
//     connection.query('UPDATE especialidades SET nombre_especialidad = ? WHERE id_especialidad = ?', [nombre_especialidad, id_especialidad], (error, result) => {
//         if (error) throw error;
//         res.json({ mensaje: "Especialidad actualizada correctamente" });
//     });
// });

// app.delete('/especialidades/:id_especialidad', (req, res) => {
//     const { id_especialidad } = req.params;
//     connection.query('DELETE FROM especialidades WHERE id_especialidad = ?', [id_especialidad], (error, result) => {
//         if (error) throw error;
//         res.json({ mensaje: "Especialidad eliminada correctamente" });
//     });
// });

// // CRUD Medicos
// app.get('/medicos', (req, res) => {
//     connection.query('SELECT * FROM medicos', (error, result) => {
//         if (error) throw error;
//         res.json(result);
//     });
// });

// app.post('/medicos', (req, res) => {
//     const { nombre_medico, correo } = req.body;
//     connection.query('INSERT INTO medicos (nombre_medico, correo) VALUES (?, ?)', [nombre_medico, correo], (error, result) => {
//         if (error) throw error;
//         res.json({ mensaje: "Médico agregado correctamente", id: result.insertId });
//     });
// });

// app.put('/medicos/:id', (req, res) => {
//     const { id } = req.params;
//     const { nombre_medico, correo } = req.body;
//     connection.query('UPDATE medicos SET nombre_medico = ?, correo = ? WHERE id = ?', [nombre_medico, correo, id], (error, result) => {
//         if (error) throw error;
//         res.json({ mensaje: "Médico actualizado correctamente" });
//     });
// });

// app.delete('/medicos/:id', (req, res) => {
//     const { id } = req.params;
//     connection.query('DELETE FROM medicos WHERE id = ?', [id], (error, result) => {
//         if (error) throw error;
//         res.json({ mensaje: "Médico eliminado correctamente" });
//     });
// });

// // CRUD Citas
// app.get('/citas', (req, res) => {
//     connection.query('SELECT * FROM citas', (error, result) => {
//         if (error) throw error;
//         res.json(result);
//     });
// });

// app.post('/citas', (req, res) => {
//     const { id_paciente, id_medico, fecha, motivo } = req.body;
//     connection.query('INSERT INTO citas (id_paciente, id_medico, fecha, motivo) VALUES (?, ?, ?, ?)', [id_paciente, id_medico, fecha, motivo], (error, result) => {
//         if (error) throw error;
//         res.json({ mensaje: "Cita agregada correctamente", id: result.insertId });
//     });
// });

// app.put('/citas/:id', (req, res) => {
//     const { id } = req.params;
//     const { id_paciente, id_medico, fecha, motivo } = req.body;
//     connection.query('UPDATE citas SET id_paciente = ?, id_medico = ?, fecha = ?, motivo = ? WHERE id = ?', [id_paciente, id_medico, fecha, motivo, id], (error, result) => {
//         if (error) throw error;
//         res.json({ mensaje: "Cita actualizada correctamente" });
//     });
// });

// app.delete('/citas/:id', (req, res) => {
//     const { id } = req.params;
//     connection.query('DELETE FROM citas WHERE id = ?', [id], (error, result) => {
//         if (error) throw error;
//         res.json({ mensaje: "Cita eliminada correctamente" });
//     });
// });







// Consulta compleja: citas con datos de paciente, médico y especialidad
app.get('/reporte-citas', (req, res) => {
    const sql = `
        SELECT c.id AS id_cita, c.fecha, c.motivo,
               p.id_paciente, p.nombre_paciente, p.correo AS correo_paciente,
               m.id AS id_medico, m.nombre_medico, m.correo AS correo_medico,
               e.id AS id_especialidad, e.nombre_especialidad
        FROM citas c
        JOIN pacientes p ON c.id_paciente = p.id_paciente
        JOIN medicos m ON c.id_medico = m.id
        LEFT JOIN medico_especialidad me ON m.id = me.id_medico
        LEFT JOIN especialidades e ON me.id_especialidad = e.id
        ORDER BY c.fecha DESC
    `;
    connection.query(sql, (error, result) => {
        if (error) throw error;
        res.json(result);
    });
});

app.listen(3000, () => {
    console.log('Servididor corriendo en http://localhost:3000');

})
