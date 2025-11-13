from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import json
import os
import time
import random
import sqlite3 

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
FRONTEND_FOLDER = os.path.join(SCRIPT_DIR, '..', 'Site-Nutricao')

app = Flask(__name__,
            template_folder=FRONTEND_FOLDER,
            static_folder=FRONTEND_FOLDER,
            static_url_path='')
CORS(app)

DB_FILE = 'database.db' 

def gerar_id():
    timestamp = int(time.time() * 1000); aleatorio = random.randint(0, 9000); return f"u_{timestamp}_{aleatorio}"
def calcular_imc(peso, altura):
    if not peso or not altura or float(altura) == 0: return None
    return round(float(peso) / (float(altura) ** 2), 2)

def get_db_connection():
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row 
    return conn


@app.route('/api/usuarios', methods=['GET'])
def get_usuarios():
    """Lê todos os usuários do banco SQLite."""
    conn = get_db_connection()
    usuarios_rows = conn.execute('SELECT * FROM usuarios').fetchall()
    conn.close()
    
    usuarios_lista = [dict(row) for row in usuarios_rows]
    return jsonify(usuarios_lista)

@app.route('/api/usuarios', methods=['POST'])
def add_usuario():
    """Adiciona um novo usuário no banco SQLite."""
    dados = request.json
    if not all(k in dados for k in ('nome', 'email', 'peso', 'altura')):
        return jsonify({"erro": "Dados incompletos"}), 400
        
    novo_usuario = { 
        "id": gerar_id(), 
        "nome": dados['nome'], 
        "email": dados['email'], 
        "peso": float(dados['peso']), 
        "altura": float(dados['altura']),
        "plano": dados.get('plano', 'não definido') 
    }
    
    try:
        conn = get_db_connection()
        conn.execute('''
            INSERT INTO usuarios (id, nome, email, peso, altura, plano)
            VALUES (?, ?, ?, ?, ?, ?)
        ''', (novo_usuario['id'], novo_usuario['nome'], novo_usuario['email'], 
              novo_usuario['peso'], novo_usuario['altura'], novo_usuario['plano']))
        conn.commit()
        conn.close()
    except sqlite3.Error as e:
        print(f"Erro no banco de dados: {e}")
        return jsonify({"erro": "Erro interno ao salvar."}), 500
    
    return jsonify(novo_usuario), 201

@app.route('/api/usuarios/<string:id_usuario>', methods=['DELETE'])
def delete_usuario(id_usuario):
    """Exclui um usuário do banco SQLite pelo ID."""
    conn = get_db_connection()
    
    cursor = conn.execute('DELETE FROM usuarios WHERE id = ?', (id_usuario,))
    conn.commit()
    rows_affected = cursor.rowcount
    conn.close()
    
    if rows_affected == 0:
        return jsonify({"erro": "Usuário não encontrado"}), 404
        
    return jsonify({"sucesso": "Usuário excluído"}), 200


@app.route('/')
def index():
    return render_template('index.html', active_page='index')
@app.route('/index.html')
def index_html():
    return render_template('index.html', active_page='index')
@app.route('/planos.html')
def planos():
    return render_template('planos.html', active_page='planos')
@app.route('/receitas.html')
def receitas():
    return render_template('receitas.html', active_page='receitas')
@app.route('/sobre.html')
def sobre():
    return render_template('sobre.html', active_page='sobre')
@app.route('/suporte.html', methods=['GET', 'POST'])
def suporte():
    mensagem_enviada = False 
    if request.method == 'POST':
        nome = request.form.get('nome'); email = request.form.get('email'); mensagem = request.form.get('mensagem')
        print(f"--- MENSAGEM DE SUPORTE: {nome} ({email}) ---"); print(mensagem); print("--- FIM ---")
        mensagem_enviada = True
    return render_template('suporte.html', active_page='suporte', mensagem_enviada=mensagem_enviada)
@app.route('/cadastro.html')
def cadastro():
    return render_template('cadastro.html', active_page='planos') 
@app.route('/admin.html')
def admin_page():
    """Serve a página de admin (lista, cadastro, imc)."""
    return render_template('admin.html', active_page='suporte')

if __name__ == '__main__':
    print("🚀 Servidor Python (com SQLite) rodando em http://localhost:5000")
    app.run(host='0.0.0.0', debug=True, port=5000) 