const express = require('express');
const clienteRoutes=express.Router();

const {clienteController} = require('../controllers/clienteController');

clienteRoutes.get('/clientes', clienteController.buscarDeTodosOsclientes);
clienteRoutes.post('/clientes', clienteController.criacaoDeClientes);
clienteRoutes.get('/cliente/:id',clienteController.buscarClientePorId);
clienteRoutes.put('/clientes/:idCliente', clienteController.AtualizarCliente);
clienteRoutes.delete('/clientes/:id', clienteController.excluirCliente);

module.exports = { clienteRoutes }