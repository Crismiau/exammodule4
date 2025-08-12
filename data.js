const fs = require('fs');
const csv = require('csv-parser');

// funcion para normalizar datos
function minusculas(valor){
    if(!valor) return null;
    return valor.toString().trim().toLowerCase();
}

const connection = require('./db')

// pacientes

fs.createReadStream('./csv/pacientes.csv')
.pipe(csv())
.on('data', (row) => {
    const {nombre_paciente, correo} = row
    connection.query('INSERT INTO pacientes (nombre_paciente, correo) VALUES (?,?)', [nombre_paciente, correo], (error, resul) => {
        if(error) throw error;
    })
})
.on('end', () => {
    console.log("todos los datos de pacientes fueron ingresados correctamente");
    connection.query('SELECT * FROM pacientes LIMIT 5', (error, result) => {
        if(error) throw error;
        console.log("mira cris la consulta de correos de pacientes con un limit de registros de 5", result )
    })
})



// MEDICOS

fs.createReadStream('./csv/medicos.csv')
.pipe(csv())
.on('data', (row) => {

    const nombre_medico = minusculas(row.nombre_medico)

    connection.query('INSERT INTO medicos (nombre_medico) VALUES (?)', [nombre_medico], (error)=> {
        if(error) throw error;
    })
})
.on('end', ()=> {
    console.log("Los datos de los medicos fueron agregados satisfactoriamente!");
    connection.query('SELECT * FROM medicos LIMIT 5', (error, result)=> {
        if(error) throw error;
        console.log("Consulta seleccionada hecha :3! consulta: ", result)
    })
})



// // especialidades

fs.createReadStream('./csv/especialidades.csv')
.pipe(csv())
.on('data', (row) => {

    const nombre_especialidad = minusculas(row.nombre_especialidad)

    connection.query('INSERT INTO especialidades (nombre_especialidad) VALUES (?)', [nombre_especialidad], (error)=> {
        if(error) throw error;
    })
})
.on('end', ()=> {
    console.log("Los datos de las especialidades fueron agregados satisfactoriamente!");
    connection.query('SELECT * FROM especialidades LIMIT 5', (error, result)=> {
        if(error) throw error;
        console.log("Consulta seleccionada hecha :3! consulta: ", result)
    })
})


//medico especialidad

fs.createReadStream('./csv/medico_especialidad.csv')
.pipe(csv())
.on('data', (row) => {

const {id_medico, id_especialidad } = row

    connection.query('INSERT INTO medico_especialidad (id_medico, id_especialidad) VALUES (?, ?)', [id_medico, id_especialidad], (error)=> {
        if(error) throw error;
    })
})
.on('end', ()=> {
    console.log("Los datos de medico_especialidad fueron agregados satisfactoriamente!");
    connection.query('SELECT * FROM medico_especialidad LIMIT 5', (error, result)=> {
        if(error) throw error;
        console.log("Consulta seleccionada hecha :3! consulta: ", result)
    })
})


// citas


fs.createReadStream('./csv/citas.csv')
.pipe(csv())
.on('data', (row)=> {
    const {id_paciente, id_medico_especialidad, motivo_cita, descripcion_cita, fecha_cita, hora_cita} = row
    
    const ubicacion = minusculas(row.ubicacion)
    const metodo_pago = minusculas(row.metodo_pago)
    const estado_cita = minusculas(row.estado_cita)

    connection.query('INSERT INTO citas (id_paciente, id_medico_especialidad, motivo_cita, descripcion_cita, fecha_cita, hora_cita, ubicacion, metodo_pago, estado_cita) VALUES (?,?,?,?,?,?,?,?,?)', [id_paciente, id_medico_especialidad, motivo_cita, descripcion_cita, fecha_cita, hora_cita, ubicacion, metodo_pago, estado_cita], (error) => {
        if(error) throw error;
    }) 
})
.on('end', () => {
    console.log("Datos de citas insertados correctamente!")
    connection.query('SELECT * FROM citas LIMIT 5', (error, result) => {
        if(error) throw error;
        console.log("Todo bien!", result)
    })
})