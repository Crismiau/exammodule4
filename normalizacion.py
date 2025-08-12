import pandas as pd 
# aqui leemos el archivo xlsx desorganizado para organizarlo con py utilizando la funcion de read_excel
df = pd.read_excel('./csv/database.xlsx')

# luego creamos las entidades o las tablas correspondientes 
# hacemos eliminacion de duplicados y le agregamos id a cada registro de la entidad
pacientes_df = df[['nombre_paciente',]].drop_duplicates().reset_index(drop=True)
pacientes_df['id_paciente'] = pacientes_df.index + 1

# aqui realice una entidad correo ya que un paciente podia tener correos diferentes, por ende organice los
# los pacientes por su nombre unico, no por su correo, asi que en la database solo habria usuarios unicos 
# con un solo correo correspondiente
correos_unico = df[['nombre_paciente', 'correo']].drop_duplicates(subset=['nombre_paciente'])
pacientes_df = pacientes_df.merge(correos_unico, on='nombre_paciente', how='left')

# aqui organice el orden de las columnas para que coincidiera con el orden de columnas de la database en sql
pacientes_df = pacientes_df[['id_paciente', 'nombre_paciente', 'correo']]



especialidades_df = df[['especialidad']].drop_duplicates().reset_index(drop=True)
especialidades_df['id_especialidad'] = especialidades_df.index + 1

especialidad_export = especialidades_df[['id_especialidad', 'especialidad']]

medicos_df = df[['nombre_medico']].drop_duplicates().reset_index(drop=True)
medicos_df['id_medico'] = medicos_df.index + 1



medico_especialidad_df = df[['nombre_medico', 'especialidad']].drop_duplicates().reset_index(drop=True)
medico_especialidad_df = medico_especialidad_df.merge(medicos_df, on='nombre_medico')
medico_especialidad_df = medico_especialidad_df.merge(especialidades_df, on='especialidad')
medico_especialidad_df['id_medico_especialidad'] = medico_especialidad_df.index +1

medico_especialidad_export = medico_especialidad_df[['id_medico_especialidad', 'id_medico', 'id_especialidad']]


citas_df = df.merge(pacientes_df, on="nombre_paciente")
citas_df = citas_df.merge(medico_especialidad_df, on=['nombre_medico', 'especialidad'])

citas_df_final = citas_df[['id_paciente', 'id_medico_especialidad',
                            'fecha_cita', 'hora_cita', 'motivo', 'descripcion', 'ubicacion', 
                            'metodo_pago', 'estado_cita']].copy()

citas_df_final['id_cita'] = citas_df_final.index + 1

citas_df_export = citas_df_final[['id_cita', 'id_paciente', 'id_medico_especialidad',
                            'fecha_cita', 'hora_cita', 'motivo', 'descripcion', 'ubicacion', 
                            'metodo_pago', 'estado_cita']]

# citas_df_export.to_csv('/home/nocturnal/Escritorio/crudsitoclinic/csv/citas.csv', index=False)
#medico_especialidad_export.to_csv('/home/nocturnal/Escritorio/crudsitoclinic/csv/medico_especialidad.csv', index=False)
# pacientes_df.to_csv('/home/nocturnal/Escritorio/crudsitoclinic/csv/pacientes.csv', index=False)
# medicos_df.to_csv('/home/nocturnal/Escritorio/crudsitoclinic/csv/medicos.csv', index=False)
#especialidad_export.to_csv('/home/nocturnal/Escritorio/crudsitoclinic/csv/especialidades.csv', index=False)
# print("archivos exportados correctamente :3.")

