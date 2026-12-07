import "../App.css";
import { useState, useEffect } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Produtos from "../components/Produtos";
import AlertaEstoque from "../components/AlertaEstoque";
import TabelaProdutos from "../components/TabelaProdutos";
import FormularioProduto from "../components/FormularioProduto";

async function buscarProdutos(busca = "") {
  const token = localStorage.getItem("token");

  let url = "http://localhost:3000/produtos";
  if (busca) url += `?busca=${encodeURIComponent(busca)}`;

  const resposta = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const dados = await resposta.json();

  if (!resposta.ok) {
    throw new Error(dados.erro || "Erro ao buscar produtos");
  }

  return dados;
}

function ProdutosPage() {
  const [produtos, setProdutos] = useState([]);
  const [todosProdutos, setTodosProdutos] = useState([]);

  const [busca, setBusca] = useState("");
  const [atualizar, setAtualizar] = useState(0);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        const dados = await buscarProdutos(busca);
        setProdutos(dados);
      } catch (erro) {
        console.error("Erro na busca: ", erro.message);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [busca, atualizar]);

  useEffect(() => {
    const carregarTotais = async () => {
      try {
        const dados = await buscarProdutos();
        setTodosProdutos(dados);
      } catch (erro) {
        console.error("Erro ao carregar totais: ", erro.message);
      }
    };

    carregarTotais();
  }, [atualizar]);

  const atualizarTela = () => {
    setAtualizar((prev) => prev + 1);
  };

  const totalProdutos = todosProdutos.length;
  const valorEmEstoque = todosProdutos.reduce(
    (total, produto) =>
      total + Number(produto.preco_custo) * produto.quantidade,
    0,
  );
  const estoqueBaixo = todosProdutos.filter(
    (produto) =>
      produto.quantidade > 0 && produto.quantidade < produto.estoque_minimo,
  ).length;
  const esgotados = todosProdutos.filter(
    (produto) => produto.quantidade === 0,
  ).length;

  return (
    <div className="flex h-screen bg-[#F4F6F9] overflow-hidden">
      <Sidebar nomePessoa="Eduardo" cargo="Gerente de estoque" />
      <div className="flex-1 flex flex-col h-screen overflow-hidden min-h-0">
        <Header
          titulo="Produtos"
          descricao="Gerencie o catálogo e acompanhe os níveis de estoque."
          aoClicarNovo={() => setMostrarFormulario(true)}
          aoBuscar={(e) => setBusca(e.target.value)}
        />
        <main className="flex-1 overflow-y-auto min-h-0">
          <Produtos
            total={totalProdutos}
            valorEmEstoque={valorEmEstoque}
            estoqueBaixo={estoqueBaixo}
            esgotados={esgotados}
          />
          <AlertaEstoque estoqueBaixo={estoqueBaixo} esgotados={esgotados} />

          <div className="flex items-stretch">
            <TabelaProdutos produtos={produtos} />
            {mostrarFormulario && (
              <FormularioProduto
                titulo="Cadastrar produto"
                descricao="Preencha os dados para adicionar ao estoque."
                aoFechar={() => setMostrarFormulario(false)}
                aoCadastrar={atualizarTela}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default ProdutosPage;
