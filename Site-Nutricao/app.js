function mudarView(id) {
    document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
}

function bindNav() {
    document.getElementById('nav-home').addEventListener('click', () => {
        mudarView('view-home');
        document.getElementById('nav-home').classList.add('active');
    });
    
    document.getElementById('nav-cadastrar').addEventListener('click', () => {
        mudarView('view-cadastrar');
        document.getElementById('nav-cadastrar').classList.add('active');
    });
    
    document.getElementById('nav-lista').addEventListener('click', () => {
        mudarView('view-lista');
        document.getElementById('nav-lista').classList.add('active');
        renderListaUsuarios(); 
    });
}

function bindForms() {
    document.getElementById('form-cadastrar').addEventListener('submit', cadastrarController);
    
    document.getElementById('btn-reset').addEventListener('click', () => {
        document.getElementById('form-cadastrar').reset();
        document.getElementById('msg-cadastrar').textContent = '';
    });
    
    document.getElementById('btn-calcular').addEventListener('click', calcularController);
}

(async function init() {
    console.log("App.js iniciado..."); 
    bindNav();
    bindForms();
    
    mudarView('view-lista'); 
    document.getElementById('nav-lista').classList.add('active');
    
    try {
        await renderListaUsuarios(); 
        console.log("Lista de usuários carregada.");
    } catch (e) {
        console.error("Erro ao carregar lista inicial:", e);
        document.getElementById('lista-usuarios').innerHTML = "<p>Erro ao carregar lista.</p>";
    }
})();