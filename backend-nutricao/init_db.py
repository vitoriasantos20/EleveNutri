import sqlite3

DB_FILE = 'database.db'

conn = sqlite3.connect(DB_FILE)

cursor = conn.cursor()

cursor.execute('''
    CREATE TABLE IF NOT EXISTS usuarios (
        id TEXT PRIMARY KEY,
        nome TEXT NOT NULL,
        email TEXT NOT NULL,
        peso REAL,
        altura REAL,
        plano TEXT
    )
''')

conn.commit()

conn.close()

print(f"Banco de dados '{DB_FILE}' e tabela 'usuarios' criados com sucesso!")