import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const formInicial = {
  email: "",
  senha: "",
};

function validar(valores) {
  const erros = {};

  if (!valores.email.trim()) {
    erros.email = "Informe o seu email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valores.email.trim())) {
    erros.email = "Informe um e-mail válido.";
  }

  if (!valores.senha) {
    erros.senha = "Informe a senha.";
  }

  return erros;
}

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState(formInicial);
  const [erros, setErros] = useState({});
  const [enviando, setEnviando] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((atual) => ({
      ...atual,
      [name]: value,
    }));

    if (erros[name] || erros.geral) {
      setErros({
        ...erros,
        [name]: "",
        geral: "",
      });
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const novosErros = validar(form);
    setErros(novosErros);

    if (Object.keys(novosErros).length > 0) {
      setErros(novosErros);
      return;
    }
    setEnviando(true);

    try {
      const resposta = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: form.email,
          senha: form.senha,
        }),
      });

      const dados = await resposta.json();
      if (!resposta.ok) {
        setErros({
          geral: dados.erro,
        });
        return;
      }

      localStorage.setItem("token", dados.token);
      navigate("/produtos");
    } catch {
      setErros({
        geral: "Não foi possível conectar ao servidor. Tente novamente",
      });
    } finally {
      setEnviando(false);
    }
  }

  const inputs =
    "bg-[#FFFFFF] text-[#475569] border border-[#9AA9C3] p-3 rounded-xl outline-none transition-all duration-200 hover:bg-[#F1F5F9]";

  return (
    <div className="flex items-center h-screen">
      <div className="flex relative w-1/2 h-full bg-[#0E1A2F]">
        <img
          className="w-full h-full object-contain"
          src="../src/assets/painel-login.png"
          alt="Caixas de estoque"
        />
      </div>
      <div className="absolute bottom-[10%] left-[7%] w-[30%]">
        <h1 className="text-white font-black leading-[1.15]  text-[clamp(1.25rem,1.875vw,2.25rem)]">
          Seu estoque sob controle, em um só lugar.
        </h1>
        <p className="w-[90%] text-[#849bbb] mt-5 text-[clamp(0.8125rem,0.885vw,1.0625rem)]">
          Acompanhe produtos, receba alertas de reposição e decida com base em
          dados atualizados.
        </p>
      </div>
      <div className="flex flex-col justify-center items-center relative w-1/2 h-screen px-10">
        <div className="absolute top-8 right-8 w-full px-5">
          <p className="text-right text-[#475569]">
            Não tem uma conta?{" "}
            <Link
              to="/cadastro"
              className="text-[#2F5BE8] font-bold hover:underline"
            >
              Criar conta
            </Link>
          </p>
        </div>
        <div className="w-115">
          <h1 className="font-black text-4xl text-[#0F172A]">
            Bem-vindo de volta
          </h1>
          <p className="mt-3 text-[#475569]">
            Entre na sua conta para gerenciar o estoque.
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col w-full mt-6 gap-1"
          >
            <label className="text-[#334155] font-bold mt-5" htmlFor="email">
              Email
            </label>
            <input
              className={`${inputs} ${erros.email || erros.geral ? "border-red-700" : ""}`}
              name="email"
              id="email"
              value={form.email}
              type="email"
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
              className={`${inputs} ${erros.email || erros.geral ? "border-red-700" : ""}`}
              name="senha"
              value={form.senha}
              type="password"
              onChange={handleChange}
              id="senha"
              placeholder="Crie uma senha"
            />
            {erros.senha && (
              <p className="text-sm text-red-700">{erros.senha}</p>
            )}

            <div className="flex justify-between items-center gap-10 mt-4">
              <div className="flex items-center gap-2">
                <input type="checkbox" />
                <p className="text-[16px]">Manter conectado</p>
              </div>

              <div>
                <p className="text-[#2F5BE8]">Esqueci a minha senha</p>
              </div>
            </div>

            {erros.geral && (
              <p className="text-sm text-red-700">{erros.geral}</p>
            )}
            <button
              type="submit"
              disabled={enviando}
              className="cursor-pointer bg-[#2F5BE8] text-white p-4 mt-5 rounded-xl transition-all duration-200 font-black hover:bg-[#2447b8]"
            >
              {enviando ? "Entrando..." : "Entrar ➔"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
