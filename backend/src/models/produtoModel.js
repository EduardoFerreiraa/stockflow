const pool = require("../config/db");

const criarProduto = async (dados) => {
  const {
    usuario_id,
    nome,
    sku,
    categoria,
    fornecedor,
    quantidade,
    estoque_minimo,
    preco_custo,
    preco_venda,
  } = dados;

  const query = `
    INSERT INTO produtos (usuario_id, nome, sku, categoria, fornecedor, quantidade, estoque_minimo, preco_custo, preco_venda)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    RETURNING *
  `;

  const valores = [
    usuario_id,
    nome,
    sku,
    categoria,
    fornecedor,
    quantidade,
    estoque_minimo,
    preco_custo,
    preco_venda,
  ];

  const resultado = await pool.query(query, valores);
  return resultado.rows[0];
};

const listarProdutos = async (usuario_id) => {
  const query = `
    SELECT * FROM produtos
    WHERE usuario_id = $1
    ORDER BY criado_em DESC
  `;

  const resultado = await pool.query(query, [usuario_id]);
  return resultado.rows;
};

module.exports = { criarProduto, listarProdutos };
