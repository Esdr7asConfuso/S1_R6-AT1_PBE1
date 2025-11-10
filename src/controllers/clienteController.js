const { clienteModel } = require('../models/clienteModel');

const clienteController = {

    buscarDeTodosOsclientes: async (req, res) => {
        try {
            const resultado = await clienteModel.selecionarTodos();
            console.log(resultado)
            if (resultado.length === 0) {
                return res.status(200).json({ message: 'A tabela selecionada não contém dados' });
            }

            res.status(200).json({ message: 'Resultado dos dados listados', data: resultado });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Ocorreu um erro no servidor. ',
                errorMessage: error.message
            });
        }
    },

    criacaoDeClientes: async (req, res) => {
        try {
            const { nome, cpf } = req.body;
            if (!nome || nome.length < 3 || !cpf || cpf.length !== 11) {
                return res.status(400).json({ message: 'dados invalidos' });
            }

            const cpfDoNome = await clienteModel.permissaoPorCpf(cpf);
            if (cpfDoNome.length > 0) {
                return res.status(409).json({ message: 'O CPF esta em uso' })
            }
            const resultado = await clienteModel.inserirCliente(nome, cpf);

            if (resultado.affectedRows === 1 && resultado.insertId != 0) {
                res.status(201).json({ message: 'cadastro incluído com sucesso', result: resultado })
            } else {
                throw new Error('Ocorreu um erro ao incluir o cadastro')
            }
        } catch (error) {
            res.status(500).json({ message: 'Erro interno no servidor', error: error.message });
        }
    },

    buscarClientePorId: async (req, res) => {
        try {
            const id = Number(req.query.id || req.params.id);
            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({ message: 'Forneça um ID válido' });
            }

            const cliente = await clienteModel.selecionarPorId(id);

            if (!cliente || cliente.length === 0) {
                return res.status(404).json({ message: 'Cliente não encontrado' });
            }

            res.status(200).json({ message: 'Cliente encontrado', data: cliente });
        } catch (error) {
            res.status(500).json({
                message: 'Erro interno no servidor',
                error: error.message
            });
        }
    },

    AtualizarCliente: async (req, res) => {
        try {
            const idCliente = Number(req.params.idCliente);
            let { nome, cpf } = req.body;

            nome = nome.trim();

            if (!idCliente || !nome || !cpf || typeof idCliente !== 'number' || !isNaN(nome) || isNaN(cpf) || nome.trim().length < 3) {
                return res.status(400).json({ message: 'Verifique os dados enviados e tente novamente' });
            }

            const clienteAtual = await clienteModel.selecionarPorId(idCliente);
            if (clienteAtual.length === 0) {
                throw new Error('Registro não localizado');
            }

            const novoNome = nome ?? clienteAtual[0].nome;
            const novoCpf = cpf ?? clienteAtual[0].cpf;

            const resultado = await clienteModel.atualizarCliente(idCliente, novoNome, novoCpf);

            if (resultado.affectedRows === 0) {
                throw new Error('Ocorreu um erro ao atualizar o cliente');
            }

            res.status(200).json({ message: 'Registro atualizado com sucesso', data: resultado })



        } catch (error) {
            console.error(error)
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', errorMessage: error.message });

        }
    },
    excluirCliente: async (req, res) => {
        try {
            const id = Number (req.params.id);
            if(!id || !Number.isInteger(id)) {
                return res.status(400).json({message: 'Forneça um ID válido'});
}
            const clienteSelecionado  = await clienteModel.selecionarPorId(id);
            if (clienteSelecionado.length === 0){
                throw new Error ('Registro não localizado');
            } else {
                const resultado = await clienteModel.deletarCliente(id);
                if(resultado.affectedRows === 1){
                res.status(200).json({message: 'cliente excluido com sucesso', data: resultado});
            } else{
                throw new Error('Não foi possível excluir o cliente');
            }
}
        }catch (error) {
            console.error(error);
            res.status(500).json({message: 'Ocorreu um erro no servidor', errorMessage: error.message});
        }
    }
};










module.exports = { clienteController };