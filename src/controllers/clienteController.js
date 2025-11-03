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
        try{
        const {nome, cpf} = req.body;
        if (!nome || nome.length < 3 || !cpf || cpf.length !== 11) {
                return res.status(400).json({ message: 'dados invalidos' });
                }
                
                const cpfDoNome = await clienteModel.permissaoPorCpf(cpf);
                if(cpfDoNome.length > 0) {
                    return res.status (409).json({message: 'O CPF esta em uso'})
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
        }
    }
    







module.exports = { clienteController};