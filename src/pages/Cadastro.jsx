import { Link } from "react-router-dom";
import { useState } from "react";

const formInicial = {
  nome: "",
  email: "",
  senha: "",
  confirmarSenha: "",
  aceitouTermos: false,
};

function Cadastro() {
  const [form, setForm] = useState(formInicial);
  const [erros, setErros] = useState({});
  const [erroServidor, setErroServidor] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [enviando, setEnviando] = useState(false);

  console.log(form);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setForm((atual) => ({
      ...atual,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (erros[name]) {
      setErros({ ...erros, [name]: "" });
    }
  }

  function validar(valores) {
    const erros = {};

    if (!valores.nome.trim()) {
      erros.nome = "Informe o seu nome.";
    }

    if (!valores.email.trim()) {
      erros.email = "Informe o seu email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valores.email.trim())) {
      erros.email = "Informe um e-mail válido.";
    }

    if (!valores.senha.trim()) {
      erros.senha = "Informe a sua senha.";
    } else if (valores.senha.length < 8) {
      erros.senha = "A senha precisa ter no mínimo 8 caracteres.";
    }

    if (!valores.confirmarSenha.trim()) {
      erros.confirmarSenha = "Confirme a sua senha.";
    } else if (valores.confirmarSenha !== valores.senha) {
      erros.confirmarSenha = "As senhas não coincidem.";
    }

    if (!valores.aceitouTermos) {
      erros.aceitouTermos = "Você precisa aceitar os termos.";
    }

    return erros;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErroServidor("");
    setSucesso("");

    const novosErros = validar(form);
    setErros(novosErros);

    if (Object.keys(novosErros).length > 0) return;
    setEnviando(true);

    try {
      const resposta = await fetch("http://localhost:3000/auth/cadastro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: form.nome,
          email: form.email,
          senha: form.senha,
        }),
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        if (resposta.status === 409) {
          setErros({
            email: dados.erro,
          });
        } else {
          setErroServidor(dados.erro);
        }
        return;
      }

      setForm(formInicial);
      setErros({});
      setSucesso("Conta criada com sucesso! Faça login para continuar.");
    } catch {
      setErroServidor(
        "Não foi possível conectar ao servidor. Tente novamente.",
      );
    } finally {
      setEnviando(true);
    }
  }

  const inputs =
    "bg-[#FFFFFF] text-[#475569] border border-[#9AA9C3] p-3 rounded-xl outline-none transition-all duration-200 hover:bg-[#F1F5F9]";

  return (
    <div className="flex items-center h-screen">
      <div className="flex relative w-1/2 h-full bg-[#0E1A2F]">
        <img
          className="w-full h-full object-contain"
          src="../src/assets/painel-cadastro.png"
          alt="Caixas de estoque"
        />
      </div>
      <div className="absolute bottom-[10%] left-[7%] w-[30%]">
        <h1 className="text-white font-black leading-[1.15]  text-[clamp(1.25rem,1.875vw,2.25rem)]">
          Cadastre produtos em segundos e nunca perca uma reposição.
        </h1>
        <p className="w-[90%] text-[#849bbb] mt-5 text-[clamp(0.8125rem,0.885vw,1.0625rem)]">
          Crie a sua conta e comece a acompanhar quantidades, preços e alertas
          de estoque baixo.
        </p>
      </div>
      <div className="flex flex-col justify-center items-center relative w-1/2 h-screen px-10">
        <div className="absolute top-8 right-8 w-full px-5">
          <p className="text-right text-[#475569]">
            Já tem uma conta?{" "}
            <Link
              to="/login"
              className="text-[#2F5BE8] font-bold hover:underline"
            >
              Entrar
            </Link>
          </p>
        </div>
        <div>
          <h1 className="font-black text-4xl text-[#0F172A]">Crie sua conta</h1>
          <p className="mt-3 text-[#475569]">
            Comece a controlar o seu estoque em poucos minutos.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col w-full mt-6 gap-1"
          >
            <label className="text-[#334155] font-bold" htmlFor="nomeCompleto">
              Nome completo
            </label>
            <input
              className={`${inputs} ${erros.nome ? "border-red-600" : ""}`}
              type="text"
              id="nomeCompleto"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Seu nome"
            />
            {erros.nome && <p className="text-sm text-red-700">{erros.nome}</p>}

            <label className="text-[#334155] font-bold mt-5" htmlFor="email">
              Email
            </label>
            <input
              className={`${inputs} ${erros.nome ? "border-red-600" : ""}`}
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="voce@empresa.com"
            />
            {erros.email && (
              <p className="text-sm text-red-700">{erros.email}</p>
            )}

            <label className="text-[#334155] font-bold mt-5" htmlFor="senha">
              Senha
            </label>
            <input
              className={`${inputs} ${erros.nome ? "border-red-600" : ""}`}
              type="password"
              id="senha"
              name="senha"
              value={form.senha}
              onChange={handleChange}
              placeholder="Crie uma senha"
            />
            {erros.senha && (
              <p className="text-sm text-red-700">{erros.senha}</p>
            )}

            <label
              className="text-[#334155] font-bold mt-5"
              htmlFor="confirmarSenha"
            >
              Confirmar senha
            </label>
            <input
              className={`${inputs} ${erros.nome ? "border-red-600" : ""}`}
              type="password"
              id="confirmarSenha"
              name="confirmarSenha"
              value={form.confirmarSenha}
              onChange={handleChange}
              placeholder="Repita a senha"
            />
            {erros.confirmarSenha && (
              <p className="text-sm text-red-700">{erros.confirmarSenha}</p>
            )}

            <div className="flex items-center gap-2 mt-4">
              <input
                type="checkbox"
                name="aceitouTermos"
                checked={form.aceitouTermos}
                onChange={handleChange}
              />
              <p className="text-[16px]">
                Li e aceito os {""}
                <span className="text-[#2F5BE8] font-bold">
                  termos de uso
                </span>{" "}
                e a {""}
                <span className="text-[#2F5BE8] font-bold">
                  Política de privacidade
                </span>
                .
              </p>
            </div>
            {erros.aceitouTermos && (
              <p className="text-sm text-red-700">{erros.aceitouTermos}</p>
            )}

            {erroServidor && (
              <p className="text-sm text-red-700">{erroServidor}</p>
            )}
            {sucesso && <p className="text-sm text-green-700">{sucesso}</p>}
            <button
              type="submit"
              disabled={enviando}
              className="cursor-pointer bg-[#2F5BE8] text-white p-4 mt-5 rounded-xl transition-all duration-200 font-black hover:bg-[#2447b8]"
            >
              {enviando ? "Criando conta..." : "Criar conta ➔"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Cadastro;
