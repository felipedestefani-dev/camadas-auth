import userRepository from '../repositories/userRepository.js';
import bcrypt from 'bcrypt';

const userService = {
    recuperarUsuarios: async () => {       
        try{
            const resultado = await userRepository.selecionar();
            return resultado;
        }
        catch (error) {
            console.error('Erro ao recuperar usuários:', error);
            throw new Error('Erro ao recuperar usuários: ' + error.message);
        }
    },
    criarUsuario: async (user) => {
        try {
            const resultado = await userRepository.criar(user.name, user.email, user.password);
            return resultado;
        }
        catch (error) {
            console.error('Erro ao criar usuário:', error);
            throw new Error('Erro ao criar usuário: ' + error.message);
        }
    },
    excluirUsuario: async (id) => {
        try {
            const resultado = await userRepository.excluir(id);
            return resultado;
        }
        catch (error) {
            console.error('Erro ao excluir usuário:', error);
            throw new Error('Erro ao excluir usuário: ' + error.message)
        }
    },
    atualizarUsuario: async (user) => {
        try {
            return await userRepository.atualizar(
                user.id,
                user.name,
                user.email,
                user.password
            );
        } catch (error) {
            console.error('Erro ao atualizar usuário:', error);
            throw new Error('Erro ao atualizar usuário: ' + error.message);
        }
    },

    recuperarUsuarioPorEmail: async (email) => {
        try {
            const resultado = await userRepository.SelecionarPorEmail(email);
            return resultado;
        } catch (error) {
            console.error('Erro ao recuperar usuário por email:', error);
            throw new Error('Erro ao recuperar usuário por email: ' + error.message);
        }
    },
    hashPassword: async (password) => {
        const hashedPassword = await bcrypt.hash(password, 10);
        return hashedPassword;
    }
};

export default userService;