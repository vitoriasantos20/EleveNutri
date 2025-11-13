const fs = require("fs-extra");
const path = require("path");

const dbPath = path.join(__dirname, "../database/usuarios.json");

async function listarUsuarios(req, res) {
  try {
    const data = await fs.readJson(dbPath).catch(() => []);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Erro ao listar usuários." });
  }
}

async function cadastrarUsuario(req, res) {
  try {
    const novoUsuario = req.body;
    let usuarios = await fs.readJson(dbPath).catch(() => []);
    novoUsuario.id = Date.now().toString();
    usuarios.push(novoUsuario);
    await fs.writeJson(dbPath, usuarios, { spaces: 2 });
    res.status(201).json({ message: "Usuário cadastrado com sucesso!" });
  } catch (error) {
    res.status(500).json({ error: "Erro ao cadastrar usuário." });
  }
}

async function excluirUsuario(req, res) {
  try {
    const { id } = req.params;
    let usuarios = await fs.readJson(dbPath).catch(() => []);
    usuarios = usuarios.filter(u => u.id !== id);
    await fs.writeJson(dbPath, usuarios, { spaces: 2 });
    res.json({ message: "Usuário excluído com sucesso!" });
  } catch (error) {
    res.status(500).json({ error: "Erro ao excluir usuário." });
  }
}

module.exports = { listarUsuarios, cadastrarUsuario, excluirUsuario };