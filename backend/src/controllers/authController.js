const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const usuarioModel = require("../models/usuarioModel");

const login = async (req, res) => {
  const { email, senha } = req.body;

  if (!email?.trim() || typeof senha !== "string" || !senha) {
    return res.status(400).json({
      erro: "Informe o e-mail e senha.",
    });
  }

  try {
    const usuario = await usuarioModel.buscarPorEmail(
      email.trim().toLowerCase(),
    );

    const mensagemErro = "E-mail ou senha incorretos.";
    if (!usuario) {
      return res.status(401).json({
        erro: mensagemErro,
      });
    }

    const senhaCorreta = await bcrypt.compare(senha, usuario.senha);
    if (!senhaCorreta) {
      return res.status(401).json({
        erro: mensagemErro,
      });
    }

    const token = jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    return res.json({
      token,
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
      },
    });
  } catch (erro) {
    console.error("Erro no login: ", erro);
    return res.status(500).json({
      erro: "Erro interno ao fazer login.",
    });
  }
};

const cadastrar = async (req, res) => {
  const { nome, email, senha } = req.body;

  if (!nome?.trim() || !email?.trim() || !senha) {
    return res.status(400).json({
      erro: "Preencha nome, e-mail e senha.",
    });
  }

  if (senha.length < 8) {
    return res.status(400).json({
      erro: "A senha deve ter pelo menos 8 caracteres.",
    });
  }

  try {
    const senhaHash = await bcrypt.hash(senha, 10);

    const usuario = await usuarioModel.criarUsuario({
      nome: nome.trim(),
      email: email.trim().toLowerCase(),
      senha: senhaHash,
    });

    return res.status(201).json({
      mensagem: "Usuário criado com sucesso",
      usuario,
    });
  } catch (erro) {
    console.error("Erro no cadastro: ", erro);

    if (erro.code === "23505") {
      return res.status(409).json({
        erro: "Este email já está cadastrado.",
      });
    }

    return res.status(500).json({
      erro: "Erro interno ao cadastrar.",
    });
  }
};

module.exports = { cadastrar, login };
