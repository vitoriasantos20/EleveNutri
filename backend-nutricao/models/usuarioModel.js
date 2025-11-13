class Usuario {
  constructor(nome, email, peso, altura) {
    this.id = Date.now().toString();
    this.nome = nome;
    this.email = email;
    this.peso = peso;
    this.altura = altura;
  }
}

module.exports = Usuario;