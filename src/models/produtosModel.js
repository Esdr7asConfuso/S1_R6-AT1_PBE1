const pool =require('../config/db');

const produtoModel = {
    /**
     * Seleciona todos os produtos cadastrados na tabela
     * @async
     * @function selecionarTodos
     * @returns Retorna o resultado com um array de objetos, cada objeto representa um registro da tabela
     * 
     * @example
     * const produtos = await produtoModel.selecionarTodos();
     * console.log(produtos);
     * //saída esperada
     * [
     *         {id_produto: 1, descricao:'Teclado', valor: 150,00},
     *         {id_produto: 2, descricao:'Mouse', valor:399,99}
     * ]
     */

    //Selecionar Todos os Produtos
    selecionarTodos:async() => {
        const sql = 'SELECT * FROM produtos';
        const [rows] = await pool.query(sql);
        return rows;
    },
    /**
     * Seleciona um produto de acordo com o id_produto especificado
     * @async
     * @param {number} pId Identificador que deve se pesquisado no banco de dados
     * @returns {Promise<Array<Object>>}
     * 
     * @example
     * const produto = await produtoModel.selecionarPorId(1)
     * console.log(produto);
     * //Saída esperada:0
     * [
     *             {id_produto: 1, descricao: 'teclado', valor:150,00}
     * ]
     */
    selecionarPorId: async (pId) => {
        const sql = `SELECT * FROM produtos WHERE id_produto = ? ` ;
        const values = [pId]
        const [rows] = await pool.query(sql, values);
        return rows;
    },
    /**
     * @param {Number} pId
     * @param {String} pDescriao
     * @param {Number} pValor
     * @returns {Promise<Object>>} Retorna um objeto contendo propriedades que representa as informações do comando executado
     * @example
     * const produto = await produtoModel.InserirProduto('Produto teste', 16.99);
     * // Saída
     * "result": {
     *     "fieldCount": 0,
     *     "AffectedRows":1,
     *     "InsertId":0,
     *     "Info":""
     *     "serverStatus":2,
     *     "warningStatus":0,
     *     "changedRows":1
     * }
     */

    inserirProduto: async (pDescricao, pValor) => {
        const sql = 'INSERT INTO produtos (descricao, valor) VALUES (?, ?)';
        const values = [pDescricao,pValor];
        const [rows] = await pool.query(sql,values);
        console.log(rows);
        return rows;
    },


/**
* @param {Number} pId
* @param {String} pDescriao
* @param {Number} pValor
* @returns {Promise<Object>>} Retorna um objeto contendo propriedades que representa as informações do comando executado
* @example
* const produto = await produtoModel.InserirProduto('Produto teste', 16.99);
* // Saída
* "result": {
*     "fieldCount": 0,
*     "AffectedRows":1,
*     "InsertId":0,
*     "Info":""
*     "serverStatus":2,
*     "warningStatus":0,
*     "changedRows":1
* }
*/
        alterarProdutos: async (pId, pDescricao, pValor) => {
        const sql = 'UPDATE produtos SET descricao=?, valor=? WHERE id_produto=?; ';
        const values = [pDescricao, pValor, pId];
        const [rows] = await pool.query(sql, values);
        return rows;
    },
    deleteProduto: async(pId)=> {
        const sql = "DELETE FROM produtos WHERE id_produto = ?;";
        const values = [pId];
        const [rows] = await pool.query(sql, values);
        return rows
    }
};


module.exports = {produtoModel};