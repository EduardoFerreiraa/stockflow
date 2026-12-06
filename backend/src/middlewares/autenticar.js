const jwt = require("jsonwebtoken");

const autenticar = async (req, res, next) => {
  const cabecalho = req.headers.authorization;

  if (!cabecalho || !cabecalho.startsWith("Bearer ")) {
    return res.status(401).json({
      erro: "Faça login para continuar.",
    });
  }

  const token = cabecalho.split(" ")[1];

  try {
    const dados = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = { id: dados.id };
    next();
  } catch (erro) {
    return res.status(401).json({
      erro: "Sessão inválida ou expirada. Faça login novamente.",
    });
  }
};

module.exports = autenticar;
