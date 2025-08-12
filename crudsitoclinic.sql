CREATE DATABASE crudclinic;
USE crudclinic;

CREATE TABLE pacientes (
 id_paciente INT AUTO_INCREMENT PRIMARY KEY,
 nombre_paciente VARCHAR(50),
 correo VARCHAR(100)
 );
 
 CREATE TABLE medicos (
 id_medico INT AUTO_INCREMENT PRIMARY KEY,
 nombre_medico VARCHAR(50)
 );
 CREATE TABLE especialidades (
id_especialidad INT AUTO_INCREMENT PRIMARY KEY,
nombre_especialidad ENUM('dermatologia', 'pediatria', 'medicina general', 'cardiologia')
);

CREATE TABLE medico_especialidad(
id_medico_especialidad INT AUTO_INCREMENT PRIMARY KEY,
id_medico INT,
id_especialidad INT,
FOREIGN KEY (id_medico) REFERENCES medicos(id_medico) ON DELETE CASCADE,
FOREIGN KEY (id_especialidad) REFERENCES especialidades(id_especialidad) ON DELETE CASCADE 
);
 
 CREATE TABLE citas (
 id_cita INT AUTO_INCREMENT PRIMARY KEY,
 id_paciente INT,
 id_medico_especialidad INT,
 motivo_cita VARCHAR(100),
 descripcion_cita VARCHAR(150),
 fecha_cita DATE,
 hora_cita TIME, 
 ubicacion ENUM('sede norte', 'sede sur', 'sede centro'),
 metodo_pago ENUM('transferencia', 'efectivo', 'tarjeta crédito', 'tarjeta débito'),
 estado_cita ENUM('confirmada', 'cancelada', 'pendiente', 'reprogramada'),
 FOREIGN KEY (id_paciente) REFERENCES pacientes(id_paciente) ON DELETE CASCADE,
 FOREIGN KEY (id_medico_especialidad) REFERENCES medico_especialidad(id_medico_especialidad)
 );
 
 SELECT * FROM pacientes;
 SELECT * FROM medicos;
 SELECT * FROM especialidades;
 SELECT * FROM medico_especialidad;
 SELECT * FROM citas;
 
 DELETE FROM citas WHERE id_cita = NULL;
 
 DROP TABLE citas;
 
 SELECT 
 p.nombre_paciente,
 m.nombre_medico
 FROM pacientes p 
 JOIN medicos m ON p.id_paciente = m.id_medico;