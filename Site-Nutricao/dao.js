const API_URL = 'http://localhost:5000/api/usuarios';

class UsuarioDAO {
    
    async listar() {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) throw new Error('Erro ao buscar usuários da API');
            return await response.json();
        } catch (error) {
            console.error(error);
            return []; 
        }
    }

    async salvar(usuario) {
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(usuario) 
            });
            if (!response.ok) throw new Error('Erro ao salvar usuário na API');
            return await response.json(); 
        } catch (error) {
            console.error(error);
            return null;
        }
    }

    async excluir(id) {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });
            if (!response.ok) throw new Error('Erro ao excluir usuário da API');
            return await response.json();
        } catch (error) {
            console.error(error);
            return null;
        }
    }

    limparTudo() {
        console.warn("limparTudo() não foi implementado na API");
    }
}

window.UsuarioDAO = UsuarioDAO;