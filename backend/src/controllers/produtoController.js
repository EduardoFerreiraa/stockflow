const produtoModel = require("../models/produtoModel");

const criar = async (req, res) => {
  const {
    nome,
    sku,
    categoria,
    fornecedor,
    quantidadeInicial,
    estoqueMinimo,
    precoDoCusto,
    precoDaVenda,
  } = req.body;

  if (!nome?.trim() || !sku?.trim() || !categoria) {
    return res.status(400).json({
      erro: "Preencha nome, SKU e categoria.",
    });
  }

  try {
    const novoObjeto = {
      usuario_id: req.usuario.id,
      nome: nome.trim(),
      sku: sku.trim(),
      categoria: categoria,
      fornecedor: fornecedor?.trim() || null,
      quantidade: Number(quantidadeInicial),
      estoque_minimo: Number(estoqueMinimo),
      preco_custo: Number(precoDoCusto),
      preco_venda: Number(precoDaVenda),
    };

    const produtoSalvo = await produtoModel.criarProduto(novoObjeto);
    return res.status(201).json(produtoSalvo);
  } catch (erro) {
    console.log("Erro no banco: ", erro);
    if (erro.code === "23505") {
      return res.status(409).json({
        erro: "Já existe um produto com esse SKU.",
      });
    }

    return res.status(500).json({
      erro: "Erro ao cadastrar produto.",
    });
  }
};

const listar = async (req, res) => {
  try {
    const { busca } = req.query;
    const usuario_id = req.usuario.id;

    const produtos = await produtoModel.listarProdutos(usuario_id, busca);
    return res.json(produtos);
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({
      erro: "Erro ao listar produto.",
    });
  }
};

module.exports = { criar, listar };
