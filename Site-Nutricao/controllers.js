
async function cadastrarController(event) {
  if (event) event.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const peso = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value);
  const msgEl = document.getElementById('msg-cadastrar'); msgEl.textContent = '';
  if (!nome || !email || !peso || !altura) { msgEl.textContent = 'Preencha todos os campos corretamente.'; return; }
  
  const usuario = { nome, email, peso, altura, plano: 'app-admin' };
  const dao = new UsuarioDAO();
  
  const salvo = await dao.salvar(usuario); 
  
  if (salvo) {
      msgEl.textContent = 'Usuário cadastrado com sucesso!';
      document.getElementById('form-cadastrar').reset();
      renderListaUsuarios(); 
  } else {
      msgEl.textContent = 'Erro ao cadastrar. Tente novamente.';
  }
}

async function renderListaUsuarios() {
  const dao = new UsuarioDAO();
  const lista = await dao.listar();
  
  const container = document.getElementById('lista-usuarios');
  if (!lista.length) { container.innerHTML = '<div class="card">Nenhum usuário cadastrado ainda.</div>'; return; }
  
  container.innerHTML = lista.map(u => {
    const imc = (u.peso && u.altura) ? (u.peso / (u.altura * u.altura)).toFixed(2) : '-';
    const planoInfo = u.plano ? `Plano: ${u.plano}` : 'Plano: não definido'; 
    
    return `
    <div class="usuario card">
        <div>
            <strong>${u.nome}</strong>
            <div><small>${u.email}</small></div>
            <div><small>Peso: ${u.peso} kg · Altura: ${u.altura} m</small></div>
            <div><small style="color: #008cba; font-weight: bold;">${planoInfo}</small></div>
        </div>
        <div style="text-align:right">
            <div><strong>IMC ${imc}</strong></div>
            <div style="margin-top:8px">
                <button class="btn-excluir" data-id="${u.id}">Excluir</button>
            </div>
        </div>
    </div>`;
  }).join('');
  
  document.querySelectorAll('.btn-excluir').forEach(btn => {
    btn.addEventListener('click', async (ev) => {
      const id = ev.currentTarget.dataset.id;
      if (confirm('Tem certeza que deseja excluir este usuário?')) {
          const dao2 = new UsuarioDAO();
          await dao2.excluir(id);
          renderListaUsuarios(); 
      }
    });
  });
}

function calcularController() {
  const nome = document.getElementById('home-nome').value.trim();
  const peso = parseFloat(document.getElementById('home-peso').value);
  const altura = parseFloat(document.getElementById('home-altura').value);
  const out = document.getElementById('resultado-imc');
  
  out.innerHTML = ''; 
  out.classList.add('hidden'); 

  if (!peso || !altura) { 
    out.textContent = 'Informe peso e altura válidos.';
    out.classList.remove('hidden'); 
    return; 
  }
  
  const imc = (peso / (altura * altura)); const imcFixed = imc.toFixed(2);
  let classificacao = '';
  if (imc < 18.5) classificacao = 'Abaixo do peso';
  else if (imc < 25) classificacao = 'Peso normal';
  else if (imc < 30) classificacao = 'Sobrepeso';
  else classificacao = 'Obesidade';
  
  out.innerHTML = `<div><strong>${nome || 'Usuário'}</strong></div><div>IMC: <strong>${imcFixed}</strong></div><div>${classificacao}</div>`;
  out.classList.remove('hidden'); 
}

window.cadastrarController = cadastrarController;
window.renderListaUsuarios = renderListaUsuarios;
window.calcularController = calcularController;