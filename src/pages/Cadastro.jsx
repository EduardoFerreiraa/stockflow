import { Link } from "react-router-dom";

function Cadastro() {
  const inputs =
    "bg-[#FFFFFF] text-[#475569] border border-[#9AA9C3] p-3 rounded-xl outline-none transition-all duration-200 focus:border-gray-600 hover:bg-[#F1F5F9] hover:border-[#94A3B8]";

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

          <form className="flex flex-col w-full mt-6 gap-1">
            <label className="text-[#334155] font-bold" htmlFor="nomeCompleto">
              Nome completo
            </label>
            <input
              className={inputs}
              type="text"
              id="nomeCompleto"
              placeholder="Seu nome"
            />

            <label className="text-[#334155] font-bold mt-5" htmlFor="email">
              Email
            </label>
            <input
              className={inputs}
              type="email"
              id="email"
              placeholder="voce@empresa.com"
            />

            <label className="text-[#334155] font-bold mt-5" htmlFor="senha">
              Senha
            </label>
            <input
              className={inputs}
              type="password"
              id="senha"
              placeholder="Crie uma senha"
            />

            <label
              className="text-[#334155] font-bold mt-5"
              htmlFor="confirmarSenha"
            >
              Confirmar senha
            </label>
            <input
              className={inputs}
              type="password"
              id="confirmarSenha"
              placeholder="Repita a senha"
            />

            <div className="flex items-center gap-2 mt-4">
              <input type="checkbox" name="" id="" />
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

            <button
              className="cursor-pointer bg-[#2F5BE8] text-white p-4 mt-5 rounded-xl transition-all duration-200 font-black hover:bg-[#2447b8]"
              type="submit"
            >
              Criar conta ➔
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Cadastro;
