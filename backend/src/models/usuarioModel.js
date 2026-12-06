const pool = require("../config/db");

const criarUsuario = async ({ nome, email, senha }) => {
  const resultado = await pool.query(
    `INSERT INTO usuarios (nome, email, senha)
        VALUES ($1, $2, $3)
        RETURNING id, nome, email`,
    [nome, email, senha],
  );

  return resultado.rows[0];
};

const buscarPorEmail = async (email) => {
  const resultado = await pool.query(
    `SELECT * FROM usuarios WHERE email = $1`,
    [email],
  );

  return resultado.rows[0];
};

module.exports = { criarUsuario, buscarPorEmail };
