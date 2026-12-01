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

const listarProdutos = async (usuario_id, busca) => {
  let query = "SELECT * FROM produtos WHERE usuario_id = $1";
  let valores = [usuario_id];

  if (busca) {
    query += " AND (nome ILIKE $2 OR sku ILIKE $2)";
    valores.push(`%${busca}%`);
  }

  query += " ORDER BY id DESC";

  const resultado = await pool.query(query, valores);
  return resultado.rows;
};

module.exports = { criarProduto, listarProdutos };
