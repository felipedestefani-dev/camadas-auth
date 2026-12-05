import User from '../models/user.js';
import userService from '../services/userService.js';

const userController = {
    selecionar: async (req, res) => {
        try {
            const resultado = await userService.recuperarUsuarios();
            res.status(200).json({
                mensagem: 'Usuários recuperados com sucesso',
                dados: resultado
            });
        } catch (error) {
            console.log(error);
            res.status(500).json({
                mensagem: 'Erro ao recuperar usuários',
                erro: error.message
            });
        }
    },
    criar: async (req, res) => {
        const { name, email, password } = req.body;

        const hashedPassword = await userService.hashPassword(password);

        const user = new User(name, email, hashedPassword);

        try {
            const resultado = await userService.criarUsuario(user);
            res.status(201).json({
                message: "Usuário criado com sucesso"
            })
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                mensagem: 'Erro ao criar usuário',
                erro: error.message
            });
        }
    },
    excluir: async (req, res) => {
        const id = Number(req.params.id);

        try {
            const resultado = await userService.excluirUsuario(id);
            res.status(200).json({
                mensagem: 'Usuário excluído com sucesso'
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                mensagem: 'Erro ao excluir usuário',
                erro: error.message
            });
        }
    },

    atualizar: async (req, res) => {
        const id = Number(req.params.id);
        const { name, email, password } = req.body;
    
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ mensagem: 'ID inválido' });
        }
    
        const user = new User(name, email, password, id);
    
        try {
            await userService.atualizarUsuario(user);
            res.status(200).json({ mensagem: 'Usuário atualizado com sucesso' });
        } catch (error) {
            res.status(500).json({
                mensagem: 'Erro ao atualizar usuário',
                erro: error.message
            });
        }
    }
}
 

export default userController;