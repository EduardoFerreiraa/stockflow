import "./App.css";
import { useState, useEffect } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Produtos from "./components/Produtos";
import AlertaEstoque from "./components/AlertaEstoque";
import TabelaProdutos from "./components/TabelaProdutos";
import FormularioProduto from "./components/FormularioProduto";

function App() {
  const [produtos, setProdutos] = useState([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  useEffect(() => {
    async function carregarProdutos() {
      try {
        const resposta = await fetch("http://localhost:3000/produtos");
        const dados = await resposta.json();
        setProdutos(dados);
      } catch {
        console.log();
      }
    }

    carregarProdutos();
  }, []);

  return (
    <div className="flex h-screen bg-[#F4F6F9] overflow-hidden">
      <Sidebar nomePessoa="Eduardo" cargo="Gerente de estoque" />
      <div className="flex-1 flex flex-col h-screen overflow-hidden min-h-0">
        <Header
          titulo="Produtos"
          descricao="Gerencie o catálogo e acompanhe os níveis de estoque."
          aoClicarNovo={() => setMostrarFormulario(true)}
        />
        <main className="flex-1 overflow-y-auto min-h-0">
          <Produtos />
          <AlertaEstoque />

          <div className="flex items-stretch">
            <TabelaProdutos produtos={produtos} />
            {mostrarFormulario && (
              <FormularioProduto
                titulo="Cadastrar produto"
                descricao="Preencha os dados para adicionar ao estoque."
                aoFechar={() => setMostrarFormulario(false)}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
