import pandas as pd 
df = pd.read_excel('./csv/database.xlsx')

# We use pandas to create a normalization to the original database, with this library we can clean and organize
# the data

# here i'm creating a table for clients, with their columns and data of each column

clients_df = df[['client_name','email', 'identify_document','adress','phone_number']].drop_duplicates().reset_index(drop=True)
clients_df['id_client'] = clients_df.index + 1

# here I organiza the index of each column, so the first colummn that will appear is id_client, next client_name, and the others
clients_df_export = clients_df[['id_client',  'client_name', 'identify_document',  'phone_number', 'email', 'adress'  ]]

#clients_df_export.to_csv('/home/cris/Escritorio/tupuedescris/csv/clients.csv', index=False)

invoces_df = df[['number_invoce', 'billing_period', 'invoced_amount', 'payed_amount']].drop_duplicates().reset_index(drop=True)
invoces_df['id_invoce'] = invoces_df.index + 1

invoces_df_export = invoces_df[['id_invoce', 'number_invoce', 'invoced_amount', 'payed_amount','billing_period']]

#invoces_df_export.to_csv('/home/cris/Escritorio/tupuedescris/csv/invoces2.csv', index=False)





transactions_df = df.merge(clients_df, on="client_name")
transactions_df = transactions_df.merge(invoces_df, on='number_invoce')

transactions_df_table = transactions_df[[ 'id_transaction', 'id_client', 'id_invoce',
                             'plataform_used', 'date_time_transaction', 'type_transaction', 'amount_transaction', 'status_transaction', 
                              ]].copy()

transactions_df_export = transactions_df_table[['id_transaction', 'id_client', 'id_invoce',
                             'plataform_used', 'date_time_transaction', 'type_transaction', 'amount_transaction', 'status_transaction']]

transactions_df_export.to_csv('/home/cris/Escritorio/tupuedescris/csv/transactions.csv', index=False)
#medico_especialidad_export.to_csv('/home/nocturnal/Escritorio/crudsitoclinic/csv/medico_especialidad.csv', index=False)
# pacientes_df.to_csv('/home/nocturnal/Escritorio/crudsitoclinic/csv/pacientes.csv', index=False)
# medicos_df.to_csv('/home/nocturnal/Escritorio/crudsitoclinic/csv/medicos.csv', index=False)
#especialidad_export.to_csv('/home/nocturnal/Escritorio/crudsitoclinic/csv/especialidades.csv', index=False)
# print("archivos exportados correctamente :3.")

